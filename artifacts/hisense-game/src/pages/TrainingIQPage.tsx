import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, FileText, Video, BookOpen, ChevronRight, Upload, Plus, Lock } from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface TrainingIQPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onCompare?: () => void;
  onSpecIQ?: () => void;
}

type TabId = "all" | "pdf" | "video" | "guide";

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "all",   label: "All Materials", icon: BookOpen  },
  { id: "pdf",   label: "PDFs",          icon: FileText  },
  { id: "video", label: "Videos",        icon: Video     },
  { id: "guide", label: "Guides",        icon: GraduationCap },
];

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

export default function TrainingIQPage({ onBack, onAdmin, onCompare, onSpecIQ }: TrainingIQPageProps) {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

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
    >
      <div className="px-6 py-6 space-y-6" style={{ backgroundColor: "#111720", minHeight: "100%" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-7"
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
              <h1 className="font-black text-2xl mb-2" style={{ color: "#ffffff" }}>Training IQ</h1>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.52)" }}>
                Your learning hub — product manuals, sales guides, training videos and more. Materials are added by your trainer.
              </p>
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

        {/* ── Tab filter ── */}
        <div className="flex gap-2 flex-wrap">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  backgroundColor: isActive ? "rgba(99,102,241,0.15)" : CARD_BG,
                  border: isActive ? "1px solid rgba(99,102,241,0.4)" : CARD_BDR,
                  color: isActive ? "#818CF8" : "rgba(255,255,255,0.5)",
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── Empty State ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-2xl flex flex-col items-center justify-center text-center py-20 px-8"
          style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
        >
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
            style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))", border: "1px solid rgba(99,102,241,0.2)" }}>
            <GraduationCap className="w-10 h-10" style={{ color: "rgba(99,102,241,0.6)" }} />
          </div>

          <h2 className="font-black text-xl mb-2" style={{ color: "#ffffff" }}>Materials Coming Soon</h2>
          <p className="text-sm mb-6 max-w-md" style={{ color: "rgba(255,255,255,0.42)" }}>
            Training materials will appear here once your trainer uploads them. Check back soon — or ask your trainer when new content is available.
          </p>

          {isAdmin ? (
            <div className="space-y-3 w-full max-w-sm">
              <p className="text-xs font-bold mb-3" style={{ color: "rgba(99,102,241,0.7)" }}>UPLOAD MATERIALS AS AN ADMIN</p>
              <UploadSlot label="PDF Document" icon={FileText} color="#6366F1" desc="Sales guides, product brochures, spec sheets" />
              <UploadSlot label="Training Video" icon={Video} color="#8B5CF6" desc="YouTube, Vimeo or direct video link" />
              <UploadSlot label="Sales Guide" icon={BookOpen} color="#6366F1" desc="Step-by-step selling playbooks" />
            </div>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: CARD_BDR }}>
              <Lock className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.38)" }}>
                Materials are uploaded by your trainer
              </p>
            </div>
          )}
        </motion.div>

        {/* ── Upcoming sections preview ── */}
        <section>
          <h2 className="font-bold text-sm mb-3" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em" }}>WHAT YOU'LL FIND HERE</h2>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
            {[
              { icon: FileText, label: "Product Brochures", desc: "Spec sheets and feature guides for every product", color: "#6366F1" },
              { icon: Video,    label: "Training Videos",   desc: "Step-by-step video walkthroughs from your trainer", color: "#8B5CF6" },
              { icon: BookOpen, label: "Sales Playbooks",   desc: "Scripts, objection handlers and customer scenarios", color: "#0EA5E9" },
              { icon: GraduationCap, label: "Certifications", desc: "Complete modules to earn your SalesIQ certification", color: "#00D4B8" },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07 }}
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: CARD_BG, border: CARD_BDR, opacity: 0.6 }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `linear-gradient(135deg, ${card.color}22, ${card.color}11)`, border: `1px solid ${card.color}33` }}>
                    <Icon className="w-4.5 h-4.5" style={{ color: card.color, width: 18, height: 18 }} />
                  </div>
                  <p className="font-bold text-sm mb-1" style={{ color: "rgba(255,255,255,0.7)" }}>{card.label}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Navigate CTA ── */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3"
        >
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

function UploadSlot({ label, icon: Icon, color, desc }: { label: string; icon: React.ElementType; color: string; desc: string }) {
  return (
    <button
      className="w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all hover:opacity-80 active:scale-98"
      style={{ backgroundColor: `${color}10`, border: `1px dashed ${color}35` }}
    >
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${color}18` }}>
        <Icon className="w-4 h-4" style={{ color, width: 16, height: 16 }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.7)" }}>{label}</p>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{desc}</p>
      </div>
      <Upload className="w-3.5 h-3.5 shrink-0" style={{ color: `${color}80` }} />
    </button>
  );
}
