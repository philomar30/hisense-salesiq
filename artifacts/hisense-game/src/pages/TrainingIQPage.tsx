import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, FileText, Video, BookOpen, ChevronRight, ChevronDown, ChevronUp,
  Plus, Lock, Play, CheckCircle, Circle, Clock, ArrowLeft, X, Trash2, ExternalLink,
  Loader2, FolderPlus,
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

function authHeaders() {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

const STATIC_MODULES: Module[] = [
  {
    id: "m1", title: "Module 1: ULED & MiniLED Technology", tag: "AV", tagColor: "#0EA5E9",
    lessons: [
      { id: "l1", title: "What is ULED? — Key differentiators vs QLED & OLED", type: "video", duration: "8 min",  done: true  },
      { id: "l2", title: "MiniLED Backlight Explained",                         type: "video", duration: "6 min",  done: true  },
      { id: "l3", title: "Dolby Vision IQ & Filmmaker Mode",                    type: "guide", duration: "4 min",  done: false },
      { id: "l4", title: "ULED Product Range — Spec Sheet (PDF)",               type: "pdf",   duration: "PDF",    done: false },
    ],
  },
  {
    id: "m2", title: "Module 2: Laser TV & Ultra-Short Throw", tag: "AV", tagColor: "#0EA5E9",
    lessons: [
      { id: "l5", title: "How Laser Projection Works",             type: "video", duration: "10 min", done: true  },
      { id: "l6", title: "L9Q vs L5 — Choosing the Right Model",  type: "guide", duration: "5 min",  done: false },
      { id: "l7", title: "Installation & Screen Size Guide (PDF)", type: "pdf",   duration: "PDF",    done: false },
    ],
  },
  {
    id: "m3", title: "Module 3: PureView Refrigerators", tag: "HA", tagColor: "#00D4B8",
    lessons: [
      { id: "l8",  title: "Multi Air Flow & Metal Cooling Technology",  type: "video", duration: "7 min",  done: false },
      { id: "l9",  title: "PureView PX3-Pro Full Product Walkthrough",  type: "video", duration: "12 min", done: false },
      { id: "l10", title: "Objection Handler — \"Why not Samsung?\"",    type: "guide", duration: "3 min",  done: false },
      { id: "l11", title: "Refrigerator Range Spec Sheet (PDF)",         type: "pdf",   duration: "PDF",    done: false },
    ],
  },
  {
    id: "m4", title: "Module 4: Washing Machine Sales Skills", tag: "HA", tagColor: "#00D4B8",
    lessons: [
      { id: "l12", title: "ConnectLife App Demo & WiFi Features",         type: "video", duration: "9 min", done: false },
      { id: "l13", title: "Inverter Motor — 10 Year Warranty Selling Tip", type: "guide", duration: "4 min", done: false },
      { id: "l14", title: "Washing Machine Full Range PDF",                type: "pdf",   duration: "PDF",   done: false },
    ],
  },
];

const TYPE_ICON: Record<LessonType, React.ElementType> = { video: Play, pdf: FileText, guide: BookOpen };
const TYPE_COLOR: Record<LessonType, string> = { video: "#0EA5E9", pdf: "#F59E0B", guide: "#8B5CF6" };

function lessonStatus(m: Module): "completed" | "inprogress" | "notstarted" {
  const done = m.lessons.filter(l => l.done).length;
  if (done === m.lessons.length) return "completed";
  if (done > 0) return "inprogress";
  return "notstarted";
}

/* ── Module accordion ──────────────────────────────────────────────────────── */
function ModuleItem({
  mod, defaultOpen, isAdmin, onDeleteLesson, onDeleteModule,
}: {
  mod: Module;
  defaultOpen?: boolean;
  isAdmin: boolean;
  onDeleteLesson: (moduleId: string, lessonId: string) => void;
  onDeleteModule: (moduleId: string) => void;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const [lessons, setLessons] = useState(mod.lessons);

  useEffect(() => { setLessons(mod.lessons); }, [mod.lessons]);

  const done   = lessons.filter(l => l.done).length;
  const total  = lessons.length;
  const pct    = total === 0 ? 0 : Math.round((done / total) * 100);
  const status = done === total && total > 0 ? "completed" : done > 0 ? "inprogress" : "notstarted";

  const toggleLesson = (id: string) =>
    setLessons(prev => prev.map(l => l.id === id ? { ...l, done: !l.done } : l));

  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
      <div className="flex items-center">
        <button onClick={() => setOpen(o => !o)} className="flex-1 flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors min-w-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="font-bold text-sm" style={{ color: "#fff" }}>{mod.title}</span>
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
            className="p-3 hover:bg-red-500/10 transition-colors mr-1"
            title="Delete module">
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
                <p className="px-4 py-4 text-sm text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
                  No lessons yet. Add one using "+ Add Material".
                </p>
              )}
              {lessons.map((lesson, idx) => {
                const Icon = TYPE_ICON[lesson.type];
                const typeColor = TYPE_COLOR[lesson.type];
                return (
                  <div key={lesson.id}
                    className="flex items-center gap-3 px-4 py-3 border-b last:border-0 hover:bg-white/5 transition-colors"
                    style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                    <button onClick={() => toggleLesson(lesson.id)} className="shrink-0">
                      {lesson.done
                        ? <CheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
                        : <Circle className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />}
                    </button>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${typeColor}15`, border: `1px solid ${typeColor}25` }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: typeColor }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{
                        color: lesson.done ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.85)",
                        textDecoration: lesson.done ? "line-through" : "none",
                      }}>
                        {idx + 1}. {lesson.title}
                      </p>
                      <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                        <span className="ml-1 capitalize font-medium" style={{ color: typeColor }}>{lesson.type}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {lesson.contentUrl && (
                        <a href={lesson.contentUrl} target="_blank" rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                          title="Open material">
                          <ExternalLink className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />
                        </a>
                      )}
                      {isAdmin && lesson.fromDb && (
                        <button onClick={() => onDeleteLesson(mod.id, lesson.id)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                          title="Delete lesson">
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

  // New module fields
  const [newModuleTitle, setNewModuleTitle] = useState("");
  const [newModuleTag, setNewModuleTag] = useState<"HA" | "AV">("HA");

  // Lesson fields
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonType, setLessonType] = useState<LessonType>("video");
  const [lessonDuration, setLessonDuration] = useState("");
  const [lessonUrl, setLessonUrl] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const tagColor: Record<"HA" | "AV", string> = { HA: "#00D4B8", AV: "#0EA5E9" };

  const handleSave = async () => {
    if (!lessonTitle.trim()) { setError("Lesson title is required."); return; }
    if (mode === "new" && !newModuleTitle.trim()) { setError("Module title is required."); return; }

    setSaving(true);
    setError("");

    try {
      let moduleId: number;

      if (mode === "new") {
        const res = await fetch("/api/training/modules", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({
            title: newModuleTitle.trim(),
            tag: newModuleTag,
            tagColor: tagColor[newModuleTag],
          }),
        });
        if (!res.ok) throw new Error(await res.text());
        const mod = await res.json();
        moduleId = mod.id;
      } else {
        moduleId = Number(selectedModuleId);
      }

      const durationFallback = lessonType === "pdf" ? "PDF" : lessonDuration.trim() || "—";
      const res = await fetch("/api/training/lessons", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          moduleId,
          title: lessonTitle.trim(),
          type: lessonType,
          duration: durationFallback,
          contentUrl: lessonUrl.trim(),
        }),
      });
      if (!res.ok) throw new Error(await res.text());

      onSaved();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#0E1F33", border: "1px solid rgba(99,102,241,0.3)" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
              <Plus className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-black text-white text-sm">Add Training Material</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Create a new lesson for promoters</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <X className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>

          {/* Module selection */}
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
              <select
                value={selectedModuleId}
                onChange={e => setSelectedModuleId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}>
                {dbModules.map(m => (
                  <option key={m.dbId} value={m.dbId?.toString()}>{m.title}</option>
                ))}
              </select>
            )}

            {mode === "new" && (
              <div className="space-y-3">
                <input
                  value={newModuleTitle}
                  onChange={e => setNewModuleTitle(e.target.value)}
                  placeholder="e.g. Module 5: Sound Bar Sales"
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
                />
                <div className="flex gap-2">
                  {(["HA", "AV"] as const).map(t => (
                    <button key={t} onClick={() => setNewModuleTag(t)}
                      className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                      style={{
                        backgroundColor: newModuleTag === t ? `${tagColor[t]}18` : "rgba(255,255,255,0.04)",
                        border: newModuleTag === t ? `1px solid ${tagColor[t]}50` : "1px solid rgba(255,255,255,0.08)",
                        color: newModuleTag === t ? tagColor[t] : "rgba(255,255,255,0.45)",
                      }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

          {/* Lesson details */}
          <div className="space-y-3">
            <label className="text-xs font-bold block" style={{ color: "rgba(255,255,255,0.5)" }}>LESSON DETAILS</label>

            <input
              value={lessonTitle}
              onChange={e => setLessonTitle(e.target.value)}
              placeholder="Lesson title (e.g. What is ULED?)"
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
            />

            {/* Type pills */}
            <div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Type</p>
              <div className="flex gap-2">
                {(["video", "pdf", "guide"] as LessonType[]).map(t => {
                  const c = TYPE_COLOR[t];
                  const Icon = TYPE_ICON[t];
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
              <input
                value={lessonDuration}
                onChange={e => setLessonDuration(e.target.value)}
                placeholder="Duration (e.g. 8 min)"
                className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
              />
            )}

            <input
              value={lessonUrl}
              onChange={e => setLessonUrl(e.target.value)}
              placeholder={lessonType === "pdf" ? "PDF URL (Google Drive, OneDrive…)" : "Video or guide URL (optional)"}
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
            />
          </div>

          {error && (
            <p className="text-xs px-3 py-2 rounded-xl" style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#F87171" }}>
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
          <button onClick={handleSave} disabled={saving}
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
  const [showModal, setShowModal] = useState(false);
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  const fetchModules = useCallback(async () => {
    try {
      const res = await fetch("/api/training/modules");
      if (!res.ok) { setLoadingDb(false); return; }
      const data = await res.json();
      const mapped: Module[] = data.map((m: {
        id: number; title: string; tag: string; tagColor: string;
        lessons: { id: number; title: string; type: string; duration: string; contentUrl: string }[];
      }) => ({
        id: `db-${m.id}`,
        dbId: m.id,
        title: m.title,
        tag: m.tag,
        tagColor: m.tagColor,
        fromDb: true,
        lessons: m.lessons.map(l => ({
          id: `db-lesson-${l.id}`,
          dbId: l.id,
          title: l.title,
          type: l.type as LessonType,
          duration: l.duration,
          contentUrl: l.contentUrl,
          done: false,
          fromDb: true,
        })),
      }));
      setDbModules(mapped);
    } catch { /* silently use static */ }
    finally { setLoadingDb(false); }
  }, []);

  useEffect(() => { fetchModules(); }, [fetchModules]);

  // Merge: DB modules first, then static ones not already covered
  const allModules = dbModules.length > 0
    ? [...dbModules, ...STATIC_MODULES]
    : STATIC_MODULES;

  const STATUS_TABS: { id: StatusFilter; label: string }[] = [
    { id: "all",        label: "All Modules"  },
    { id: "inprogress", label: "In Progress"  },
    { id: "completed",  label: "Completed"    },
  ];

  const visibleModules = allModules.filter(m => {
    if (statusFilter === "all") return true;
    const s = lessonStatus(m);
    return statusFilter === "inprogress" ? s === "inprogress" : s === "completed";
  });

  const totalLessons = allModules.flatMap(m => m.lessons);
  const doneLessons  = totalLessons.filter(l => l.done);
  const overallPct   = totalLessons.length === 0 ? 0 : Math.round((doneLessons.length / totalLessons.length) * 100);

  const handleDeleteLesson = async (_moduleId: string, lessonId: string) => {
    const numId = Number(lessonId.replace("db-lesson-", ""));
    if (!confirm("Delete this lesson?")) return;
    await fetch(`/api/training/lessons/${numId}`, { method: "DELETE", headers: authHeaders() });
    fetchModules();
  };

  const handleDeleteModule = async (moduleId: string) => {
    const numId = Number(moduleId.replace("db-", ""));
    if (!confirm("Delete this entire module and all its lessons?")) return;
    await fetch(`/api/training/modules/${numId}`, { method: "DELETE", headers: authHeaders() });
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
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-5 sm:p-7"
          style={{ background: "linear-gradient(130deg, #0F1A2E 0%, #0A1525 50%, #1A0A2E12 100%)", border: CARD_BDR }}
        >
          <div style={{ position: "absolute", top: -40, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)", pointerEvents: "none" }} />
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold mb-1 tracking-wider" style={{ color: "rgba(99,102,241,0.85)" }}>TRAINING MATERIALS</p>
              <h1 className="font-black text-2xl mb-1" style={{ color: "#ffffff" }}>Training IQ</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${overallPct}%`, background: "linear-gradient(90deg,#6366F1,#8B5CF6)" }} />
                </div>
                <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {loadingDb ? "Loading…" : `${doneLessons.length}/${totalLessons.length} lessons · ${overallPct}% complete`}
                </span>
              </div>
            </div>
            {isAdmin && (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition-all hover:opacity-90 active:scale-95"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
              >
                <Plus className="w-4 h-4" />
                Add Material
              </button>
            )}
          </div>
        </motion.div>

        {/* Status filter */}
        <div className="flex gap-2 flex-wrap">
          {STATUS_TABS.map(tab => {
            const isActive = statusFilter === tab.id;
            const count = tab.id === "all"
              ? allModules.length
              : allModules.filter(m => lessonStatus(m) === (tab.id === "inprogress" ? "inprogress" : "completed")).length;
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

        {/* DB-added badge */}
        {dbModules.length > 0 && (
          <div className="flex items-center gap-2 text-xs" style={{ color: "rgba(99,102,241,0.6)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            {dbModules.length} admin-added module{dbModules.length !== 1 ? "s" : ""} · {STATIC_MODULES.length} built-in modules
          </div>
        )}

        {/* Module list */}
        <div className="space-y-3">
          {loadingDb ? (
            <div className="flex items-center justify-center py-10 gap-2" style={{ color: "rgba(255,255,255,0.3)" }}>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Loading modules…</span>
            </div>
          ) : visibleModules.length > 0 ? (
            visibleModules.map((mod, i) => (
              <motion.div key={mod.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <ModuleItem
                  mod={mod}
                  defaultOpen={i === 0}
                  isAdmin={isAdmin}
                  onDeleteLesson={handleDeleteLesson}
                  onDeleteModule={handleDeleteModule}
                />
              </motion.div>
            ))
          ) : (
            <div className="rounded-2xl flex flex-col items-center justify-center py-16 text-center" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
              <CheckCircle className="w-10 h-10 mb-3" style={{ color: "rgba(99,102,241,0.4)" }} />
              <p className="font-bold text-white mb-1">No modules match this filter</p>
              <button onClick={() => setStatusFilter("all")} className="mt-4 text-xs font-bold px-4 py-2 rounded-xl"
                style={{ backgroundColor: "rgba(99,102,241,0.12)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.25)" }}>
                View All Modules
              </button>
            </div>
          )}
        </div>

        {/* Promoter locked notice */}
        {!isAdmin && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: CARD_BDR }}>
            <Lock className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>
              New materials are uploaded by your trainer — check back regularly
            </p>
          </div>
        )}

        {/* Bottom CTAs */}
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
      </div>

      {/* Add Material modal */}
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
