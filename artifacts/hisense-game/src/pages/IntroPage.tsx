import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Package, BarChart2, Megaphone, Shield, Zap, ArrowRight, GraduationCap, HelpCircle } from "lucide-react";
import type { ProductConfig } from "@/data/types";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";
import { useLandingSettings } from "@/hooks/useLandingSettings";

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

const ICON_MAP: Record<string, React.ElementType> = {
  product:    Package,
  compare:    BarChart2,
  pitch:      Megaphone,
  training:   GraduationCap,
  objection:  Shield,
  quick:      Zap,
  howItWorks: HelpCircle,
};

const ACTION_MAP: Record<string, "productLibrary" | "compare" | "trainingIQ" | "howItWorks" | "chat" | "start"> = {
  product:    "productLibrary",
  compare:    "compare",
  pitch:      "start",
  training:   "trainingIQ",
  objection:  "chat",
  quick:      "chat",
  howItWorks: "howItWorks",
};

const CHAT_PROMPTS: Record<string, string> = {
  objection: "Give me the top 3 customer objections I'll face today and how to handle each one in 2 sentences.",
  quick:     "What are the 5 most important facts a promoter needs to know about Hisense products right now?",
};

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

export default function IntroPage({
  onStart, onAdmin, onProductLibrary, onCompare, onJoinCode, onTrainingIQ, onHowItWorks,
}: IntroPageProps) {
  const { user, logout } = useAuth();
  const { settings } = useLandingSettings();
  const [chatTrigger, setChatTrigger] = useState<{ prompt?: string; key: string } | undefined>(undefined);
  const [heroImgError, setHeroImgError] = useState(false);

  const handleStart = () => {
    onStart(user?.name ?? "", user?.country ?? "", user?.store ?? "", null);
  };

  function handleToolClick(id: string) {
    const action = ACTION_MAP[id] ?? "start";
    if (action === "productLibrary") { onProductLibrary?.(); return; }
    if (action === "compare")        { onCompare?.(); return; }
    if (action === "trainingIQ")     { onTrainingIQ?.(); return; }
    if (action === "howItWorks")     { onHowItWorks?.(); return; }
    if (action === "chat") {
      setChatTrigger({ prompt: CHAT_PROMPTS[id], key: Date.now().toString() });
      return;
    }
    handleStart();
  }

  const { hero, tools, popularProducts } = settings;
  const visibleTools = tools.filter(t => t.enabled);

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
          className="relative overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(130deg, #0A1E18 0%, #0D2A20 50%, #00D4B812 100%)", border: CARD_BDR }}>

          <div className="flex flex-col lg:flex-row">
            {/* ── Left: text ── */}
            <div className="relative p-7 sm:p-9 lg:w-[42%] shrink-0 z-10">
              <div style={{ position: "absolute", top: -40, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,184,0.15), transparent 70%)", pointerEvents: "none" }} />
              {hero.badge && (
                <p className="text-xs font-bold mb-2 tracking-wider relative" style={{ color: "rgba(0,212,184,0.85)" }}>
                  {hero.badge}
                </p>
              )}
              <h1 className="font-black mb-3 relative" style={{ fontSize: "clamp(1.4rem,2.6vw,2rem)", color: "#ffffff", lineHeight: 1.15 }}>
                {hero.title.split("\n").map((line, i) => (
                  <span key={i}>
                    {i === 1 ? <span style={{ color: "#00D4B8" }}>{line}</span> : line}
                    {i < hero.title.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </h1>
              <p className="text-sm mb-5 relative" style={{ color: "rgba(255,255,255,0.58)" }}>
                {hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 relative">
                <button onClick={handleStart}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: "#00D4B8", color: "#000" }}>
                  {hero.ctaLabel} <ChevronRight className="w-4 h-4" />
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

            {/* ── Right: FIFA image — full, uncropped ── */}
            <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden rounded-r-2xl min-h-0">
              {hero.imageUrl && !heroImgError ? (
                <>
                  {/* Left-edge gradient so text column blends cleanly */}
                  <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
                    style={{ background: "linear-gradient(90deg, #0D2A20, transparent)" }} />
                  <img
                    src={hero.imageUrl}
                    alt="Hisense Official FIFA World Cup 2026 Sponsor"
                    className="w-full h-full"
                    style={{ objectFit: "contain", objectPosition: "center center", maxHeight: 320 }}
                    onError={() => setHeroImgError(true)}
                  />
                  {hero.showFifaBadge && (
                    <div className="absolute top-3 right-3 z-20 px-2.5 py-1.5 rounded-xl text-xs font-black shadow-xl backdrop-blur-sm pointer-events-none"
                      style={{ backgroundColor: "rgba(0,0,0,0.65)", border: "1px solid rgba(255,215,0,0.5)", color: "#FFD700" }}>
                      ⚽ FIFA World Cup 2026™ Official Sponsor
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full min-h-[160px] flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.2)" }}>
                  <div className="text-center">
                    <div className="text-4xl mb-1">⚽</div>
                    <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.5)" }}>FIFA World Cup 2026™</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Official Sponsor</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* ── Smart Tools ── */}
        <section>
          <h2 className="font-bold text-lg mb-4" style={{ color: "#ffffff" }}>Smart Tools</h2>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
            {visibleTools.map((tool, i) => {
              const Icon = ICON_MAP[tool.id] ?? Package;
              return (
                <motion.button
                  key={tool.id}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={() => handleToolClick(tool.id)}
                  className="relative text-left p-4 rounded-2xl transition-all group"
                  style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(0,212,184,0.06)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
                    style={{ background: tool.iconBg }}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="font-bold text-sm mb-1" style={{ color: "#ffffff" }}>{tool.label}</p>
                  <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>{tool.desc}</p>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    style={{ color: "#00D4B8" }} />
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ── Popular Products ── */}
        {popularProducts.length > 0 && (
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
              {popularProducts.map((prod, i) => (
                <motion.div key={prod.id}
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
        )}

      </div>

    </SidebarLayout>
  );
}
