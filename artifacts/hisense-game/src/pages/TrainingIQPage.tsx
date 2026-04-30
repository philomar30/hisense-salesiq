import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, FileText, Video, BookOpen, ChevronRight, ChevronDown, ChevronUp,
  Plus, Lock, Play, CheckCircle, Circle, Clock, X, Trash2, ExternalLink,
  Loader2, FolderPlus, Upload, Link, ArrowLeft, FilePlus2,
} from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface TrainingIQPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onCompare?: () => void;
  onSpecIQ?: () => void;
  onSearch?: (q: string) => void;
}

type StatusFilter = "all" | "inprogress" | "completed";
type LessonType = "video" | "pdf" | "guide";

interface Lesson {
  id: string;
  dbId?: number;
  title: string;
  type: LessonType;
  duration: string;
  contentUrl?: string;
  done: boolean;
  fromDb?: boolean;
}
interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  tag: string;
  tagColor: string;
  fromDb?: boolean;
  dbId?: number;
}

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const ACCENT   = "#6366F1";
const TOKEN_KEY = "hq_auth_token";

function authHeaders(contentType = true) {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return contentType
    ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
    : { Authorization: `Bearer ${token}` };
}

async function apiToggleLesson(lessonDbId: number, markDone: boolean) {
  const method = markDone ? "POST" : "DELETE";
  await fetch(`/api/training/progress/${lessonDbId}`, {
    method,
    headers: authHeaders(false) as HeadersInit,
  });
}

const TYPE_ICON: Record<LessonType, React.ElementType> = { video: Play, pdf: FileText, guide: BookOpen };
const TYPE_COLOR: Record<LessonType, string> = { video: "#0EA5E9", pdf: "#F59E0B", guide: "#8B5CF6" };
const TYPE_ACCEPT: Record<LessonType, string> = {
  video: "video/*",
  pdf: ".pdf,application/pdf",
  guide: ".pdf,.doc,.docx,.ppt,.pptx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function isObjectPath(url: string) { return url?.startsWith("/objects/"); }

async function openLesson(contentUrl: string) {
  if (!contentUrl) return;
  if (isObjectPath(contentUrl)) {
    try {
      const res = await fetch(`/api/storage${contentUrl}`, { headers: authHeaders(false) as HeadersInit });
      if (!res.ok) return;
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.click();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
    } catch { /* silently fail */ }
  } else {
    window.open(contentUrl, "_blank", "noopener,noreferrer");
  }
}

function lessonStatus(m: Module, completedIds: Set<number>): "completed" | "inprogress" | "notstarted" {
  const done = m.lessons.filter(l => l.dbId != null && completedIds.has(l.dbId)).length;
  if (done === m.lessons.length && m.lessons.length > 0) return "completed";
  if (done > 0) return "inprogress";
  return "notstarted";
}

/* ── Module accordion ──────────────────────────────────────────────────────── */
function ModuleItem({
  mod, defaultOpen, isAdmin, completedIds, onToggleLesson, onDeleteLesson, onDeleteModule,
}: {
  mod: Module; defaultOpen?: boolean; isAdmin: boolean;
  completedIds: Set<number>;
  onToggleLesson: (lessonDbId: number, markDone: boolean) => void;
  onDeleteLesson: (moduleId: string, lessonId: string) => void;
  onDeleteModule: (moduleId: string) => void;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const lessons = mod.lessons;
  const done    = lessons.filter(l => l.dbId != null && completedIds.has(l.dbId)).length;
  const total   = lessons.length;
  const pct     = total === 0 ? 0 : Math.round((done / total) * 100);
  const status  = done === total && total > 0 ? "completed" : done > 0 ? "inprogress" : "notstarted";

  const toggleLesson = (lesson: Lesson) => {
    if (lesson.dbId == null) return;
    const isDone = completedIds.has(lesson.dbId);
    onToggleLesson(lesson.dbId, !isDone);
  };

  const handleOpen = async (lesson: Lesson) => {
    if (!lesson.contentUrl) return;
    setOpeningId(lesson.id);
    await openLesson(lesson.contentUrl);
    setOpeningId(null);
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
      <div className="flex items-center">
        <button onClick={() => setOpen(o => !o)} className="flex-1 flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors min-w-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="font-bold text-sm text-white">{mod.title}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${mod.tagColor}18`, color: mod.tagColor }}>{mod.tag}</span>
              {status === "completed" && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
                  style={{ backgroundColor: "rgba(16,185,129,0.14)", color: "#10B981" }}>
                  <CheckCircle className="w-3 h-3" /> Completed
                </span>
              )}
              {status === "inprogress" && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
                  style={{ backgroundColor: "rgba(99,102,241,0.14)", color: "#818CF8" }}>
                  <Clock className="w-3 h-3" /> In Progress
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                <div className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: status === "completed" ? "#10B981" : ACCENT }} />
              </div>
              <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.45)" }}>
                {done}/{total} · {pct}%
              </span>
            </div>
          </div>
          <div className="shrink-0 ml-2">
            {open ? <ChevronUp className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}
          </div>
        </button>
        {isAdmin && mod.fromDb && (
          <button onClick={() => onDeleteModule(mod.id)}
            className="p-3 hover:bg-red-500/10 transition-colors mr-1" title="Delete module">
            <Trash2 className="w-4 h-4" style={{ color: "rgba(239,68,68,0.5)" }} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {lessons.length === 0 && (
                <p className="px-4 py-5 text-sm text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
                  No lessons yet — add one with "+ Add Material".
                </p>
              )}
              {lessons.map((lesson, idx) => {
                const Icon = TYPE_ICON[lesson.type];
                const typeColor = TYPE_COLOR[lesson.type];
                const hasContent = !!lesson.contentUrl;
                const isDone = lesson.dbId != null && completedIds.has(lesson.dbId);
                return (
                  <div key={lesson.id}
                    className="flex items-center gap-3 px-4 py-3 border-b last:border-0 hover:bg-white/5 transition-colors"
                    style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                    <button onClick={() => toggleLesson(lesson)} className="shrink-0">
                      {isDone
                        ? <CheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
                        : <Circle className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />}
                    </button>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${typeColor}15`, border: `1px solid ${typeColor}25` }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: typeColor }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{
                        color: isDone ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.85)",
                        textDecoration: isDone ? "line-through" : "none",
                      }}>
                        {idx + 1}. {lesson.title}
                      </p>
                      <p className="text-xs mt-0.5 flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                        <span className="capitalize font-medium" style={{ color: typeColor }}>{lesson.type}</span>
                        {hasContent && isObjectPath(lesson.contentUrl!) && (
                          <span className="text-xs px-1.5 py-0.5 rounded-md"
                            style={{ backgroundColor: `${typeColor}15`, color: typeColor, fontSize: 10 }}>
                            Uploaded
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {hasContent && (
                        <button
                          onClick={() => handleOpen(lesson)}
                          disabled={openingId === lesson.id}
                          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
                          title={isObjectPath(lesson.contentUrl!) ? "Download / open file" : "Open link"}>
                          {openingId === lesson.id
                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: "rgba(255,255,255,0.5)" }} />
                            : <ExternalLink className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />}
                        </button>
                      )}
                      {isAdmin && lesson.fromDb && (
                        <button onClick={() => onDeleteLesson(mod.id, lesson.id)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors" title="Delete lesson">
                          <Trash2 className="w-3.5 h-3.5" style={{ color: "rgba(239,68,68,0.45)" }} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Add Material Modal ────────────────────────────────────────────────────── */
interface AddMaterialModalProps {
  dbModules: Module[];
  onClose: () => void;
  onSaved: () => void;
}

function AddMaterialModal({ dbModules, onClose, onSaved }: AddMaterialModalProps) {
  const [mode, setMode] = useState<"existing" | "new">(dbModules.length > 0 ? "existing" : "new");
  const [selectedModuleId, setSelectedModuleId] = useState(dbModules[0]?.dbId?.toString() ?? "");

  const [newModuleTitle, setNewModuleTitle] = useState("");
  const [newModuleTag, setNewModuleTag] = useState<"HA" | "AV">("HA");

  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonType, setLessonType] = useState<LessonType>("video");
  const [lessonDuration, setLessonDuration] = useState("");

  // Content: either a URL or an uploaded file
  const [contentMode, setContentMode] = useState<"url" | "file">("url");
  const [lessonUrl, setLessonUrl] = useState("");
  const [uploadedPath, setUploadedPath] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const tagColor: Record<"HA" | "AV", string> = { HA: "#00D4B8", AV: "#0EA5E9" };

  // When type changes to video, default to URL mode
  useEffect(() => {
    if (lessonType === "video") {
      setContentMode("url");
    }
  }, [lessonType]);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadProgress(10);
    setError("");
    try {
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: authHeaders() as HeadersInit,
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!urlRes.ok) throw new Error("Could not get upload URL");
      const { uploadURL, objectPath } = await urlRes.json();
      setUploadProgress(30);

      await fetch(uploadURL, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      setUploadProgress(100);
      setUploadedPath(objectPath);
      setUploadedFileName(file.name);
    } catch {
      setError("File upload failed — check your connection and try again.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const handleSave = async () => {
    if (!lessonTitle.trim()) { setError("Lesson title is required."); return; }
    if (mode === "new" && !newModuleTitle.trim()) { setError("Module title is required."); return; }
    if (contentMode === "file" && uploading) { setError("Please wait for upload to finish."); return; }

    const finalUrl = contentMode === "file" ? (uploadedPath ?? "") : lessonUrl.trim();

    setSaving(true);
    setError("");
    try {
      let moduleId: number;
      if (mode === "new") {
        const res = await fetch("/api/training/modules", {
          method: "POST",
          headers: authHeaders() as HeadersInit,
          body: JSON.stringify({ title: newModuleTitle.trim(), tag: newModuleTag, tagColor: tagColor[newModuleTag] }),
        });
        if (!res.ok) throw new Error(await res.text());
        moduleId = (await res.json()).id;
      } else {
        moduleId = Number(selectedModuleId);
      }

      const durationFallback = lessonType === "pdf" ? "PDF" : lessonDuration.trim() || "—";
      const res = await fetch("/api/training/lessons", {
        method: "POST",
        headers: authHeaders() as HeadersInit,
        body: JSON.stringify({
          moduleId, title: lessonTitle.trim(), type: lessonType,
          duration: durationFallback, contentUrl: finalUrl,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      onSaved();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const showFilePicker = lessonType !== "video";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.75)" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#0E1F33", border: "1px solid rgba(99,102,241,0.3)" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
              <Plus className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-black text-white text-sm">Add Training Material</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Upload a file or add a link for promoters</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <X className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>

          {/* ── Module section ── */}
          <div>
            <label className="text-xs font-bold mb-2 block" style={{ color: "rgba(255,255,255,0.5)" }}>MODULE</label>
            <div className="flex gap-2 mb-3">
              {dbModules.length > 0 && (
                <button onClick={() => setMode("existing")}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{
                    backgroundColor: mode === "existing" ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)",
                    border: mode === "existing" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)",
                    color: mode === "existing" ? "#818CF8" : "rgba(255,255,255,0.45)",
                  }}>
                  Existing Module
                </button>
              )}
              <button onClick={() => setMode("new")}
                className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                style={{
                  backgroundColor: mode === "new" ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)",
                  border: mode === "new" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)",
                  color: mode === "new" ? "#818CF8" : "rgba(255,255,255,0.45)",
                }}>
                <FolderPlus className="w-3.5 h-3.5" /> New Module
              </button>
            </div>

            {mode === "existing" && dbModules.length > 0 && (
              <select value={selectedModuleId} onChange={e => setSelectedModuleId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}>
                {dbModules.map(m => <option key={m.dbId} value={m.dbId?.toString()}>{m.title}</option>)}
              </select>
            )}

            {mode === "new" && (
              <div className="space-y-3">
                <input value={newModuleTitle} onChange={e => setNewModuleTitle(e.target.value)}
                  placeholder="e.g. Module 5: Sound Bar Sales"
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />
                <div className="flex gap-2">
                  {(["HA", "AV"] as const).map(t => (
                    <button key={t} onClick={() => setNewModuleTag(t)}
                      className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                      style={{
                        backgroundColor: newModuleTag === t ? `${tagColor[t]}18` : "rgba(255,255,255,0.04)",
                        border: newModuleTag === t ? `1px solid ${tagColor[t]}50` : "1px solid rgba(255,255,255,0.08)",
                        color: newModuleTag === t ? tagColor[t] : "rgba(255,255,255,0.45)",
                      }}>{t}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

          {/* ── Lesson details ── */}
          <div className="space-y-3">
            <label className="text-xs font-bold block" style={{ color: "rgba(255,255,255,0.5)" }}>LESSON DETAILS</label>

            <input value={lessonTitle} onChange={e => setLessonTitle(e.target.value)}
              placeholder="Lesson title (e.g. What is ULED?)"
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />

            {/* Type pills */}
            <div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Type</p>
              <div className="flex gap-2">
                {(["video", "pdf", "guide"] as LessonType[]).map(t => {
                  const c = TYPE_COLOR[t]; const Icon = TYPE_ICON[t];
                  return (
                    <button key={t} onClick={() => setLessonType(t)}
                      className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                      style={{
                        backgroundColor: lessonType === t ? `${c}18` : "rgba(255,255,255,0.04)",
                        border: lessonType === t ? `1px solid ${c}50` : "1px solid rgba(255,255,255,0.08)",
                        color: lessonType === t ? c : "rgba(255,255,255,0.4)",
                      }}>
                      <Icon className="w-3 h-3" style={{ width: 12, height: 12 }} />
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>

            {lessonType !== "pdf" && (
              <input value={lessonDuration} onChange={e => setLessonDuration(e.target.value)}
                placeholder="Duration (e.g. 8 min)"
                className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />
            )}

            {/* Content: URL vs File upload */}
            <div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Content</p>

              {/* Toggle URL / Upload (upload only for non-video) */}
              <div className="flex gap-2 mb-3">
                <button onClick={() => setContentMode("url")}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  style={{
                    backgroundColor: contentMode === "url" ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.04)",
                    border: contentMode === "url" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)",
                    color: contentMode === "url" ? "#818CF8" : "rgba(255,255,255,0.4)",
                  }}>
                  <Link className="w-3 h-3" /> Link / URL
                </button>
                {showFilePicker && (
                  <button onClick={() => setContentMode("file")}
                    className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    style={{
                      backgroundColor: contentMode === "file" ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.04)",
                      border: contentMode === "file" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)",
                      color: contentMode === "file" ? "#818CF8" : "rgba(255,255,255,0.4)",
                    }}>
                    <Upload className="w-3 h-3" /> Upload File
                  </button>
                )}
              </div>

              {contentMode === "url" && (
                <input value={lessonUrl} onChange={e => setLessonUrl(e.target.value)}
                  placeholder={lessonType === "video" ? "YouTube / Vimeo URL" : lessonType === "pdf" ? "PDF URL (optional)" : "Guide URL (optional)"}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />
              )}

              {contentMode === "file" && (
                <div>
                  <input ref={fileRef} type="file" accept={TYPE_ACCEPT[lessonType]} className="hidden"
                    onChange={handleFileSelect} />
                  {uploadedPath ? (
                    <div className="flex items-center gap-3 px-3 py-3 rounded-xl"
                      style={{ backgroundColor: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                      <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#10B981" }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold" style={{ color: "#10B981" }}>File uploaded</p>
                        <p className="text-xs truncate mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{uploadedFileName}</p>
                      </div>
                      <button onClick={() => { setUploadedPath(null); setUploadedFileName(null); }}
                        className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                        <X className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />
                      </button>
                    </div>
                  ) : uploading ? (
                    <div className="px-3 py-3 rounded-xl" style={{ backgroundColor: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#818CF8" }} />
                        <p className="text-xs font-bold" style={{ color: "#818CF8" }}>Uploading…</p>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${uploadProgress}%`, backgroundColor: "#6366F1" }} />
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full py-5 rounded-xl border-2 border-dashed flex flex-col items-center gap-2 transition-all hover:bg-white/5"
                      style={{ borderColor: "rgba(99,102,241,0.3)" }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: "rgba(99,102,241,0.12)" }}>
                        <FilePlus2 className="w-5 h-5" style={{ color: "#818CF8" }} />
                      </div>
                      <div className="text-center">
                        <p className="text-xs font-bold" style={{ color: "#818CF8" }}>
                          {lessonType === "pdf" ? "Upload PDF file" : "Upload document"}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                          {lessonType === "pdf" ? "PDF up to 20 MB" : "PDF, Word, PowerPoint up to 20 MB"}
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {error && (
            <p className="text-xs px-3 py-2.5 rounded-xl"
              style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#F87171" }}>
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-5 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving || uploading}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
            {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : "Save Material"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Main Page ─────────────────────────────────────────────────────────────── */
export default function TrainingIQPage({ onBack, onAdmin, onCompare, onSpecIQ, onSearch }: TrainingIQPageProps) {
  const { user, logout } = useAuth();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [dbModules, setDbModules] = useState<Module[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  const fetchProgress = useCallback(async () => {
    try {
      const res = await fetch("/api/training/progress", { headers: authHeaders(false) as HeadersInit });
      if (!res.ok) return;
      const ids: number[] = await res.json();
      setCompletedIds(new Set(ids));
    } catch { /* ignore */ }
  }, []);

  const fetchModules = useCallback(async () => {
    try {
      const res = await fetch("/api/training/modules");
      if (!res.ok) { setLoadingDb(false); return; }
      const data = await res.json();
      const mapped: Module[] = data.map((m: {
        id: number; title: string; tag: string; tagColor: string;
        lessons: { id: number; title: string; type: string; duration: string; contentUrl: string }[];
      }) => ({
        id: `db-${m.id}`, dbId: m.id, title: m.title, tag: m.tag, tagColor: m.tagColor, fromDb: true,
        lessons: m.lessons.map(l => ({
          id: `db-lesson-${l.id}`, dbId: l.id,
          title: l.title, type: l.type as LessonType, duration: l.duration,
          contentUrl: l.contentUrl || undefined, done: false, fromDb: true,
        })),
      }));
      setDbModules(mapped);
    } catch { /* silently use empty */ }
    finally { setLoadingDb(false); }
  }, []);

  useEffect(() => {
    fetchModules();
    fetchProgress();
  }, [fetchModules, fetchProgress]);

  const handleToggleLesson = useCallback((lessonDbId: number, markDone: boolean) => {
    // Optimistic update — no need to wait for the API
    setCompletedIds(prev => {
      const next = new Set(prev);
      markDone ? next.add(lessonDbId) : next.delete(lessonDbId);
      return next;
    });
    // Fire-and-forget API call
    apiToggleLesson(lessonDbId, markDone);
  }, []);

  // Only DB modules — no static demo data
  const allModules = dbModules;

  const STATUS_TABS: { id: StatusFilter; label: string }[] = [
    { id: "all",        label: "All Modules"  },
    { id: "inprogress", label: "In Progress"  },
    { id: "completed",  label: "Completed"    },
  ];

  const visibleModules = allModules.filter(m => {
    if (statusFilter === "all") return true;
    const s = lessonStatus(m, completedIds);
    return statusFilter === "inprogress" ? s === "inprogress" : s === "completed";
  });

  const totalLessons = allModules.flatMap(m => m.lessons);
  const doneLessons  = totalLessons.filter(l => l.dbId != null && completedIds.has(l.dbId));
  const overallPct   = totalLessons.length === 0 ? 0 : Math.round((doneLessons.length / totalLessons.length) * 100);

  const handleDeleteLesson = async (_moduleId: string, lessonId: string) => {
    const numId = Number(lessonId.replace("db-lesson-", ""));
    if (!confirm("Delete this lesson?")) return;
    await fetch(`/api/training/lessons/${numId}`, { method: "DELETE", headers: authHeaders() as HeadersInit });
    fetchModules();
  };

  const handleDeleteModule = async (moduleId: string) => {
    const numId = Number(moduleId.replace("db-", ""));
    if (!confirm("Delete this entire module and all its lessons?")) return;
    await fetch(`/api/training/modules/${numId}`, { method: "DELETE", headers: authHeaders() as HeadersInit });
    fetchModules();
  };

  return (
    <SidebarLayout
      active="trainingIQ"
      onHome={onBack}
      onSpecIQ={onSpecIQ ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={onBack}
      onTrainingIQ={() => {}}
      onHowItWorks={onBack}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      onSearch={onSearch}
    >
      <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-5 sm:space-y-6" style={{ backgroundColor: "#0E1F33", minHeight: "100%" }}>

        {/* Back button mobile */}
        <button onClick={onBack}
          className="flex md:hidden items-center gap-1.5 text-xs font-bold hover:opacity-70 transition-opacity"
          style={{ color: "rgba(255,255,255,0.45)" }}>
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>

        {/* Header card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-5 sm:p-7"
          style={{ background: "linear-gradient(130deg, #0F1A2E 0%, #0A1525 50%, #1A0A2E12 100%)", border: CARD_BDR }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)", pointerEvents: "none" }} />
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold mb-1 tracking-wider" style={{ color: "rgba(99,102,241,0.85)" }}>TRAINING MATERIALS</p>
              <h1 className="font-black text-2xl mb-1 text-white">Training IQ</h1>
              {totalLessons.length > 0 ? (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${overallPct}%`, background: "linear-gradient(90deg,#6366F1,#8B5CF6)" }} />
                  </div>
                  <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {doneLessons.length}/{totalLessons.length} lessons · {overallPct}%
                  </span>
                </div>
              ) : (
                <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {isAdmin ? "Upload your first training module to get started." : "No training materials yet — check back soon."}
                </p>
              )}
            </div>
            {isAdmin && (
              <button onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition-all hover:opacity-90 active:scale-95"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
                <Plus className="w-4 h-4" />
                Add Material
              </button>
            )}
          </div>
        </motion.div>

        {/* Status filter tabs — only when modules exist */}
        {allModules.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {STATUS_TABS.map(tab => {
              const isActive = statusFilter === tab.id;
              const count = tab.id === "all"
                ? allModules.length
                : allModules.filter(m => lessonStatus(m, completedIds) === (tab.id === "inprogress" ? "inprogress" : "completed")).length;
              return (
                <button key={tab.id} onClick={() => setStatusFilter(tab.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    backgroundColor: isActive ? "rgba(99,102,241,0.15)" : CARD_BG,
                    border: isActive ? "1px solid rgba(99,102,241,0.4)" : CARD_BDR,
                    color: isActive ? "#818CF8" : "rgba(255,255,255,0.5)",
                  }}>
                  {tab.label}
                  <span className="text-xs font-black px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: isActive ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.06)", color: isActive ? "#818CF8" : "rgba(255,255,255,0.35)" }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Module list */}
        <div className="space-y-3">
          {loadingDb ? (
            <div className="flex items-center justify-center py-10 gap-2" style={{ color: "rgba(255,255,255,0.3)" }}>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Loading modules…</span>
            </div>
          ) : allModules.length === 0 ? (
            /* Empty state */
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="rounded-2xl flex flex-col items-center justify-center py-16 text-center px-6"
              style={{ backgroundColor: CARD_BG, border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))", border: "1px solid rgba(99,102,241,0.2)" }}>
                <GraduationCap className="w-7 h-7" style={{ color: "#818CF8" }} />
              </div>
              <p className="font-black text-white mb-2">No training materials yet</p>
              <p className="text-sm max-w-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
                {isAdmin
                  ? "Upload your first module — add PDF spec sheets, training videos, or guides for your promoters."
                  : "Your trainer hasn't uploaded any materials yet. Check back soon."}
              </p>
              {isAdmin && (
                <button onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
                  <Plus className="w-4 h-4" /> Add First Module
                </button>
              )}
            </motion.div>
          ) : visibleModules.length === 0 ? (
            <div className="rounded-2xl flex flex-col items-center justify-center py-12 text-center" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
              <p className="font-bold text-white mb-1">No modules match this filter</p>
              <button onClick={() => setStatusFilter("all")} className="mt-4 text-xs font-bold px-4 py-2 rounded-xl"
                style={{ backgroundColor: "rgba(99,102,241,0.12)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.25)" }}>
                View All Modules
              </button>
            </div>
          ) : (
            visibleModules.map((mod, i) => (
              <motion.div key={mod.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <ModuleItem
                  mod={mod} defaultOpen={i === 0} isAdmin={isAdmin}
                  completedIds={completedIds}
                  onToggleLesson={handleToggleLesson}
                  onDeleteLesson={handleDeleteLesson} onDeleteModule={handleDeleteModule}
                />
              </motion.div>
            ))
          )}
        </div>

        {/* Promoter locked notice */}
        {!isAdmin && allModules.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: CARD_BDR }}>
            <Lock className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>
              New materials are uploaded by your trainer — check back regularly
            </p>
          </div>
        )}

        {/* Bottom CTA */}
        {allModules.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-3">
            <button onClick={onBack}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all hover:opacity-80"
              style={{ backgroundColor: CARD_BG, border: CARD_BDR, color: "rgba(255,255,255,0.65)" }}>
              ← Back to Home
            </button>
            <button onClick={onSpecIQ}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "#00D4B8" }}>
              Explore Spec IQ <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <AddMaterialModal
            dbModules={dbModules}
            onClose={() => setShowModal(false)}
            onSaved={fetchModules}
          />
        )}
      </AnimatePresence>
    </SidebarLayout>
  );
}
