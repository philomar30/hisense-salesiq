import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, FileText, Video, BookOpen, ChevronRight,
  Plus, Play, CheckCircle, Circle, Clock, X, Trash2,
  Loader2, FolderPlus, Upload, Link as LinkIcon, ArrowLeft,
  FilePlus2, Star, LayoutGrid, List, Trophy, Lock, RotateCcw,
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
type ViewMode = "grid" | "list";

interface Lesson {
  id: string; dbId?: number; title: string; type: LessonType;
  duration: string; contentUrl?: string; done: boolean; fromDb?: boolean;
}
interface Module {
  id: string; title: string; lessons: Lesson[]; tag: string;
  tagColor: string; fromDb?: boolean; dbId?: number;
}

const TOKEN_KEY        = "hq_auth_token";
const CARD_BG          = "rgba(255,255,255,0.04)";
const CARD_BDR         = "1px solid rgba(255,255,255,0.08)";
const MODULES_CACHE_KEY = "hq_training_modules_v1";
const MODULES_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function authHeaders(ct = true) {
  const tok = localStorage.getItem(TOKEN_KEY) ?? "";
  return ct ? { Authorization: `Bearer ${tok}`, "Content-Type": "application/json" }
             : { Authorization: `Bearer ${tok}` };
}
function isObjectPath(url: string) { return url?.startsWith("/objects/"); }

function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}
function getVimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(\d+)/);
  return m ? m[1] : null;
}

async function apiToggleLesson(lessonDbId: number, markDone: boolean) {
  const method = markDone ? "POST" : "DELETE";
  await fetch(`/api/training/progress/${lessonDbId}`, { method, headers: authHeaders(false) as HeadersInit });
}

const TYPE_ICON: Record<LessonType, React.ElementType> = { video: Play, pdf: FileText, guide: BookOpen };
const TYPE_COLOR: Record<LessonType, string>            = { video: "#0EA5E9", pdf: "#F59E0B", guide: "#8B5CF6" };
const TYPE_ACCEPT: Record<LessonType, string>           = {
  video: "video/*",
  pdf: ".pdf,application/pdf",
  guide: ".pdf,.doc,.docx,.ppt,.pptx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function modProgress(m: Module, completedIds: Set<number>) {
  const done = m.lessons.filter(l => l.dbId != null && completedIds.has(l.dbId)).length;
  const total = m.lessons.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const status: "completed" | "inprogress" | "notstarted" =
    done === total && total > 0 ? "completed" : done > 0 ? "inprogress" : "notstarted";
  return { done, total, pct, status };
}

function mapModules(data: {
  id: number; title: string; tag: string; tagColor: string;
  lessons: { id: number; title: string; type: string; duration: string; contentUrl: string }[];
}[]): Module[] {
  return data.map(m => ({
    id: `db-${m.id}`, dbId: m.id, title: m.title, tag: m.tag, tagColor: m.tagColor, fromDb: true,
    lessons: m.lessons.map(l => ({
      id: `db-lesson-${l.id}`, dbId: l.id, title: l.title, type: l.type as LessonType,
      duration: l.duration, contentUrl: l.contentUrl || undefined, done: false, fromDb: true,
    })),
  }));
}

/* ── Module Card (presentation-style, like Hisense Learn&Share portal) ────── */
const COVER_THEMES = [
  { bg: "linear-gradient(145deg,#0B1E38 0%,#0D2D52 50%,#0A1E3D 100%)", accent: "#3B82F6", glow: "#1D4ED8" },
  { bg: "linear-gradient(145deg,#1A0A38 0%,#2D0F6B 50%,#1A0A45 100%)", accent: "#8B5CF6", glow: "#6D28D9" },
  { bg: "linear-gradient(145deg,#083322 0%,#0A4A30 50%,#062B1B 100%)", accent: "#10B981", glow: "#059669" },
  { bg: "linear-gradient(145deg,#2A0A0A 0%,#4A1010 50%,#220808 100%)", accent: "#EF4444", glow: "#DC2626" },
  { bg: "linear-gradient(145deg,#1A1A0A 0%,#332A00 50%,#1A1400 100%)", accent: "#F59E0B", glow: "#D97706" },
  { bg: "linear-gradient(145deg,#081A2A 0%,#003A4A 50%,#002030 100%)", accent: "#00D4B8", glow: "#0891B2" },
];

function ModuleCard({
  mod, completedIds, idx, isAdmin, onSelect, onDelete,
}: {
  mod: Module; completedIds: Set<number>; idx: number; isAdmin: boolean;
  onSelect: () => void; onDelete: () => void;
}) {
  const { done, total, pct, status } = modProgress(mod, completedIds);
  const theme = COVER_THEMES[idx % COVER_THEMES.length];

  const typeBreakdown = mod.lessons.reduce<Record<LessonType, number>>({ video: 0, pdf: 0, guide: 0 }, (acc, l) => {
    acc[l.type] = (acc[l.type] ?? 0) + 1; return acc;
  });

  const ctaLabel = status === "notstarted" ? "Start Course" : status === "completed" ? "Review" : "Continue";
  const ctaBg = status === "completed"
    ? "linear-gradient(135deg,#10B981,#059669)"
    : "linear-gradient(135deg,#6366F1,#8B5CF6)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07, type: "spring", stiffness: 260, damping: 22 }}
      className="rounded-2xl overflow-hidden cursor-pointer group flex flex-col"
      style={{ backgroundColor: "#152843", border: "1px solid rgba(255,255,255,0.07)", boxShadow: "0 4px 24px rgba(0,0,0,0.25)" }}
      onClick={onSelect}
      whileHover={{ y: -3, boxShadow: `0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${theme.accent}40` } as never}
      whileTap={{ scale: 0.985 } as never}>

      {/* ── Cover thumbnail ── */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: 168, background: theme.bg }}>
        {/* Ambient glow blob */}
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${theme.glow}35 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -30, left: -20, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, ${theme.accent}18 0%, transparent 70%)`, pointerEvents: "none" }} />

        {/* Large initial / cover art */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.07 }}>
          <span style={{ fontSize: 120, fontWeight: 900, color: theme.accent, lineHeight: 1, fontFamily: "system-ui", letterSpacing: "-4px", userSelect: "none" }}>
            {mod.title.charAt(0).toUpperCase()}
          </span>
        </div>

        {/* Center icon stack */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${theme.accent}30, ${theme.glow}50)`, border: `1.5px solid ${theme.accent}50`, backdropFilter: "blur(8px)" }}>
            <GraduationCap className="w-7 h-7" style={{ color: theme.accent }} />
          </div>
          {/* Tag chip */}
          <span className="text-xs font-black tracking-widest px-2.5 py-1 rounded-full"
            style={{ backgroundColor: `${theme.accent}20`, border: `1px solid ${theme.accent}35`, color: theme.accent }}>
            {mod.tag}
          </span>
        </div>

        {/* Lesson type micro-pills (bottom-left) */}
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {typeBreakdown.video > 0 && (
            <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "rgba(14,165,233,0.2)", border: "1px solid rgba(14,165,233,0.3)", color: "#38BDF8" }}>
              <Play className="w-2.5 h-2.5" /> {typeBreakdown.video}
            </span>
          )}
          {typeBreakdown.pdf > 0 && (
            <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "rgba(245,158,11,0.2)", border: "1px solid rgba(245,158,11,0.3)", color: "#FCD34D" }}>
              <FileText className="w-2.5 h-2.5" /> {typeBreakdown.pdf}
            </span>
          )}
          {typeBreakdown.guide > 0 && (
            <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.3)", color: "#C4B5FD" }}>
              <BookOpen className="w-2.5 h-2.5" /> {typeBreakdown.guide}
            </span>
          )}
        </div>

        {/* Status badge (top-right) */}
        <div className="absolute top-3 right-3">
          {status === "completed" && (
            <span className="flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "rgba(16,185,129,0.25)", color: "#34D399", border: "1px solid rgba(16,185,129,0.4)", backdropFilter: "blur(6px)" }}>
              <CheckCircle className="w-3 h-3" /> Completed
            </span>
          )}
          {status === "inprogress" && (
            <span className="flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "rgba(99,102,241,0.25)", color: "#A5B4FC", border: "1px solid rgba(99,102,241,0.4)", backdropFilter: "blur(6px)" }}>
              <Clock className="w-3 h-3" /> In Progress
            </span>
          )}
          {status === "notstarted" && (
            <span className="text-xs font-black px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(6px)" }}>
              New
            </span>
          )}
        </div>

        {/* Admin delete (top-left) */}
        {isAdmin && (
          <button onClick={e => { e.stopPropagation(); onDelete(); }}
            className="absolute top-3 left-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20"
            title="Delete module">
            <Trash2 className="w-3.5 h-3.5" style={{ color: "rgba(239,68,68,0.8)" }} />
          </button>
        )}

        {/* Bottom gradient fade */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 40, background: "linear-gradient(to top, rgba(21,40,67,0.6), transparent)", pointerEvents: "none" }} />
      </div>

      {/* ── Card body ── */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-black text-sm text-white leading-snug mb-2.5 line-clamp-2 flex-1">{mod.title}</h3>

        {/* Meta row: lessons + stars */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
            {total} lesson{total !== 1 ? "s" : ""}
          </span>
          <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 10 }}>•</span>
          <span className="flex items-center gap-0.5 text-xs" style={{ color: "#F59E0B" }}>
            {[1,2,3,4,5].map(s => (
              <Star key={s} className="w-2.5 h-2.5 fill-current" />
            ))}
          </span>
          <span className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.35)" }}>5.0</span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full overflow-hidden mb-1.5" style={{ backgroundColor: "rgba(255,255,255,0.07)" }}>
          <motion.div className="h-full rounded-full" initial={{ width: 0 }}
            animate={{ width: `${pct}%` }} transition={{ delay: idx * 0.07 + 0.3, duration: 0.6, ease: "easeOut" }}
            style={{ background: status === "completed" ? "linear-gradient(90deg,#10B981,#34D399)" : "linear-gradient(90deg,#6366F1,#A78BFA)" }} />
        </div>

        <div className="flex items-center justify-between mb-3.5">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{done}/{total} complete · {pct}%</span>
        </div>

        {/* CTA button */}
        <button className="w-full py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 text-white transition-all hover:opacity-90 active:scale-95"
          style={{ background: ctaBg }}>
          {status === "notstarted" && <Play className="w-3.5 h-3.5" />}
          {status === "completed" && <RotateCcw className="w-3.5 h-3.5" />}
          {status === "inprogress" && <ChevronRight className="w-3.5 h-3.5" />}
          {ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}

/* ── Module Detail View (lesson player, inspired by Learn_6 + Learn_7) ────── */
function ModuleDetailView({
  mod, completedIds, onToggleLesson, isAdmin, onDeleteLesson, onBack,
}: {
  mod: Module; completedIds: Set<number>; isAdmin: boolean;
  onToggleLesson: (id: number, done: boolean) => void;
  onDeleteLesson: (moduleId: string, lessonId: string) => void;
  onBack: () => void;
}) {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(
    mod.lessons[0] ?? null
  );
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [blobLoading, setBlobLoading] = useState(false);
  const { done, total, pct } = modProgress(mod, completedIds);

  // In-memory blob URL cache — avoids re-downloading when switching between lessons
  const blobCache = useRef<Map<string, string>>(new Map());

  // Revoke all cached blob URLs on unmount to release memory
  useEffect(() => {
    const cache = blobCache.current;
    return () => { cache.forEach(url => URL.revokeObjectURL(url)); cache.clear(); };
  }, []);

  useEffect(() => {
    const lessonKey = activeLesson?.id;
    if (!activeLesson?.contentUrl || !isObjectPath(activeLesson.contentUrl)) {
      setBlobUrl(null); return;
    }
    // Serve from cache instantly if already downloaded this session
    if (lessonKey && blobCache.current.has(lessonKey)) {
      setBlobUrl(blobCache.current.get(lessonKey)!); return;
    }
    setBlobLoading(true);
    fetch(`/api/storage${activeLesson.contentUrl}`, { headers: authHeaders(false) as HeadersInit })
      .then(r => r.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        if (lessonKey) blobCache.current.set(lessonKey, url);
        setBlobUrl(url);
      })
      .catch(() => {})
      .finally(() => setBlobLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id]);

  const ytId  = activeLesson?.contentUrl ? getYouTubeId(activeLesson.contentUrl) : null;
  const vimId = activeLesson?.contentUrl ? getVimeoId(activeLesson.contentUrl) : null;
  const isExternalUrl = activeLesson?.contentUrl &&
    !isObjectPath(activeLesson.contentUrl) && !ytId && !vimId;

  const isDone = (l: Lesson) => l.dbId != null && completedIds.has(l.dbId);

  return (
    <div className="flex flex-col h-full" style={{ minHeight: "calc(100vh - 48px)" }}>

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#0E1F33" }}>
        <button onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold hover:opacity-70 transition-opacity shrink-0"
          style={{ color: "rgba(255,255,255,0.5)" }}>
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="w-px h-5 shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.12)" }} />
        <div className="flex-1 min-w-0">
          <p className="font-black text-white text-sm truncate">{mod.title}</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            {done} of {total} lessons completed
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <div className="w-32 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#6366F1,#8B5CF6)" }} />
          </div>
          <span className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.4)" }}>{pct}%</span>
        </div>
      </div>

      {/* Body: syllabus sidebar + content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Syllabus sidebar */}
        <div className="w-72 shrink-0 overflow-y-auto border-r" style={{ backgroundColor: "#0A1A2E", borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <p className="text-xs font-black tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>
              SYLLABUS — {total} LESSON{total !== 1 ? "S" : ""}
            </p>
          </div>
          {mod.lessons.length === 0 && (
            <p className="px-4 py-6 text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>No lessons added yet.</p>
          )}
          {mod.lessons.map((lesson, i) => {
            const isActive = activeLesson?.id === lesson.id;
            const done_ = isDone(lesson);
            const Icon = TYPE_ICON[lesson.type];
            return (
              <div key={lesson.id}
                onClick={() => setActiveLesson(lesson)}
                className="flex items-start gap-3 px-4 py-3.5 cursor-pointer border-b transition-colors"
                style={{
                  borderColor: "rgba(255,255,255,0.04)",
                  backgroundColor: isActive ? "rgba(99,102,241,0.12)" : "transparent",
                  borderLeft: isActive ? "3px solid #6366F1" : "3px solid transparent",
                }}>
                <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                  {done_
                    ? <CheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
                    : <Circle className="w-4 h-4" style={{ color: isActive ? "#6366F1" : "rgba(255,255,255,0.2)" }} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold leading-snug" style={{
                    color: done_ ? "rgba(255,255,255,0.35)" : isActive ? "#fff" : "rgba(255,255,255,0.75)",
                    textDecoration: done_ ? "line-through" : "none",
                  }}>{i + 1}. {lesson.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Icon className="w-3 h-3" style={{ color: TYPE_COLOR[lesson.type] }} />
                    <span className="text-xs capitalize" style={{ color: TYPE_COLOR[lesson.type] }}>{lesson.type}</span>
                    {lesson.duration && (
                      <><span style={{ color: "rgba(255,255,255,0.2)", fontSize: 10 }}>·</span>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{lesson.duration}</span></>
                    )}
                  </div>
                </div>
                {isAdmin && lesson.fromDb && (
                  <button onClick={e => { e.stopPropagation(); onDeleteLesson(mod.id, lesson.id); }}
                    className="p-1 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100 shrink-0" title="Delete">
                    <Trash2 className="w-3 h-3" style={{ color: "rgba(239,68,68,0.5)" }} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: "#091729" }}>
          {!activeLesson ? (
            <div className="flex-1 flex items-center justify-center text-center px-8">
              <div>
                <GraduationCap className="w-12 h-12 mx-auto mb-3" style={{ color: "rgba(255,255,255,0.15)" }} />
                <p className="text-white font-bold mb-1">Select a lesson to begin</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>Choose from the syllabus on the left</p>
              </div>
            </div>
          ) : (
            <>
              {/* Player — fills entire content area; action button floats over it */}
              <div className="flex-1 relative overflow-hidden" style={{ height: "100%" }}>
                {/* YouTube — already uses HLS adaptive streaming via embed */}
                {ytId && (
                  <iframe
                    loading="lazy"
                    src={`https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen />
                )}
                {/* Vimeo — already uses HLS adaptive streaming via embed */}
                {vimId && !ytId && (
                  <iframe
                    loading="lazy"
                    src={`https://player.vimeo.com/video/${vimId}?color=6366F1`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen />
                )}
                {/* Object-path PDF/file — served from CDN-cached storage, blob URL cached in memory after first load */}
                {!ytId && !vimId && isObjectPath(activeLesson.contentUrl ?? "") && (
                  blobLoading ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#6366F1" }} />
                    </div>
                  ) : blobUrl ? (
                    <iframe loading="lazy" src={blobUrl} className="absolute inset-0 w-full h-full border-0" title={activeLesson.title} />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Could not load file</p>
                    </div>
                  )
                )}
                {/* External URL */}
                {isExternalUrl && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${TYPE_COLOR[activeLesson.type]}15`, border: `1px solid ${TYPE_COLOR[activeLesson.type]}30` }}>
                      {(() => { const Icon = TYPE_ICON[activeLesson.type]; return <Icon className="w-8 h-8" style={{ color: TYPE_COLOR[activeLesson.type] }} />; })()}
                    </div>
                    <div>
                      <p className="font-black text-white text-lg mb-2">{activeLesson.title}</p>
                      <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
                        This {activeLesson.type} opens in an external link.
                      </p>
                      <a href={activeLesson.contentUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
                        <Play className="w-4 h-4" />
                        {activeLesson.type === "video" ? "Watch Now" : "Open Material"}
                      </a>
                    </div>
                  </div>
                )}
                {/* No content */}
                {!activeLesson.contentUrl && (
                  <div className="absolute inset-0 flex items-center justify-center px-8 text-center">
                    <div>
                      <p className="font-bold text-white mb-1">{activeLesson.title}</p>
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>No content attached to this lesson yet.</p>
                    </div>
                  </div>
                )}

                {/* Floating action overlay — sits over the content, bottom-right */}
                {activeLesson.dbId != null && (
                  <div className="absolute bottom-5 right-5 flex items-center gap-2 z-20">
                    <AnimatePresence mode="wait">
                      {isDone(activeLesson) ? (
                        <motion.div key="done"
                          initial={{ opacity: 0, y: 10, scale: 0.92 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.92 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center gap-2">
                          {/* Retake button */}
                          <button
                            onClick={() => onToggleLesson(activeLesson.dbId!, false)}
                            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all hover:opacity-90 active:scale-95"
                            style={{
                              backgroundColor: "rgba(10,18,40,0.82)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                              color: "rgba(255,255,255,0.65)",
                              border: "1px solid rgba(255,255,255,0.14)",
                              boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                            }}>
                            <RotateCcw className="w-3.5 h-3.5" /> Retake
                          </button>
                          {/* Completed badge */}
                          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-black"
                            style={{
                              backgroundColor: "rgba(16,185,129,0.88)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                              color: "#fff",
                              boxShadow: "0 4px 20px rgba(16,185,129,0.4)",
                            }}>
                            <CheckCircle className="w-4 h-4" /> Completed
                          </div>
                        </motion.div>
                      ) : (
                        <motion.button key="todo"
                          initial={{ opacity: 0, y: 10, scale: 0.92 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.92 }}
                          transition={{ duration: 0.18 }}
                          onClick={() => onToggleLesson(activeLesson.dbId!, true)}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black text-white hover:opacity-90 active:scale-95 transition-all"
                          style={{
                            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                            boxShadow: "0 4px 20px rgba(99,102,241,0.45)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                          }}>
                          <Circle className="w-4 h-4" /> Mark as Done
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Module list-view accordion (kept for "list" view toggle) ─────────────── */
function ModuleItem({
  mod, isAdmin, completedIds, onToggleLesson, onDeleteLesson, onDeleteModule, onOpenDetail,
}: {
  mod: Module; isAdmin: boolean; completedIds: Set<number>;
  onToggleLesson: (id: number, done: boolean) => void;
  onDeleteLesson: (moduleId: string, lessonId: string) => void;
  onDeleteModule: (moduleId: string) => void;
  onOpenDetail: () => void;
}) {
  const [open, setOpen] = useState(false);
  const { done, total, pct, status } = modProgress(mod, completedIds);
  const isDone = (l: Lesson) => l.dbId != null && completedIds.has(l.dbId);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
      <div className="flex items-center">
        <button onClick={() => setOpen(o => !o)}
          className="flex-1 flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors min-w-0">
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
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: status === "completed" ? "#10B981" : "#6366F1" }} />
              </div>
              <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.4)" }}>{done}/{total} · {pct}%</span>
            </div>
          </div>
          <button onClick={e => { e.stopPropagation(); onOpenDetail(); }}
            className="text-xs font-bold px-3 py-1.5 rounded-xl shrink-0 hover:opacity-80"
            style={{ backgroundColor: "rgba(99,102,241,0.15)", color: "#818CF8" }}>
            Open
          </button>
        </button>
        {isAdmin && (
          <button onClick={() => onDeleteModule(mod.id)} className="p-3 hover:bg-red-500/10 transition-colors mr-1">
            <Trash2 className="w-4 h-4" style={{ color: "rgba(239,68,68,0.5)" }} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {mod.lessons.map((lesson, idx) => {
                const Icon = TYPE_ICON[lesson.type]; const tc = TYPE_COLOR[lesson.type];
                const done_ = isDone(lesson);
                return (
                  <div key={lesson.id} className="flex items-center gap-3 px-4 py-3 border-b last:border-0 hover:bg-white/5 transition-colors"
                    style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                    <button onClick={() => lesson.dbId != null && onToggleLesson(lesson.dbId, !done_)} className="shrink-0">
                      {done_ ? <CheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
                              : <Circle className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />}
                    </button>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${tc}15`, border: `1px solid ${tc}25` }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: tc }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{
                        color: done_ ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.85)",
                        textDecoration: done_ ? "line-through" : "none",
                      }}>{idx + 1}. {lesson.title}</p>
                      <p className="text-xs mt-0.5 flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                        <Clock className="w-3 h-3" /> {lesson.duration}
                        <span className="capitalize font-medium" style={{ color: tc }}>{lesson.type}</span>
                      </p>
                    </div>
                    {isAdmin && lesson.fromDb && (
                      <button onClick={() => onDeleteLesson(mod.id, lesson.id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" style={{ color: "rgba(239,68,68,0.45)" }} />
                      </button>
                    )}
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

/* ── Add Material Modal (unchanged logic, polish only) ─────────────────────── */
interface AddMaterialModalProps { dbModules: Module[]; onClose: () => void; onSaved: () => void; }

function AddMaterialModal({ dbModules, onClose, onSaved }: AddMaterialModalProps) {
  const [mode, setMode] = useState<"existing" | "new">(dbModules.length > 0 ? "existing" : "new");
  const [selectedModuleId, setSelectedModuleId] = useState(dbModules[0]?.dbId?.toString() ?? "");
  const [newModuleTitle, setNewModuleTitle] = useState("");
  const [newModuleTag, setNewModuleTag] = useState<"HA" | "AV">("HA");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonType, setLessonType] = useState<LessonType>("video");
  const [lessonDuration, setLessonDuration] = useState("");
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

  useEffect(() => { if (lessonType === "video") setContentMode("url"); }, [lessonType]);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true); setUploadProgress(10); setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      setUploadProgress(40);
      const tok = localStorage.getItem(TOKEN_KEY) ?? "";
      const res = await fetch("/api/storage/uploads", {
        method: "POST",
        headers: { Authorization: `Bearer ${tok}` },
        body: formData,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Upload failed" }));
        throw new Error(body.error ?? "Upload failed — please try again.");
      }
      const { objectPath } = await res.json();
      setUploadProgress(100); setUploadedPath(objectPath); setUploadedFileName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed — check connection and try again.");
    }
    finally { setUploading(false); if (fileRef.current) fileRef.current.value = ""; }
  }

  const handleSave = async () => {
    if (!lessonTitle.trim()) { setError("Lesson title required."); return; }
    if (mode === "new" && !newModuleTitle.trim()) { setError("Module title required."); return; }
    if (contentMode === "file" && uploading) { setError("Wait for upload to finish."); return; }
    const finalUrl = contentMode === "file" ? (uploadedPath ?? "") : lessonUrl.trim();
    setSaving(true); setError("");
    try {
      let moduleId: number;
      if (mode === "new") {
        const res = await fetch("/api/training/modules", {
          method: "POST", headers: authHeaders() as HeadersInit,
          body: JSON.stringify({ title: newModuleTitle.trim(), tag: newModuleTag, tagColor: tagColor[newModuleTag] }),
        });
        if (!res.ok) {
          const b = await res.json().catch(() => ({}));
          throw new Error(b.error ?? "Failed to create module.");
        }
        moduleId = (await res.json()).id;
      } else { moduleId = Number(selectedModuleId); }
      const dur = lessonType === "pdf" ? "PDF" : lessonDuration.trim() || "—";
      const res = await fetch("/api/training/lessons", {
        method: "POST", headers: authHeaders() as HeadersInit,
        body: JSON.stringify({ moduleId, title: lessonTitle.trim(), type: lessonType, duration: dur, contentUrl: finalUrl }),
      });
      if (!res.ok) {
        const b = await res.json().catch(() => ({}));
        throw new Error(b.error ?? "Failed to save lesson.");
      }
      onSaved(); onClose();
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to save."); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.75)" }}>
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
        className="w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#0E1F33", border: "1px solid rgba(99,102,241,0.3)" }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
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
          {/* Module */}
          <div>
            <label className="text-xs font-bold mb-2 block" style={{ color: "rgba(255,255,255,0.5)" }}>MODULE</label>
            <div className="flex gap-2 mb-3">
              {dbModules.length > 0 && (
                <button onClick={() => setMode("existing")} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{ backgroundColor: mode === "existing" ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)", border: mode === "existing" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)", color: mode === "existing" ? "#818CF8" : "rgba(255,255,255,0.45)" }}>
                  Existing Module
                </button>
              )}
              <button onClick={() => setMode("new")} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                style={{ backgroundColor: mode === "new" ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)", border: mode === "new" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)", color: mode === "new" ? "#818CF8" : "rgba(255,255,255,0.45)" }}>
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
                    <button key={t} onClick={() => setNewModuleTag(t)} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                      style={{ backgroundColor: newModuleTag === t ? `${tagColor[t]}18` : "rgba(255,255,255,0.04)", border: newModuleTag === t ? `1px solid ${tagColor[t]}50` : "1px solid rgba(255,255,255,0.08)", color: newModuleTag === t ? tagColor[t] : "rgba(255,255,255,0.45)" }}>{t}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

          {/* Lesson */}
          <div className="space-y-3">
            <label className="text-xs font-bold block" style={{ color: "rgba(255,255,255,0.5)" }}>LESSON DETAILS</label>
            <input value={lessonTitle} onChange={e => setLessonTitle(e.target.value)}
              placeholder="Lesson title (e.g. What is ULED?)"
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />
            <div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Type</p>
              <div className="flex gap-2">
                {(["video", "pdf", "guide"] as LessonType[]).map(t => {
                  const c = TYPE_COLOR[t]; const Icon = TYPE_ICON[t];
                  return (
                    <button key={t} onClick={() => setLessonType(t)} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                      style={{ backgroundColor: lessonType === t ? `${c}18` : "rgba(255,255,255,0.04)", border: lessonType === t ? `1px solid ${c}50` : "1px solid rgba(255,255,255,0.08)", color: lessonType === t ? c : "rgba(255,255,255,0.4)" }}>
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
            <div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Content</p>
              <div className="flex gap-2 mb-3">
                <button onClick={() => setContentMode("url")} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: contentMode === "url" ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.04)", border: contentMode === "url" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)", color: contentMode === "url" ? "#818CF8" : "rgba(255,255,255,0.4)" }}>
                  <LinkIcon className="w-3 h-3" /> Link / URL
                </button>
                {lessonType !== "video" && (
                  <button onClick={() => setContentMode("file")} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    style={{ backgroundColor: contentMode === "file" ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.04)", border: contentMode === "file" ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.08)", color: contentMode === "file" ? "#818CF8" : "rgba(255,255,255,0.4)" }}>
                    <Upload className="w-3 h-3" /> Upload File
                  </button>
                )}
              </div>
              {contentMode === "url" && (
                <div className="space-y-2">
                  <input value={lessonUrl} onChange={e => setLessonUrl(e.target.value)}
                    placeholder={lessonType === "video" ? "YouTube / Vimeo URL" : "File URL (optional)"}
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }} />
                  {lessonType === "video" && (
                    <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl"
                      style={{ backgroundColor: "rgba(0,212,184,0.07)", border: "1px solid rgba(0,212,184,0.18)" }}>
                      <Play className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: "#00D4B8" }} />
                      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                        <span className="font-bold" style={{ color: "#00D4B8" }}>Recommended:</span> Use a YouTube or Vimeo link.
                        These platforms stream video using adaptive HLS — auto-adjusting quality for any connection speed globally. Avoid uploading raw MP4 files directly.
                      </p>
                    </div>
                  )}
                </div>
              )}
              {contentMode === "file" && (
                <div>
                  <input ref={fileRef} type="file" accept={TYPE_ACCEPT[lessonType]} className="hidden" onChange={handleFileSelect} />
                  {uploadedPath ? (
                    <div className="flex items-center gap-3 px-3 py-3 rounded-xl"
                      style={{ backgroundColor: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                      <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#10B981" }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold" style={{ color: "#10B981" }}>File uploaded</p>
                        <p className="text-xs truncate mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{uploadedFileName}</p>
                      </div>
                      <button onClick={() => { setUploadedPath(null); setUploadedFileName(null); }}
                        className="p-1 hover:bg-white/10 rounded-lg"><X className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} /></button>
                    </div>
                  ) : uploading ? (
                    <div className="px-3 py-3 rounded-xl" style={{ backgroundColor: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#818CF8" }} />
                        <p className="text-xs font-bold" style={{ color: "#818CF8" }}>Uploading… {uploadProgress}%</p>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                        <div className="h-full rounded-full" style={{ width: `${uploadProgress}%`, backgroundColor: "#6366F1" }} />
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full py-5 rounded-xl border-2 border-dashed flex flex-col items-center gap-2 transition-all hover:bg-white/5"
                      style={{ borderColor: "rgba(99,102,241,0.3)" }}>
                      <FilePlus2 className="w-6 h-6" style={{ color: "#818CF8" }} />
                      <p className="text-xs font-bold" style={{ color: "#818CF8" }}>
                        {lessonType === "pdf" ? "Upload PDF file" : "Upload document"}
                      </p>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
          {error && (
            <p className="text-xs px-3 py-2.5 rounded-xl"
              style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#F87171" }}>{error}</p>
          )}
        </div>

        <div className="flex gap-3 px-5 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>Cancel</button>
          <button onClick={handleSave} disabled={saving || uploading}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
            {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : "Save Material"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Skeleton shimmer card (shown while modules load) ─────────────────────── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden animate-pulse" style={{ backgroundColor: "#152843", border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="h-36" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.06))" }} />
      <div className="p-4 space-y-3">
        <div className="h-3.5 rounded-lg w-3/4" style={{ backgroundColor: "rgba(255,255,255,0.07)" }} />
        <div className="h-3 rounded-lg w-1/2" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
        <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
        <div className="flex justify-between items-center pt-1">
          <div className="h-3 rounded-lg w-1/4" style={{ backgroundColor: "rgba(255,255,255,0.04)" }} />
          <div className="h-8 rounded-xl w-1/3" style={{ backgroundColor: "rgba(99,102,241,0.08)" }} />
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ─────────────────────────────────────────────────────────────── */
export default function TrainingIQPage({ onBack, onAdmin, onCompare, onSpecIQ, onSearch }: TrainingIQPageProps) {
  const { user, logout } = useAuth();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [dbModules, setDbModules] = useState<Module[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  const fetchProgress = useCallback(async () => {
    try {
      const res = await fetch("/api/training/progress", { headers: authHeaders(false) as HeadersInit });
      if (!res.ok) return;
      const ids: number[] = await res.json();
      setCompletedIds(new Set(ids));
    } catch { /* ignore */ }
  }, []);

  const fetchModules = useCallback(async (background = false) => {
    // Stale-while-revalidate: serve cached data instantly, then revalidate
    if (!background) {
      try {
        const raw = sessionStorage.getItem(MODULES_CACHE_KEY);
        if (raw) {
          const { data, ts } = JSON.parse(raw) as { data: Parameters<typeof mapModules>[0]; ts: number };
          if (Date.now() - ts < MODULES_CACHE_TTL) {
            setDbModules(mapModules(data));
            setLoadingDb(false);
            // Still revalidate in background so data stays fresh
            fetchModules(true);
            return;
          }
        }
      } catch { /* corrupted cache — fall through to network */ }
    }
    try {
      const res = await fetch("/api/training/modules");
      if (!res.ok) { if (!background) setLoadingDb(false); return; }
      const data = await res.json();
      try { sessionStorage.setItem(MODULES_CACHE_KEY, JSON.stringify({ data, ts: Date.now() })); } catch { /* storage full */ }
      setDbModules(mapModules(data));
    } catch { /* ignore */ }
    finally { if (!background) setLoadingDb(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { fetchModules(); fetchProgress(); }, [fetchModules, fetchProgress]);

  // Sync selectedModule with freshly-fetched dbModules so the detail view
  // immediately reflects lesson deletions without requiring Back + re-open.
  useEffect(() => {
    if (!selectedModule) return;
    const updated = dbModules.find(m => m.id === selectedModule.id);
    if (updated) setSelectedModule(updated);
    else setSelectedModule(null); // module itself was deleted
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dbModules]);

  const handleToggleLesson = useCallback((lessonDbId: number, markDone: boolean) => {
    setCompletedIds(prev => { const n = new Set(prev); markDone ? n.add(lessonDbId) : n.delete(lessonDbId); return n; });
    apiToggleLesson(lessonDbId, markDone);
  }, []);

  const allModules = dbModules;
  const totalLessons = allModules.flatMap(m => m.lessons);
  const doneLessons  = totalLessons.filter(l => l.dbId != null && completedIds.has(l.dbId));
  const overallPct   = totalLessons.length === 0 ? 0 : Math.round((doneLessons.length / totalLessons.length) * 100);
  const totalPoints  = doneLessons.length * 10;

  const STATUS_TABS: { id: StatusFilter; label: string }[] = [
    { id: "all", label: "All Modules" },
    { id: "inprogress", label: "In Progress" },
    { id: "completed", label: "Completed" },
  ];

  const visibleModules = allModules.filter(m => {
    if (statusFilter === "all") return true;
    const { status } = modProgress(m, completedIds);
    return statusFilter === "inprogress" ? status === "inprogress" : status === "completed";
  });

  const invalidateModuleCache = () => { try { sessionStorage.removeItem(MODULES_CACHE_KEY); } catch { /* ignore */ } };

  const handleDeleteLesson = async (_mid: string, lessonId: string) => {
    const numId = Number(lessonId.replace("db-lesson-", ""));
    if (!confirm("Delete this lesson?")) return;
    // Optimistically remove the lesson from the detail view immediately
    setSelectedModule(prev => prev ? { ...prev, lessons: prev.lessons.filter(l => l.id !== lessonId) } : null);
    await fetch(`/api/training/lessons/${numId}`, { method: "DELETE", headers: authHeaders() as HeadersInit });
    invalidateModuleCache(); fetchModules();
  };
  const handleDeleteModule = async (moduleId: string) => {
    const numId = Number(moduleId.replace("db-", ""));
    if (!confirm("Delete this entire module and all lessons?")) return;
    await fetch(`/api/training/modules/${numId}`, { method: "DELETE", headers: authHeaders() as HeadersInit });
    invalidateModuleCache(); setSelectedModule(null); fetchModules();
  };

  /* ── Lesson player view ── */
  if (selectedModule) {
    return (
      <SidebarLayout active="trainingIQ" onHome={onBack} onSpecIQ={onSpecIQ ?? (() => {})}
        onCompareIQ={onCompare ?? (() => {})} onPitchIQ={onBack} onTrainingIQ={() => {}} onHowItWorks={onBack}
        onAdmin={onAdmin} onLogout={() => { logout(); onBack(); }} onSearch={onSearch}>
        <ModuleDetailView
          mod={selectedModule} completedIds={completedIds} isAdmin={isAdmin}
          onToggleLesson={handleToggleLesson}
          onDeleteLesson={handleDeleteLesson}
          onBack={() => setSelectedModule(null)} />
      </SidebarLayout>
    );
  }

  /* ── Module list/grid ── */
  return (
    <SidebarLayout active="trainingIQ" onHome={onBack} onSpecIQ={onSpecIQ ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})} onPitchIQ={onBack} onTrainingIQ={() => {}} onHowItWorks={onBack}
      onAdmin={onAdmin} onLogout={() => { logout(); onBack(); }} onSearch={onSearch}>
      <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-5" style={{ backgroundColor: "#0E1F33", minHeight: "100%" }}>

        {/* Hero header */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-5 sm:p-7"
          style={{ background: "linear-gradient(130deg,#0F1A2E 0%,#0A1525 50%,#0A0A25 100%)", border: CARD_BDR }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle,rgba(99,102,241,0.18),transparent 70%)", pointerEvents: "none" }} />
          <div className="flex items-start gap-4 flex-wrap">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold mb-1 tracking-wider" style={{ color: "rgba(99,102,241,0.85)" }}>TRAINING MATERIALS</p>
              <h1 className="font-black text-2xl mb-2 text-white">Training IQ</h1>
              {totalLessons.length > 0 ? (
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                      <div className="h-full rounded-full" style={{ width: `${overallPct}%`, background: "linear-gradient(90deg,#6366F1,#8B5CF6)" }} />
                    </div>
                    <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.5)" }}>
                      {doneLessons.length}/{totalLessons.length} · {overallPct}%
                    </span>
                  </div>
                  {/* Points display (inspired by Learn_9 gamification) */}
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl shrink-0"
                    style={{ backgroundColor: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.2)" }}>
                    <Trophy className="w-3.5 h-3.5" style={{ color: "#F59E0B" }} />
                    <span className="text-xs font-black" style={{ color: "#F59E0B" }}>{totalPoints} pts</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {isAdmin ? "Upload your first training module to get started." : "No training materials yet — check back soon."}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {/* View toggle */}
              {allModules.length > 0 && (
                <div className="flex p-1 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.06)", border: CARD_BDR }}>
                  <button onClick={() => setViewMode("grid")} title="Grid view"
                    className="p-2 rounded-lg transition-all"
                    style={{ backgroundColor: viewMode === "grid" ? "rgba(99,102,241,0.2)" : "transparent", color: viewMode === "grid" ? "#818CF8" : "rgba(255,255,255,0.4)" }}>
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button onClick={() => setViewMode("list")} title="List view"
                    className="p-2 rounded-lg transition-all"
                    style={{ backgroundColor: viewMode === "list" ? "rgba(99,102,241,0.2)" : "transparent", color: viewMode === "list" ? "#818CF8" : "rgba(255,255,255,0.4)" }}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
              )}
              {isAdmin && (
                <button onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white hover:opacity-90 active:scale-95 transition-all"
                  style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
                  <Plus className="w-4 h-4" /> Add Material
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Filter tabs */}
        {allModules.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {STATUS_TABS.map(tab => {
              const isActive = statusFilter === tab.id;
              const count = tab.id === "all" ? allModules.length
                : allModules.filter(m => modProgress(m, completedIds).status === (tab.id === "inprogress" ? "inprogress" : "completed")).length;
              return (
                <button key={tab.id} onClick={() => setStatusFilter(tab.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                  style={{ backgroundColor: isActive ? "rgba(99,102,241,0.15)" : CARD_BG, border: isActive ? "1px solid rgba(99,102,241,0.4)" : CARD_BDR, color: isActive ? "#818CF8" : "rgba(255,255,255,0.5)" }}>
                  {tab.label}
                  <span className="text-xs font-black px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: isActive ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.06)", color: isActive ? "#818CF8" : "rgba(255,255,255,0.35)" }}>{count}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Module list/grid */}
        {loadingDb ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : allModules.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="rounded-2xl flex flex-col items-center justify-center py-16 text-center px-6"
            style={{ backgroundColor: CARD_BG, border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.2))", border: "1px solid rgba(99,102,241,0.2)" }}>
              <GraduationCap className="w-7 h-7" style={{ color: "#818CF8" }} />
            </div>
            <p className="font-black text-white mb-2">No training materials yet</p>
            <p className="text-sm max-w-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
              {isAdmin ? "Upload your first module — add PDFs, videos, or guides for your promoters." : "Your trainer hasn't uploaded any materials yet. Check back soon."}
            </p>
            {isAdmin && (
              <button onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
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
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleModules.map((mod, i) => (
              <ModuleCard key={mod.id} mod={mod} completedIds={completedIds} idx={i} isAdmin={isAdmin}
                onSelect={() => setSelectedModule(mod)}
                onDelete={() => handleDeleteModule(mod.id)} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {visibleModules.map(mod => (
              <ModuleItem key={mod.id} mod={mod} isAdmin={isAdmin} completedIds={completedIds}
                onToggleLesson={handleToggleLesson}
                onDeleteLesson={handleDeleteLesson}
                onDeleteModule={handleDeleteModule}
                onOpenDetail={() => setSelectedModule(mod)} />
            ))}
          </div>
        )}

        {!isAdmin && allModules.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
            <Lock className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>New materials are uploaded by your trainer — check back regularly</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <AddMaterialModal dbModules={dbModules} onClose={() => setShowModal(false)} onSaved={() => { invalidateModuleCache(); fetchModules(); }} />
        )}
      </AnimatePresence>
    </SidebarLayout>
  );
}
