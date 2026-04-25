import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, FileText, Video, BookOpen, ChevronRight, ChevronDown, ChevronUp, Plus, Lock, Play, CheckCircle, Circle, Clock, ArrowLeft } from "lucide-react";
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

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const ACCENT   = "#6366F1";

/* ── Static training content ───────────────────────────────────────────── */
interface Lesson {
  id: string;
  title: string;
  type: "video" | "pdf" | "guide";
  duration: string;
  done: boolean;
}
interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  tag: string;
  tagColor: string;
}

const MODULES: Module[] = [
  {
    id: "m1",
    title: "Module 1: ULED & MiniLED Technology",
    tag: "AV",
    tagColor: "#0EA5E9",
    lessons: [
      { id: "l1", title: "What is ULED? — Key differentiators vs QLED & OLED", type: "video", duration: "8 min", done: true },
      { id: "l2", title: "MiniLED Backlight Explained",                         type: "video", duration: "6 min", done: true },
      { id: "l3", title: "Dolby Vision IQ & Filmmaker Mode",                    type: "guide", duration: "4 min", done: false },
      { id: "l4", title: "ULED Product Range — Spec Sheet (PDF)",               type: "pdf",   duration: "PDF",   done: false },
    ],
  },
  {
    id: "m2",
    title: "Module 2: Laser TV & Ultra-Short Throw",
    tag: "AV",
    tagColor: "#0EA5E9",
    lessons: [
      { id: "l5", title: "How Laser Projection Works",               type: "video", duration: "10 min", done: true },
      { id: "l6", title: "L9Q vs L5 — Choosing the Right Model",     type: "guide", duration: "5 min",  done: false },
      { id: "l7", title: "Installation & Screen Size Guide (PDF)",   type: "pdf",   duration: "PDF",    done: false },
    ],
  },
  {
    id: "m3",
    title: "Module 3: PureView Refrigerators",
    tag: "HA",
    tagColor: "#00D4B8",
    lessons: [
      { id: "l8",  title: "Multi Air Flow & Metal Cooling Technology",  type: "video", duration: "7 min", done: false },
      { id: "l9",  title: "PureView PX3-Pro Full Product Walkthrough",  type: "video", duration: "12 min", done: false },
      { id: "l10", title: "Objection Handler — \"Why not Samsung?\"",    type: "guide", duration: "3 min", done: false },
      { id: "l11", title: "Refrigerator Range Spec Sheet (PDF)",         type: "pdf",   duration: "PDF",  done: false },
    ],
  },
  {
    id: "m4",
    title: "Module 4: Washing Machine Sales Skills",
    tag: "HA",
    tagColor: "#00D4B8",
    lessons: [
      { id: "l12", title: "ConnectLife App Demo & WiFi Features",         type: "video", duration: "9 min", done: false },
      { id: "l13", title: "Inverter Motor — 10 Year Warranty Selling Tip", type: "guide", duration: "4 min", done: false },
      { id: "l14", title: "Washing Machine Full Range PDF",                type: "pdf",   duration: "PDF",  done: false },
    ],
  },
];

function lessonStatus(m: Module): "completed" | "inprogress" | "notstarted" {
  const done = m.lessons.filter(l => l.done).length;
  if (done === m.lessons.length) return "completed";
  if (done > 0) return "inprogress";
  return "notstarted";
}

function moduleProgress(m: Module) {
  return Math.round((m.lessons.filter(l => l.done).length / m.lessons.length) * 100);
}

const TYPE_ICON: Record<Lesson["type"], React.ElementType> = {
  video: Play,
  pdf:   FileText,
  guide: BookOpen,
};
const TYPE_COLOR: Record<Lesson["type"], string> = {
  video: "#0EA5E9",
  pdf:   "#F59E0B",
  guide: "#8B5CF6",
};

/* ── Module accordion item ─────────────────────────────────────────────── */
function ModuleItem({ mod, defaultOpen }: { mod: Module; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const [lessons, setLessons] = useState(mod.lessons);

  const done  = lessons.filter(l => l.done).length;
  const total = lessons.length;
  const pct   = Math.round((done / total) * 100);
  const status = done === total ? "completed" : done > 0 ? "inprogress" : "notstarted";

  const toggleLesson = (id: string) => {
    setLessons(prev => prev.map(l => l.id === id ? { ...l, done: !l.done } : l));
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
      {/* Module header */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors"
      >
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
          {/* Progress bar */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${pct}%`, backgroundColor: status === "completed" ? "#10B981" : ACCENT }}
              />
            </div>
            <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.45)" }}>
              {done}/{total} · {pct}%
            </span>
          </div>
        </div>
        <div className="shrink-0 ml-2">
          {open
            ? <ChevronUp className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
            : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}
        </div>
      </button>

      {/* Lessons */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {lessons.map((lesson, idx) => {
                const Icon = TYPE_ICON[lesson.type];
                const typeColor = TYPE_COLOR[lesson.type];
                return (
                  <button
                    key={lesson.id}
                    onClick={() => toggleLesson(lesson.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors border-b last:border-0"
                    style={{ borderColor: "rgba(255,255,255,0.04)" }}
                  >
                    {lesson.done
                      ? <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#10B981" }} />
                      : <Circle className="w-4 h-4 shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />}
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${typeColor}15`, border: `1px solid ${typeColor}25` }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: typeColor, width: 14, height: 14 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: lesson.done ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.85)", textDecoration: lesson.done ? "line-through" : "none" }}>
                        {idx + 1}. {lesson.title}
                      </p>
                      <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                        <span className="ml-1 capitalize font-medium" style={{ color: typeColor }}>{lesson.type}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main Page ─────────────────────────────────────────────────────────── */
export default function TrainingIQPage({ onBack, onAdmin, onCompare, onSpecIQ, onSearch }: TrainingIQPageProps) {
  const { user, logout } = useAuth();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  const STATUS_TABS: { id: StatusFilter; label: string }[] = [
    { id: "all",        label: "All Modules"  },
    { id: "inprogress", label: "In Progress"  },
    { id: "completed",  label: "Completed"    },
  ];

  const visibleModules = MODULES.filter(m => {
    if (statusFilter === "all") return true;
    const s = lessonStatus(m);
    if (statusFilter === "inprogress") return s === "inprogress";
    if (statusFilter === "completed")  return s === "completed";
    return true;
  });

  const totalLessons = MODULES.flatMap(m => m.lessons);
  const doneLessons  = totalLessons.filter(l => l.done);
  const overallPct   = Math.round((doneLessons.length / totalLessons.length) * 100);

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

              {/* Overall progress bar */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${overallPct}%`, background: "linear-gradient(90deg,#6366F1,#8B5CF6)" }} />
                </div>
                <span className="text-xs font-bold shrink-0" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {doneLessons.length}/{totalLessons.length} lessons · {overallPct}% complete
                </span>
              </div>
            </div>
            {isAdmin && (
              <button
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
              >
                <Plus className="w-4 h-4" />
                Add Material
              </button>
            )}
          </div>
        </motion.div>

        {/* ── Status filter tabs ── */}
        <div className="flex gap-2 flex-wrap">
          {STATUS_TABS.map(tab => {
            const isActive = statusFilter === tab.id;
            const count = tab.id === "all"
              ? MODULES.length
              : MODULES.filter(m => lessonStatus(m) === (tab.id === "inprogress" ? "inprogress" : "completed")).length;
            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  backgroundColor: isActive ? "rgba(99,102,241,0.15)" : CARD_BG,
                  border: isActive ? "1px solid rgba(99,102,241,0.4)" : CARD_BDR,
                  color: isActive ? "#818CF8" : "rgba(255,255,255,0.5)",
                }}
              >
                {tab.label}
                <span className="text-xs font-black px-1.5 py-0.5 rounded-full" style={{ backgroundColor: isActive ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.06)", color: isActive ? "#818CF8" : "rgba(255,255,255,0.35)" }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Module list ── */}
        <div className="space-y-3">
          {visibleModules.length > 0 ? (
            visibleModules.map((mod, i) => (
              <motion.div key={mod.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ModuleItem mod={mod} defaultOpen={i === 0} />
              </motion.div>
            ))
          ) : (
            <div className="rounded-2xl flex flex-col items-center justify-center py-16 text-center" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
              <CheckCircle className="w-10 h-10 mb-3" style={{ color: "rgba(99,102,241,0.4)" }} />
              <p className="font-bold text-white mb-1">
                {statusFilter === "completed" ? "No completed modules yet" : "No modules in progress"}
              </p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                {statusFilter === "completed"
                  ? "Complete lessons by checking them off — they'll appear here."
                  : "Start any module below — click a lesson to mark it in progress."}
              </p>
              <button onClick={() => setStatusFilter("all")} className="mt-4 text-xs font-bold px-4 py-2 rounded-xl" style={{ backgroundColor: "rgba(99,102,241,0.12)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.25)" }}>
                View All Modules
              </button>
            </div>
          )}
        </div>

        {/* ── Promoter only: locked CTA ── */}
        {!isAdmin && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: CARD_BDR }}>
            <Lock className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>
              New materials are uploaded by your trainer — check back regularly
            </p>
          </div>
        )}

        {/* ── Navigate CTA ── */}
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
    </SidebarLayout>
  );
}
