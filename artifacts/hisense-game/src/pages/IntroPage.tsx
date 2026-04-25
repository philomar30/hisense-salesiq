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
      <div className="px-4 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-7" style={{ backgroundColor: "#111720", minHeight: "100%" }}>

        {/* ── Welcome Banner ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(130deg, #0A1E18 0%, #0D2A20 55%, #00D4B810 100%)", border: CARD_BDR }}>

          <div className="flex flex-col sm:flex-row">
            {/* ── Left: text ── */}
            <div className="relative p-5 sm:p-6 sm:w-[40%] shrink-0 z-10 flex flex-col justify-center">
              <div style={{ position: "absolute", top: -30, right: -30, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,184,0.12), transparent 70%)", pointerEvents: "none" }} />
              {hero.badge && (
                <p className="text-xs font-bold mb-1.5 tracking-widest uppercase relative" style={{ color: "#00D4B8" }}>
                  {hero.badge}
                </p>
              )}
              <h1 className="font-black mb-2 relative" style={{ fontSize: "clamp(1.25rem,2.4vw,1.9rem)", color: "#ffffff", lineHeight: 1.18 }}>
                {hero.title.split("\n").map((line, i) => (
                  <span key={i}>
                    {i === 1 ? <span style={{ color: "#00D4B8" }}>{line}</span> : line}
                    {i < hero.title.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </h1>
              <p className="text-xs mb-4 relative" style={{ color: "rgba(255,255,255,0.52)", lineHeight: 1.5 }}>
                {hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-2.5 relative">
                <button onClick={handleStart}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: "#00D4B8", color: "#000" }}>
                  {hero.ctaLabel} <ChevronRight className="w-3.5 h-3.5" />
                </button>
                {onJoinCode && (
                  <button onClick={onJoinCode}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:bg-white/10"
                    style={{ color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)" }}>
                    🔑 Enter Join Code
                  </button>
                )}
              </div>
            </div>

            {/* ── Right: FIFA image — full, uncropped, visible on all screen sizes ── */}
            {hero.imageUrl && !heroImgError ? (
              <div className="relative flex-1 overflow-hidden rounded-b-2xl sm:rounded-r-2xl sm:rounded-bl-none" style={{ minHeight: 160 }}>
                {/* Left-edge gradient blend */}
                <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
                  style={{ background: "linear-gradient(90deg, #0D2A20, transparent)" }} />
                <img
                  src={hero.imageUrl}
                  alt="Hisense Official FIFA World Cup 2026 Sponsor"
                  className="w-full h-full"
                  style={{ objectFit: "cover", objectPosition: "center center", display: "block", maxHeight: 240 }}
                  onError={() => setHeroImgError(true)}
                />
              </div>
            ) : null}
          </div>
        </motion.div>

        {/* ── Smart Tools ── */}
        <section>
          <h2 className="font-bold text-lg mb-4" style={{ color: "#ffffff" }}>Smart Tools</h2>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}>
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
              {popularProducts.map((prod, i) => {
                const link = prod.link ?? "specIQ";
                const ctaLabel =
                  link === "trainingIQ" ? "Open Training →" :
                  link === "quiz"       ? "Start Quiz →"    :
                  link === "compare"    ? "Compare →"       :
                                         "View Specs →";
                const handleProdClick = () => {
                  if (link === "trainingIQ") { onTrainingIQ?.(); return; }
                  if (link === "quiz")       { handleStart(); return; }
                  if (link === "compare")    { onCompare?.(); return; }
                  onProductLibrary?.();
                };
                return (
                  <motion.button key={prod.id}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}
                    className="rounded-2xl overflow-hidden group cursor-pointer text-left w-full"
                    style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
                    onClick={handleProdClick}
                    whileHover={{ scale: 1.02, borderColor: "rgba(0,212,184,0.25)" } as never}
                    whileTap={{ scale: 0.98 } as never}>
                    <div className="relative" style={{ height: 140, backgroundColor: "#0C1015" }}>
                      <img src={prod.img} alt={prod.name}
                        className="w-full h-full object-contain p-3 transition-transform group-hover:scale-105" />
                    </div>
                    <div className="p-3.5">
                      <p className="font-bold text-sm mb-0.5" style={{ color: "#ffffff" }}>{prod.name}</p>
                      <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.42)" }}>{prod.sub}</p>
                      <span className="text-xs font-semibold" style={{ color: "#00D4B8" }}>
                        {ctaLabel}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>
        )}

      </div>

    </SidebarLayout>
  );
}
