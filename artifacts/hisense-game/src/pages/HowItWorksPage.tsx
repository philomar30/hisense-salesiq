import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle, FileText, Upload, Cpu, Wind, Thermometer, Tv, Droplets, Zap,
  X, Download, Trash2, Loader2, CheckCircle, AlertCircle, ArrowLeft
} from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface HowItWorksPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onCompare?: () => void;
  onSpecIQ?: () => void;
  onTrainingIQ?: () => void;
  onSearch?: (q: string) => void;
}

interface Handout {
  id: number;
  category: string;
  title: string;
  description: string;
  objectPath: string;
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  createdAt: string;
}

const TECH_CATEGORIES = [
  { id: "cooling",  label: "Cooling Technology",      icon: Thermometer, color: "#00AEF0", bg: "linear-gradient(135deg, #003A5C, #005C8A)" },
  { id: "display",  label: "Display Technology",       icon: Tv,          color: "#8B5CF6", bg: "linear-gradient(135deg, #1E0A3C, #2D1260)" },
  { id: "washing",  label: "Washing Machine Tech",     icon: Droplets,    color: "#10B981", bg: "linear-gradient(135deg, #022C1E, #064E3B)" },
  { id: "air",      label: "Air Conditioning",         icon: Wind,        color: "#F59E0B", bg: "linear-gradient(135deg, #2D1600, #4A2800)" },
  { id: "smart",    label: "Smart Home & IoT",         icon: Cpu,         color: "#EC4899", bg: "linear-gradient(135deg, #2D0A2A, #4A1545)" },
  { id: "energy",   label: "Energy Efficiency",        icon: Zap,         color: "#00D4B8", bg: "linear-gradient(135deg, #002E29, #004A42)" },
];

const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const TOKEN_KEY = "hq_auth_token";

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function formatBytes(bytes: number) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function HowItWorksPage({ onBack, onAdmin, onCompare, onSpecIQ, onTrainingIQ, onSearch }: HowItWorksPageProps) {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  const [expanded, setExpanded] = useState<string | null>("cooling");
  const [handouts, setHandouts] = useState<Handout[]>([]);
  const [loadingHandouts, setLoadingHandouts] = useState(true);

  // Upload modal state
  const [uploadModal, setUploadModal] = useState<{ open: boolean; category: string; categoryLabel: string }>({
    open: false, category: "", categoryLabel: ""
  });
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Download state
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Fetch handouts from API
  const fetchHandouts = async () => {
    setLoadingHandouts(true);
    try {
      const res = await fetch("/api/handouts", { headers: authHeaders() });
      if (res.ok) setHandouts(await res.json());
    } catch {
      // silently fail — show empty state
    } finally {
      setLoadingHandouts(false);
    }
  };

  useEffect(() => { fetchHandouts(); }, []);

  const handoutsForCategory = (catId: string) =>
    handouts.filter(h => h.category === catId);

  // ── Upload flow ──────────────────────────────────────────────────────────────

  const openUploadModal = (catId: string, catLabel: string) => {
    setUploadModal({ open: true, category: catId, categoryLabel: catLabel });
    setUploadTitle(""); setUploadDesc(""); setUploadFile(null);
    setUploadStatus("idle"); setUploadError("");
  };

  const handleUpload = async () => {
    if (!uploadFile || !uploadTitle.trim()) return;
    setIsUploading(true); setUploadStatus("idle"); setUploadError("");

    try {
      // Step 1: Request presigned URL
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ name: uploadFile.name, size: uploadFile.size, contentType: uploadFile.type || "application/pdf" }),
      });
      if (!urlRes.ok) throw new Error("Failed to get upload URL");
      const { uploadURL, objectPath } = await urlRes.json();

      // Step 2: Upload file directly to GCS
      const putRes = await fetch(uploadURL, {
        method: "PUT",
        headers: { "Content-Type": uploadFile.type || "application/pdf" },
        body: uploadFile,
      });
      if (!putRes.ok) throw new Error("Failed to upload file to storage");

      // Step 3: Save handout record in DB
      const saveRes = await fetch("/api/handouts", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({
          category: uploadModal.category,
          title: uploadTitle.trim(),
          description: uploadDesc.trim(),
          objectPath,
          fileName: uploadFile.name,
          fileSize: uploadFile.size,
        }),
      });
      if (!saveRes.ok) throw new Error("Failed to save handout record");

      setUploadStatus("success");
      await fetchHandouts();
      setTimeout(() => setUploadModal({ open: false, category: "", categoryLabel: "" }), 1200);
    } catch (err) {
      setUploadStatus("error");
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  // ── Download flow ─────────────────────────────────────────────────────────────

  const handleDownload = async (handout: Handout) => {
    setDownloadingId(handout.id);
    try {
      const res = await fetch(`/api/storage${handout.objectPath}`, { headers: authHeaders() });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = handout.fileName || `${handout.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Silently fail — file may not be available
    } finally {
      setDownloadingId(null);
    }
  };

  // ── Delete flow ───────────────────────────────────────────────────────────────

  const handleDelete = async (handout: Handout) => {
    if (!confirm(`Delete "${handout.title}"?`)) return;
    setDeletingId(handout.id);
    try {
      await fetch(`/api/handouts/${handout.id}`, { method: "DELETE", headers: authHeaders() });
      await fetchHandouts();
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <SidebarLayout
      active="howItWorks"
      onHome={onBack}
      onSpecIQ={onSpecIQ ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={onBack}
      onTrainingIQ={onTrainingIQ ?? (() => {})}
      onHowItWorks={() => {}}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      onSearch={onSearch}
    >
      <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-5 sm:space-y-6" style={{ backgroundColor: "#0E1F33", minHeight: "100%" }}>

        {/* ── Mobile back button ── */}
        <button onClick={onBack}
          className="flex md:hidden items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
          style={{ color: "rgba(255,255,255,0.45)" }}>
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-5 sm:p-7"
          style={{ background: "linear-gradient(130deg, #1A0E00 0%, #2D1800 50%, #F59E0B12 100%)", border: CARD_BDR }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.18), transparent 70%)", pointerEvents: "none" }} />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}>
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-xs font-black mb-1 tracking-widest" style={{ color: "rgba(245,158,11,0.9)" }}>
                TECHNOLOGY HANDOUTS
              </p>
              <h1 className="font-black text-2xl mb-1" style={{ color: "#ffffff" }}>
                How it <span style={{ color: "#F59E0B" }}>Works</span>
              </h1>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Printable technology explainers — one page, every feature, zero jargon.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Admin upload banner ── */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex items-center justify-between p-4 rounded-xl"
            style={{ background: "rgba(245,158,11,0.07)", border: "1px dashed rgba(245,158,11,0.35)" }}>
            <div className="flex items-center gap-3">
              <Upload className="w-5 h-5" style={{ color: "#F59E0B" }} />
              <div>
                <p className="text-sm font-bold" style={{ color: "#ffffff" }}>Upload Handouts</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>Add PDFs per technology category — promoters can download them instantly.</p>
              </div>
            </div>
            <p className="text-xs font-semibold" style={{ color: "rgba(245,158,11,0.7)" }}>
              Use the ＋ button inside each category below
            </p>
          </motion.div>
        )}

        {/* ── Technology categories ── */}
        <div className="space-y-3">
          {TECH_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const isOpen = expanded === cat.id;
            const catHandouts = handoutsForCategory(cat.id);

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 + 0.15 }}
                className="rounded-2xl overflow-hidden"
                style={{ border: isOpen ? `1px solid ${cat.color}30` : CARD_BDR }}>

                {/* Category header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : cat.id)}
                  className="w-full flex items-center gap-4 p-4 text-left transition-all"
                  style={{ background: isOpen ? cat.bg : "rgba(255,255,255,0.03)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: isOpen ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)" }}>
                    <Icon className="w-5 h-5" style={{ color: isOpen ? cat.color : "rgba(255,255,255,0.45)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm" style={{ color: isOpen ? "#ffffff" : "rgba(255,255,255,0.75)" }}>
                      {cat.label}
                    </p>
                    <p className="text-xs" style={{ color: isOpen ? cat.color : "rgba(255,255,255,0.35)" }}>
                      {loadingHandouts ? "Loading…" : catHandouts.length === 0 ? "No handouts yet" : `${catHandouts.length} handout${catHandouts.length !== 1 ? "s" : ""} available`}
                    </p>
                  </div>
                  <div className="text-xs font-bold px-2 py-1 rounded-lg"
                    style={{ background: isOpen ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)", color: isOpen ? cat.color : "rgba(255,255,255,0.35)" }}>
                    {isOpen ? "▲" : "▼"}
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    className="divide-y"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>

                    {/* Handouts list */}
                    {catHandouts.length > 0 ? catHandouts.map(h => (
                      <div key={h.id}
                        className="flex items-center gap-3 px-4 py-3.5"
                        style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${cat.color}18`, border: `1px solid ${cat.color}30` }}>
                          <FileText className="w-4 h-4" style={{ color: cat.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold" style={{ color: "#ffffff" }}>{h.title}</p>
                          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.42)" }}>
                            {h.description || h.fileName}{h.fileSize ? ` · ${formatBytes(h.fileSize)}` : ""}
                          </p>
                        </div>

                        <span className="text-xs font-black px-2 py-0.5 rounded-md shrink-0"
                          style={{ background: `${cat.color}18`, color: cat.color }}>PDF</span>

                        <button
                          onClick={() => handleDownload(h)}
                          disabled={downloadingId === h.id}
                          className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80 active:scale-95 shrink-0"
                          style={{ background: `${cat.color}22`, color: cat.color, border: `1px solid ${cat.color}30` }}>
                          {downloadingId === h.id
                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            : <><Download className="w-3.5 h-3.5" /> Download</>}
                        </button>

                        {isAdmin && (
                          <button
                            onClick={() => handleDelete(h)}
                            disabled={deletingId === h.id}
                            className="w-7 h-7 flex items-center justify-center rounded-lg transition-all hover:opacity-80 shrink-0"
                            style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                            {deletingId === h.id
                              ? <Loader2 className="w-3.5 h-3.5 animate-spin text-red-400" />
                              : <Trash2 className="w-3.5 h-3.5 text-red-400" />}
                          </button>
                        )}
                      </div>
                    )) : (
                      <div className="px-4 py-6 text-center" style={{ backgroundColor: "rgba(0,0,0,0.15)" }}>
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                          {isAdmin ? "No handouts yet — upload the first one below." : "No handouts available yet."}
                        </p>
                      </div>
                    )}

                    {/* Admin upload row */}
                    {isAdmin && (
                      <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "rgba(0,0,0,0.15)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.18)" }}>
                          <Upload className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
                        </div>
                        <p className="text-xs flex-1" style={{ color: "rgba(255,255,255,0.32)" }}>
                          Add a handout to this category…
                        </p>
                        <button
                          onClick={() => openUploadModal(cat.id, cat.label)}
                          className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                          style={{ background: `${cat.color}22`, color: cat.color, border: `1px solid ${cat.color}40` }}>
                          ＋ Upload
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="pb-4 text-center">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.22)" }}>
            Handouts are designed to be printed A4 and left at the display — or shared digitally with customers.
          </p>
        </div>
      </div>

      {/* ── Upload Modal ── */}
      <AnimatePresence>
        {uploadModal.open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={e => { if (e.target === e.currentTarget && !isUploading) setUploadModal({ open: false, category: "", categoryLabel: "" }); }}>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl p-6"
              style={{ backgroundColor: "#1A2535", border: "1px solid rgba(255,255,255,0.12)" }}>

              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-black text-lg text-white">Upload Handout</h2>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{uploadModal.categoryLabel}</p>
                </div>
                {!isUploading && (
                  <button onClick={() => setUploadModal({ open: false, category: "", categoryLabel: "" })}
                    className="w-8 h-8 flex items-center justify-center rounded-lg transition-all hover:opacity-70"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                    <X className="w-4 h-4 text-white" />
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: "rgba(255,255,255,0.6)" }}>Title *</label>
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={e => setUploadTitle(e.target.value)}
                    placeholder="e.g. Multi Air Flow System"
                    className="w-full rounded-xl px-4 py-2.5 text-sm font-medium outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "#ffffff" }}
                    disabled={isUploading}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: "rgba(255,255,255,0.6)" }}>Description (optional)</label>
                  <input
                    type="text"
                    value={uploadDesc}
                    onChange={e => setUploadDesc(e.target.value)}
                    placeholder="Brief explanation for promoters"
                    className="w-full rounded-xl px-4 py-2.5 text-sm font-medium outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "#ffffff" }}
                    disabled={isUploading}
                  />
                </div>

                {/* File picker */}
                <div>
                  <label className="text-xs font-bold mb-1.5 block" style={{ color: "rgba(255,255,255,0.6)" }}>PDF File *</label>
                  <input ref={fileInputRef} type="file" accept=".pdf,application/pdf" className="hidden"
                    onChange={e => setUploadFile(e.target.files?.[0] ?? null)} disabled={isUploading} />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full rounded-xl px-4 py-3 text-sm font-medium text-left transition-all hover:opacity-80"
                    style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px dashed rgba(255,255,255,0.2)", color: uploadFile ? "#ffffff" : "rgba(255,255,255,0.35)" }}
                    disabled={isUploading}>
                    {uploadFile ? (
                      <span className="flex items-center gap-2">
                        <FileText className="w-4 h-4" style={{ color: "#F59E0B" }} />
                        {uploadFile.name} <span style={{ color: "rgba(255,255,255,0.4)" }}>· {formatBytes(uploadFile.size)}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Upload className="w-4 h-4" /> Choose a PDF file…
                      </span>
                    )}
                  </button>
                </div>

                {/* Status messages */}
                {uploadStatus === "success" && (
                  <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "#10B981" }}>
                    <CheckCircle className="w-4 h-4" /> Uploaded successfully!
                  </div>
                )}
                {uploadStatus === "error" && (
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#EF4444" }}>
                    <AlertCircle className="w-4 h-4" /> {uploadError}
                  </div>
                )}

                {/* Upload button */}
                <button
                  onClick={handleUpload}
                  disabled={isUploading || !uploadFile || !uploadTitle.trim()}
                  className="w-full py-3 rounded-xl text-sm font-black transition-all hover:opacity-90 active:scale-98 flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: isUploading || !uploadFile || !uploadTitle.trim() ? "rgba(245,158,11,0.3)" : "#F59E0B",
                    color: "#000",
                    cursor: isUploading || !uploadFile || !uploadTitle.trim() ? "not-allowed" : "pointer"
                  }}>
                  {isUploading
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading…</>
                    : <><Upload className="w-4 h-4" /> Upload PDF</>}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SidebarLayout>
  );
}
