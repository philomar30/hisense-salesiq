import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, Image as ImageIcon, FileText, TableProperties, Plus, Trash2,
  Edit3, Check, X, Loader2, AlertCircle, CheckCircle, ChevronDown, ChevronRight,
  Sparkles, RefreshCw, FileSpreadsheet
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ALL_PRODUCTS } from "@/data/productRegistry";

const TOKEN_KEY = "hq_auth_token";

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const t = localStorage.getItem(TOKEN_KEY) ?? "";
  return { Authorization: `Bearer ${t}`, ...extra };
}

const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const INPUT_STYLE: React.CSSProperties = {
  backgroundColor: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#ffffff",
};

interface SpecRow  { id?: number; key: string; value: string }
interface MediaRow { id: number; type: string; objectPath: string; fileName: string; mimeType: string; label: string }

// ── Blob-URL image using auth ────────────────────────────────────────────────
function AuthImage({ objectPath, alt, className, style }: { objectPath: string; alt?: string; className?: string; style?: React.CSSProperties }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let url = "";
    fetch(`/api/storage${objectPath}`, { headers: authHeaders() })
      .then(r => r.ok ? r.blob() : Promise.reject())
      .then(b => { url = URL.createObjectURL(b); setSrc(url); })
      .catch(() => {});
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [objectPath]);

  if (!src) return (
    <div className={className} style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.04)" }}>
      <ImageIcon className="w-6 h-6" style={{ color: "rgba(255,255,255,0.2)" }} />
    </div>
  );
  return <img src={src} alt={alt ?? ""} className={className} style={{ ...style, objectFit: "cover" }} />;
}

// ── Parse draft modal ─────────────────────────────────────────────────────────
function ParseDraftModal({
  specs, productId, onClose, onSaved
}: { specs: SpecRow[]; productId: string; onClose: () => void; onSaved: () => void }) {
  const [rows, setRows] = useState<SpecRow[]>(specs.map(s => ({ ...s })));
  const [saving, setSaving] = useState(false);
  const [err, setErr]     = useState("");

  function updateRow(i: number, field: "key" | "value", val: string) {
    setRows(r => r.map((row, idx) => idx === i ? { ...row, [field]: val } : row));
  }
  function deleteRow(i: number) { setRows(r => r.filter((_, idx) => idx !== i)); }
  function addRow()             { setRows(r => [...r, { key: "", value: "" }]); }

  async function handleSave() {
    const clean = rows.filter(r => r.key.trim() && r.value.trim());
    if (!clean.length) { setErr("Add at least one spec row before saving."); return; }
    setSaving(true); setErr("");
    const res = await fetch(`/api/products/${productId}/specs`, {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ specs: clean }),
    });
    setSaving(false);
    if (!res.ok) { setErr("Failed to save specs. Please try again."); return; }
    onSaved();
    onClose();
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={e => { if (e.target === e.currentTarget && !saving) onClose(); }}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col"
        style={{ backgroundColor: "#1A2535", border: CARD_BDR, maxHeight: "90vh" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: CARD_BDR }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "rgba(0,212,184,0.15)" }}>
              <Sparkles className="w-4 h-4" style={{ color: "#00D4B8" }} />
            </div>
            <div>
              <h3 className="font-black text-white">AI Extracted Specs</h3>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                Review, edit, then save to product
              </p>
            </div>
          </div>
          {!saving && (
            <button onClick={onClose} className="p-1.5 rounded-lg hover:opacity-70"
              style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>

        {/* Spec rows (scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input value={row.key} onChange={e => updateRow(i, "key", e.target.value)}
                placeholder="Spec name"
                className="w-2/5 rounded-lg px-3 py-2 text-sm font-medium outline-none"
                style={INPUT_STYLE} />
              <input value={row.value} onChange={e => updateRow(i, "value", e.target.value)}
                placeholder="Value"
                className="flex-1 rounded-lg px-3 py-2 text-sm font-medium outline-none"
                style={INPUT_STYLE} />
              <button onClick={() => deleteRow(i)}
                className="p-1.5 rounded-lg shrink-0 transition-colors hover:bg-red-500/10">
                <Trash2 className="w-3.5 h-3.5" style={{ color: "rgba(239,68,68,0.7)" }} />
              </button>
            </div>
          ))}
          <button onClick={addRow}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg w-full transition-all hover:opacity-80 mt-2"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.45)", border: "1px dashed rgba(255,255,255,0.12)" }}>
            <Plus className="w-3.5 h-3.5" /> Add Row
          </button>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 flex items-center justify-between gap-3" style={{ borderTop: CARD_BDR }}>
          <div>
            {err && <p className="text-xs flex items-center gap-1.5" style={{ color: "#EF4444" }}><AlertCircle className="w-3.5 h-3.5" />{err}</p>}
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{rows.filter(r => r.key.trim()).length} specs ready</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} disabled={saving}
              className="px-4 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-80"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)" }}>
              Discard
            </button>
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-black transition-all hover:opacity-90"
              style={{ backgroundColor: "#00D4B8", color: "#000" }}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {saving ? "Saving…" : "Save Specs"}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main tab ──────────────────────────────────────────────────────────────────
export default function SpecIQAdminTab() {
  const { token } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const product = ALL_PRODUCTS.find(p => p.id === selectedProduct);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="font-black text-2xl text-white">Spec IQ Manager</h2>
        <p className="text-sm mt-0.5" style={{ color: "#94A3B8" }}>
          Upload spec sheets and product images — AI reads the file and auto-fills the spec table.
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {ALL_PRODUCTS.map(p => {
          const isSelected = selectedProduct === p.id;
          return (
            <button key={p.id} onClick={() => setSelectedProduct(isSelected ? null : p.id)}
              className="flex items-center gap-3 p-3 rounded-xl text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: isSelected ? "rgba(0,212,184,0.12)" : "rgba(255,255,255,0.04)",
                border: isSelected ? "1px solid rgba(0,212,184,0.4)" : CARD_BDR,
              }}>
              <span className="text-xl shrink-0">{p.icon}</span>
              <div className="min-w-0">
                <p className="text-xs font-black text-white truncate">{p.name}</p>
                <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.4)" }}>{p.model}</p>
              </div>
              {isSelected
                ? <ChevronDown className="w-3.5 h-3.5 shrink-0" style={{ color: "#00D4B8" }} />
                : <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: "rgba(255,255,255,0.25)" }} />}
            </button>
          );
        })}
      </div>

      {/* Product detail panel */}
      <AnimatePresence mode="wait">
        {product && (
          <motion.div key={product.id}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <ProductPanel product={product} token={token ?? ""} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Per-product panel ─────────────────────────────────────────────────────────
function ProductPanel({ product, token }: { product: (typeof ALL_PRODUCTS)[0]; token: string }) {
  const pid = product.id;

  const [specs,    setSpecs]    = useState<SpecRow[]>([]);
  const [media,    setMedia]    = useState<MediaRow[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [draftSpecs, setDraftSpecs] = useState<SpecRow[] | null>(null);

  // Upload + parse states
  const [parsing,  setParsing]  = useState(false);
  const [parseErr, setParseErr] = useState("");
  const [imgLoading, setImgLoading] = useState(false);
  const [imgStatus,  setImgStatus]  = useState<"idle" | "ok" | "err">("idle");

  // Inline spec editing
  const [editingRowIdx, setEditingRowIdx] = useState<number | null>(null);
  const [editKey, setEditKey] = useState("");
  const [editVal, setEditVal] = useState("");
  const [addingRow, setAddingRow] = useState(false);
  const [newKey, setNewKey] = useState("");
  const [newVal, setNewVal] = useState("");

  const specFileRef = useRef<HTMLInputElement>(null);
  const imgFileRef  = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [sr, mr] = await Promise.all([
      fetch(`/api/products/${pid}/specs`,  { headers: authHeaders() }).then(r => r.ok ? r.json() : []),
      fetch(`/api/products/${pid}/media`,  { headers: authHeaders() }).then(r => r.ok ? r.json() : []),
    ]);
    setSpecs(sr);
    setMedia(mr);
    setLoading(false);
  }, [pid]);

  useEffect(() => { load(); setEditingRowIdx(null); setAddingRow(false); }, [load]);

  const displaySpecs: SpecRow[] = specs.length > 0 ? specs : Object.entries(product.spec ?? {}).map(([key, value]) => ({ key, value }));
  const productImage = media.find(m => m.type === "image");
  const specFiles    = media.filter(m => m.type === "spec_file");

  // ── Image upload ────────────────────────────────────────────────────────────
  async function handleImageUpload(file: File) {
    setImgLoading(true); setImgStatus("idle");
    try {
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      const { uploadURL, objectPath } = await urlRes.json();
      await fetch(uploadURL, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      await fetch(`/api/products/${pid}/media`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ type: "image", objectPath, fileName: file.name, mimeType: file.type, label: "Product Image" }),
      });
      setImgStatus("ok");
      await load();
    } catch { setImgStatus("err"); }
    finally { setImgLoading(false); }
  }

  // ── Spec file parse ─────────────────────────────────────────────────────────
  async function handleSpecFile(file: File) {
    setParsing(true); setParseErr("");
    try {
      // Also store the file in GCS for reference
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (urlRes.ok) {
        const { uploadURL, objectPath } = await urlRes.json();
        await fetch(uploadURL, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
        await fetch(`/api/products/${pid}/media`, {
          method: "POST",
          headers: authHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ type: "spec_file", objectPath, fileName: file.name, mimeType: file.type, label: file.name }),
        });
      }

      // Parse the file
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`/api/products/${pid}/parse-spec`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY) ?? ""}` },
        body: formData,
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Parse failed");
      const { specs: extracted } = await res.json();
      if (!extracted?.length) {
        setParseErr("No specs could be extracted. Try a different file or add specs manually.");
      } else {
        setDraftSpecs(extracted);
      }
    } catch (err) {
      setParseErr(err instanceof Error ? err.message : "Parse failed");
    } finally {
      setParsing(false);
      await load();
    }
  }

  // ── Inline spec row edit/delete/add ─────────────────────────────────────────
  async function saveEdit(idx: number) {
    const updated = displaySpecs.map((r, i) => i === idx ? { key: editKey, value: editVal } : r);
    await fetch(`/api/products/${pid}/specs`, {
      method: "POST", headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ specs: updated }),
    });
    setEditingRowIdx(null);
    await load();
  }

  async function deleteSpecRow(idx: number) {
    const updated = displaySpecs.filter((_, i) => i !== idx);
    await fetch(`/api/products/${pid}/specs`, {
      method: "POST", headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ specs: updated }),
    });
    await load();
  }

  async function addSpecRow() {
    if (!newKey.trim() || !newVal.trim()) return;
    const updated = [...displaySpecs, { key: newKey.trim(), value: newVal.trim() }];
    await fetch(`/api/products/${pid}/specs`, {
      method: "POST", headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ specs: updated }),
    });
    setNewKey(""); setNewVal(""); setAddingRow(false);
    await load();
  }

  async function deleteMedia(id: number) {
    if (!confirm("Remove this file?")) return;
    await fetch(`/api/products/${pid}/media/${id}`, { method: "DELETE", headers: authHeaders() });
    await load();
  }

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,212,184,0.2)", backgroundColor: "rgba(0,212,184,0.03)" }}>
      {/* Product header */}
      <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: CARD_BDR }}>
        <span className="text-3xl">{product.icon}</span>
        <div>
          <h3 className="font-black text-white text-lg">{product.name}</h3>
          <p className="text-sm" style={{ color: "#94A3B8" }}>{product.model} · {product.brand}</p>
        </div>
        <button onClick={load} className="ml-auto p-2 rounded-lg hover:opacity-70" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
          <RefreshCw className="w-3.5 h-3.5 text-white" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0" style={{ borderBottom: CARD_BDR }}>

        {/* ── Image section ── */}
        <div className="p-5" style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-2 mb-4">
            <ImageIcon className="w-4 h-4" style={{ color: "#8B5CF6" }} />
            <h4 className="font-black text-sm text-white">Product Image</h4>
          </div>

          {/* Current image */}
          <div className="relative mb-3 rounded-xl overflow-hidden" style={{ height: 140, backgroundColor: "rgba(255,255,255,0.04)", border: CARD_BDR }}>
            {productImage
              ? <AuthImage objectPath={productImage.objectPath} alt="Product" style={{ width: "100%", height: "100%" }} />
              : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                  <ImageIcon className="w-8 h-8" style={{ color: "rgba(255,255,255,0.15)" }} />
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>No image uploaded</p>
                </div>
              )}
          </div>

          <input ref={imgFileRef} type="file" accept="image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleImageUpload(f); e.target.value = ""; }} />
          <button onClick={() => imgFileRef.current?.click()} disabled={imgLoading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: "rgba(139,92,246,0.15)", color: "#8B5CF6", border: "1px solid rgba(139,92,246,0.3)" }}>
            {imgLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {imgLoading ? "Uploading…" : productImage ? "Replace Image" : "Upload Image"}
          </button>
          {imgStatus === "ok" && <p className="text-xs mt-2 text-center" style={{ color: "#10B981" }}>Image updated ✓</p>}
          {imgStatus === "err" && <p className="text-xs mt-2 text-center" style={{ color: "#EF4444" }}>Upload failed</p>}
        </div>

        {/* ── Spec file upload ── */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4" style={{ color: "#F59E0B" }} />
            <h4 className="font-black text-sm text-white">Upload Spec Sheet</h4>
          </div>

          <div className="rounded-xl p-4 mb-3" style={{ backgroundColor: "rgba(245,158,11,0.06)", border: "1px dashed rgba(245,158,11,0.3)" }}>
            <p className="text-xs font-bold mb-1" style={{ color: "#F59E0B" }}>Supports PDF, Excel, CSV, images</p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>
              AI reads the file and fills in the spec table below. You review and confirm before anything is saved.
            </p>
          </div>

          <input ref={specFileRef} type="file" accept=".pdf,.xlsx,.xls,.csv,image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleSpecFile(f); e.target.value = ""; }} />
          <button onClick={() => { setParseErr(""); specFileRef.current?.click(); }}
            disabled={parsing}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: "rgba(245,158,11,0.12)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}>
            {parsing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {parsing ? "AI is reading the file…" : "Upload & Parse Spec Sheet"}
          </button>
          {parseErr && (
            <p className="text-xs mt-2 flex items-center gap-1.5" style={{ color: "#EF4444" }}>
              <AlertCircle className="w-3.5 h-3.5" />{parseErr}
            </p>
          )}

          {/* Uploaded spec files list */}
          {specFiles.length > 0 && (
            <div className="mt-3 space-y-1">
              <p className="text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Uploaded files</p>
              {specFiles.map(f => (
                <div key={f.id} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: "#F59E0B" }} />
                  <p className="text-xs flex-1 truncate" style={{ color: "rgba(255,255,255,0.6)" }}>{f.label || f.fileName}</p>
                  <button onClick={() => deleteMedia(f.id)} className="p-1 rounded hover:opacity-70">
                    <Trash2 className="w-3 h-3" style={{ color: "rgba(239,68,68,0.6)" }} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Specs table ── */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TableProperties className="w-4 h-4" style={{ color: "#00D4B8" }} />
            <h4 className="font-black text-sm text-white">Spec Table</h4>
            {specs.length === 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.35)" }}>
                showing static defaults
              </span>
            )}
          </div>
          <button onClick={() => setAddingRow(v => !v)}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{ backgroundColor: "rgba(0,212,184,0.12)", color: "#00D4B8", border: "1px solid rgba(0,212,184,0.25)" }}>
            <Plus className="w-3.5 h-3.5" /> Add Row
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8" style={{ color: "rgba(255,255,255,0.3)" }}>
            <Loader2 className="w-5 h-5 animate-spin mx-auto" />
          </div>
        ) : (
          <div className="space-y-1">
            {/* Add row form */}
            <AnimatePresence>
              {addingRow && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                  className="flex gap-2 items-center pb-1 overflow-hidden">
                  <input value={newKey} onChange={e => setNewKey(e.target.value)}
                    placeholder="Spec name" onKeyDown={e => e.key === "Enter" && addSpecRow()}
                    className="w-2/5 rounded-lg px-3 py-2 text-sm font-medium outline-none" style={INPUT_STYLE} />
                  <input value={newVal} onChange={e => setNewVal(e.target.value)}
                    placeholder="Value" onKeyDown={e => e.key === "Enter" && addSpecRow()}
                    className="flex-1 rounded-lg px-3 py-2 text-sm font-medium outline-none" style={INPUT_STYLE} />
                  <button onClick={addSpecRow} className="p-2 rounded-lg hover:opacity-80" style={{ backgroundColor: "rgba(0,212,184,0.15)" }}>
                    <Check className="w-4 h-4" style={{ color: "#00D4B8" }} />
                  </button>
                  <button onClick={() => setAddingRow(false)} className="p-2 rounded-lg hover:opacity-80" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                    <X className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {displaySpecs.map((row, i) => (
              <div key={i} className="flex items-center gap-2 group px-3 py-2 rounded-lg transition-colors"
                style={{ backgroundColor: editingRowIdx === i ? "rgba(0,212,184,0.06)" : "rgba(255,255,255,0.03)" }}>
                {editingRowIdx === i ? (
                  <>
                    <input value={editKey} onChange={e => setEditKey(e.target.value)}
                      className="w-2/5 rounded-lg px-3 py-1.5 text-sm font-medium outline-none" style={INPUT_STYLE} />
                    <input value={editVal} onChange={e => setEditVal(e.target.value)}
                      className="flex-1 rounded-lg px-3 py-1.5 text-sm font-medium outline-none" style={INPUT_STYLE} />
                    <button onClick={() => saveEdit(i)} className="p-1.5 rounded hover:opacity-80">
                      <Check className="w-3.5 h-3.5" style={{ color: "#10B981" }} />
                    </button>
                    <button onClick={() => setEditingRowIdx(null)} className="p-1.5 rounded hover:opacity-80">
                      <X className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />
                    </button>
                  </>
                ) : (
                  <>
                    <p className="w-2/5 text-xs font-semibold shrink-0" style={{ color: "rgba(255,255,255,0.55)" }}>{row.key}</p>
                    <p className="flex-1 text-xs font-bold text-white">{row.value}</p>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingRowIdx(i); setEditKey(row.key); setEditVal(row.value); }}
                        className="p-1.5 rounded hover:bg-white/5">
                        <Edit3 className="w-3 h-3" style={{ color: "rgba(255,255,255,0.4)" }} />
                      </button>
                      <button onClick={() => deleteSpecRow(i)} className="p-1.5 rounded hover:bg-red-500/10">
                        <Trash2 className="w-3 h-3" style={{ color: "rgba(239,68,68,0.5)" }} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

            {displaySpecs.length === 0 && !addingRow && (
              <p className="text-center py-4 text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                No specs yet — upload a spec sheet or add rows manually.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Parse draft modal */}
      <AnimatePresence>
        {draftSpecs && (
          <ParseDraftModal
            specs={draftSpecs}
            productId={pid}
            onClose={() => setDraftSpecs(null)}
            onSaved={() => { setDraftSpecs(null); load(); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
