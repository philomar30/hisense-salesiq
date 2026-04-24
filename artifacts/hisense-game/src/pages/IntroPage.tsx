import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Package, BarChart2, Megaphone, Shield, Zap, ArrowRight, GraduationCap, HelpCircle } from "lucide-react";
import type { ProductConfig } from "@/data/types";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: ProductConfig["type"] | null) => void;
  onAdmin: () => void;
  onProductLibrary?: () => void;
  onCompare?: () => void;
  onJoinCode?: () => void;
  onCategorySelect?: (categoryId: string) => void;
  onTrainingIQ?: () => void;
  onHowItWorks?: () => void;
}

const TOOLS = [
  {
    id: "product",
    label: "Spec IQ",
    icon: Package,
    iconBg: "linear-gradient(135deg, #00D4B8, #009E8A)",
    desc: "Explore features, benefits and technologies.",
    action: "productLibrary" as const,
  },
  {
    id: "compare",
    label: "Compare IQ",
    icon: BarChart2,
    iconBg: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    desc: "Compare Hisense with competitors.",
    action: "compare" as const,
  },
  {
    id: "pitch",
    label: "Quiz IQ",
    icon: Megaphone,
    iconBg: "linear-gradient(135deg, #0EA5E9, #0284C7)",
    desc: "Ready-to-use selling points.",
    action: "pitch" as const,
  },
  {
    id: "training",
    label: "Training IQ",
    icon: GraduationCap,
    iconBg: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    desc: "Training materials, guides and videos.",
    action: "trainingIQ" as const,
  },
  {
    id: "objection",
    label: "Objection IQ",
    icon: Shield,
    iconBg: "linear-gradient(135deg, #F59E0B, #D97706)",
    desc: "Handle customer objections with ease.",
    action: "chat" as const,
    chatPrompt: "Give me the top 3 customer objections I'll face today and how to handle each one in 2 sentences.",
  },
  {
    id: "quick",
    label: "Quick IQ",
    icon: Zap,
    iconBg: "linear-gradient(135deg, #10B981, #059669)",
    desc: "Quick answers to common questions.",
    action: "chat" as const,
    chatPrompt: "What are the 5 most important facts a promoter needs to know about Hisense products right now?",
  },
  {
    id: "howItWorks",
    label: "How it Works",
    icon: HelpCircle,
    iconBg: "linear-gradient(135deg, #F59E0B, #D97706)",
    desc: "Technology handouts and product explainers.",
    action: "howItWorks" as const,
  },
];

const POPULAR = [
  { img: "/ur9-tv.jpg",        name: "ULED TV UR9",       sub: "MiniLED | 144Hz | Dolby Vision IQ" },
  { img: "/pureview-door.jpg", name: "PureView PX3-Pro",  sub: "601L | Multi Air Flow | Inverter"   },
  { img: "/gorenje-g800.jpg",  name: "Gorenje G800",      sub: "Gas Range | Retro Style | 90cm"     },
  { img: "/l9q-laser.jpg",     name: "Laser TV L9Q",      sub: "4K | Ultra-Short Throw | HiView"    },
];

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

export default function IntroPage({
  onStart, onAdmin, onProductLibrary, onCompare, onJoinCode, onTrainingIQ, onHowItWorks,
}: IntroPageProps) {
  const { user, logout } = useAuth();
  const [chatTrigger, setChatTrigger] = useState<{ prompt?: string; key: string } | undefined>(undefined);

  const handleStart = () => {
    onStart(user?.name ?? "", user?.country ?? "", user?.store ?? "", null);
  };

  function handleToolClick(tool: typeof TOOLS[number]) {
    if (tool.action === "productLibrary") { onProductLibrary?.(); return; }
    if (tool.action === "compare")        { onCompare?.(); return; }
    if (tool.action === "trainingIQ")     { onTrainingIQ?.(); return; }
    if (tool.action === "howItWorks")     { onHowItWorks?.(); return; }
    if (tool.action === "chat") {
      setChatTrigger({ prompt: (tool as { chatPrompt?: string }).chatPrompt, key: Date.now().toString() });
      return;
    }
    handleStart();
  }

  return (
    <SidebarLayout
      active="home"
      onHome={() => {}}
      onSpecIQ={onProductLibrary ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={handleStart}
      onTrainingIQ={onTrainingIQ ?? (() => {})}
      onHowItWorks={onHowItWorks ?? (() => {})}
      onAdmin={onAdmin}
      onLogout={() => { logout(); }}
      externalChatTrigger={chatTrigger}
    >
      <div className="px-6 py-6 space-y-7" style={{ backgroundColor: "#111720", minHeight: "100%" }}>

        {/* ── Welcome Banner ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-7 sm:p-9"
          style={{ background: "linear-gradient(130deg, #0A1E18 0%, #0D2A20 50%, #00D4B812 100%)", border: CARD_BDR }}>

          <div style={{ position: "absolute", top: -40, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,184,0.15), transparent 70%)", pointerEvents: "none" }} />

          <div className="relative max-w-sm">
            <p className="text-xs font-bold mb-2 tracking-wider" style={{ color: "rgba(0,212,184,0.85)" }}>PROMOTER TRAINING PLATFORM</p>
            <h1 className="font-black mb-3" style={{ fontSize: "clamp(1.5rem,3vw,2.2rem)", color: "#ffffff", lineHeight: 1.15 }}>
              Welcome to<br /><span style={{ color: "#00D4B8" }}>Hisense SalesIQ</span>
            </h1>
            <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.58)" }}>
              Your smart selling partner for every product, every customer, every time.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={handleStart}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#00D4B8" }}>
                Quiz IQ <ChevronRight className="w-4 h-4" />
              </button>
              {onJoinCode && (
                <button onClick={onJoinCode}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:bg-white/10"
                  style={{ color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  🔑 Enter Join Code
                </button>
              )}
            </div>
          </div>

          {/* Floating product thumbnails */}
          <div className="absolute right-4 top-4 bottom-4 hidden lg:flex flex-col justify-center gap-3 pointer-events-none">
            <img src="/ur9-tv.jpg" alt="UR9 TV"
              className="rounded-xl shadow-2xl object-contain"
              style={{ width: 160, height: 100, backgroundColor: "rgba(0,0,0,0.3)" }} />
            <img src="/pureview-door.jpg" alt="PureView Fridge"
              className="rounded-xl shadow-2xl object-contain"
              style={{ width: 130, height: 80, backgroundColor: "rgba(0,0,0,0.3)", marginLeft: "auto" }} />
          </div>
        </motion.div>

        {/* ── Smart Tools ── */}
        <section>
          <h2 className="font-bold text-lg mb-4" style={{ color: "#ffffff" }}>Smart Tools</h2>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
            {TOOLS.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <motion.button
                  key={tool.id}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={() => handleToolClick(tool)}
                  disabled={tool.soon}
                  className="relative text-left p-4 rounded-2xl transition-all group"
                  style={{
                    backgroundColor: CARD_BG, border: CARD_BDR,
                    cursor: tool.soon ? "default" : "pointer",
                    opacity: tool.soon ? 0.55 : 1,
                  }}
                  whileHover={!tool.soon ? { scale: 1.02, backgroundColor: "rgba(0,212,184,0.06)" } : {}}
                  whileTap={!tool.soon ? { scale: 0.98 } : {}}
                >
                  {tool.soon && (
                    <span className="absolute top-3 right-3 text-xs font-bold px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.3)", fontSize: "9px" }}>
                      SOON
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
                    style={{ background: tool.iconBg }}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="font-bold text-sm mb-1" style={{ color: "#ffffff" }}>{tool.label}</p>
                  <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>{tool.desc}</p>
                  {!tool.soon && (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      style={{ color: "#00D4B8" }} />
                  )}
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ── Popular Products ── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg" style={{ color: "#ffffff" }}>Popular Products</h2>
            <button onClick={onProductLibrary}
              className="text-xs font-semibold hover:opacity-70 transition-opacity"
              style={{ color: "#00D4B8" }}>
              View All →
            </button>
          </div>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
            {POPULAR.map((prod, i) => (
              <motion.div key={prod.name}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}
                className="rounded-2xl overflow-hidden group cursor-pointer"
                style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
                onClick={onProductLibrary}>
                <div className="relative" style={{ height: 140, backgroundColor: "#0C1015" }}>
                  <img src={prod.img} alt={prod.name}
                    className="w-full h-full object-contain p-3 transition-transform group-hover:scale-105" />
                </div>
                <div className="p-3.5">
                  <p className="font-bold text-sm mb-0.5" style={{ color: "#ffffff" }}>{prod.name}</p>
                  <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.42)" }}>{prod.sub}</p>
                  <button className="text-xs font-semibold hover:opacity-70 transition-opacity" style={{ color: "#00D4B8" }}>
                    View Details →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

    </SidebarLayout>
  );
}
