import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Package, BarChart2, Megaphone, Shield, Zap, ArrowRight, GraduationCap, HelpCircle, Star, TrendingUp, Target, Lightbulb } from "lucide-react";
import type { ProductConfig } from "@/data/types";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";
import { useLandingSettings } from "@/hooks/useLandingSettings";
import { useMyProgress } from "@/hooks/useMyProgress";

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: ProductConfig["type"] | null) => void;
  onAdmin: () => void;
  onProductLibrary?: (search?: string) => void;
  onCompare?: () => void;
  onJoinCode?: () => void;
  onCategorySelect?: (categoryId: string) => void;
  onTrainingIQ?: () => void;
  onHowItWorks?: () => void;
  onSearch?: (q: string) => void;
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

const CHAT_GREETINGS: Record<string, string> = {
  objection: "I'm here to help you handle customer objections. What objection are you facing — tell me the exact pushback and I'll give you the response to use.",
  quick:     "Quick IQ ready! Ask me anything — product specs, a competitor comparison, a key selling point, or a closing line. What do you need?",
};

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

const DAILY_FOCUS = [
  {
    product: "ULED TV U7Q",
    category: "TV",
    tip: "Lead with Mini-LED backlighting — customers rarely expect this at the price. Mention 1,000+ dimming zones versus Samsung's 400.",
    competitor: "vs Samsung Q70B: Same tier, Hisense delivers 40% more local dimming zones.",
    icon: "📺",
    color: "#0095D5",
  },
  {
    product: "French Door Fridge RF525N4WC1",
    category: "Cooling",
    tip: "Ask if they store fruit and veg. Multi Air Flow with humidity control is the answer — it's invisible but felt every day.",
    competitor: "vs LG LRMVS3006S: Equivalent capacity, Hisense adds Multi Air Flow at lower cost.",
    icon: "🌡️",
    color: "#00D4B8",
  },
  {
    product: "Washer WF5S1245BW",
    category: "Washing",
    tip: "BLDC Inverter motor means quieter cycles and a 10-year motor warranty — that's a strong close for any hesitant buyer.",
    competitor: "vs Samsung WW12T: Same drum capacity, Hisense wins on warranty and noise.",
    icon: "🫧",
    color: "#6366F1",
  },
  {
    product: "ULED TV Q7Q",
    category: "TV",
    tip: "Quantum Dot + 144Hz is your gaming household pitch. Ask about their setup — PS5 and Xbox both run at 120Hz.",
    competitor: "vs TCL QM8: Hisense Q7Q offers IMAX Enhanced certification TCL doesn't have.",
    icon: "📺",
    color: "#0095D5",
  },
  {
    product: "Side-by-Side Fridge HS622E90XUK",
    category: "Cooling",
    tip: "Side-by-sides suit busy families who access both fridge and freezer constantly. Pitch the NoFrost system — no manual defrosting ever.",
    competitor: "vs LG LSXS26326S: Comparable storage, Hisense costs AED 400–600 less.",
    icon: "🌡️",
    color: "#00D4B8",
  },
  {
    product: "Washer WF10HD645BW",
    category: "Washing",
    tip: "10kg drum is the sweet spot for GCC families. Jet Wash cuts a 60-minute cycle to 15 minutes — lead with that for time-pressed customers.",
    competitor: "vs Samsung WW10T: Same load, Hisense wins on speed wash and price.",
    icon: "🫧",
    color: "#6366F1",
  },
  {
    product: "ULED TV A6Q",
    category: "TV",
    tip: "Entry-level doesn't mean basic. The A6Q delivers Dolby Vision + DTS:X at a price that shuts down competitor entry models.",
    competitor: "vs TCL 55C635: Hisense A6Q has better HDR support and smoother motion handling.",
    icon: "📺",
    color: "#0095D5",
  },
];

function getDailyFocus() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.now() - start.getTime()) / 86_400_000);
  return DAILY_FOCUS[dayOfYear % DAILY_FOCUS.length];
}

export default function IntroPage({
  onStart, onAdmin, onProductLibrary, onCompare, onJoinCode, onTrainingIQ, onHowItWorks, onSearch,
}: IntroPageProps) {
  const { user, logout } = useAuth();
  const { settings } = useLandingSettings();
  const progress = useMyProgress();
  const focus = getDailyFocus();
  const [chatTrigger, setChatTrigger] = useState<{ prompt?: string; greeting?: string; key: string } | undefined>(undefined);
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
      setChatTrigger({ greeting: CHAT_GREETINGS[id], key: Date.now().toString() });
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
      onSearch={onSearch}
    >
      <div className="px-4 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-7" style={{ backgroundColor: "#0E1F33", minHeight: "100%" }}>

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
                    🔑 Join Session
                  </button>
                )}
              </div>
            </div>

            {/* ── Right: FIFA image — full, uncropped, visible on all screen sizes ── */}
            {hero.imageUrl && !heroImgError ? (
              <div className="relative flex-1 rounded-b-2xl sm:rounded-r-2xl sm:rounded-bl-none" style={{ minHeight: 180 }}>
                {/* Left-edge gradient blend */}
                <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
                  style={{ background: "linear-gradient(90deg, #0D2A20, transparent)" }} />
                <img
                  src={hero.imageUrl}
                  alt="Hisense Official FIFA World Cup 2026 Sponsor"
                  className="w-full"
                  style={{ objectFit: "contain", objectPosition: "center bottom", display: "block", height: "auto" }}
                  onError={() => setHeroImgError(true)}
                />
              </div>
            ) : null}
          </div>
        </motion.div>

        {/* ── Progress Card ── */}
        {!progress.loading && progress.quizzesTaken > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl p-4 sm:p-5"
            style={{ background: "linear-gradient(135deg, rgba(0,149,213,0.12) 0%, rgba(0,212,184,0.08) 100%)", border: "1px solid rgba(0,149,213,0.25)" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" style={{ color: "#00D4B8" }} />
                <span className="text-sm font-bold" style={{ color: "#ffffff" }}>Your Progress</span>
              </div>
              {progress.lastProductStudied && (
                <button onClick={handleStart}
                  className="text-xs font-semibold px-3 py-1 rounded-lg transition-all hover:opacity-80"
                  style={{ backgroundColor: "rgba(0,212,184,0.15)", color: "#00D4B8", border: "1px solid rgba(0,212,184,0.2)" }}>
                  Continue Training →
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="font-black text-xl sm:text-2xl" style={{ color: "#00D4B8" }}>{progress.quizzesTaken}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>Quizzes Done</p>
              </div>
              <div className="text-center">
                <p className="font-black text-xl sm:text-2xl" style={{ color: "#00D4B8" }}>{progress.totalPoints.toLocaleString()}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>Total Points</p>
              </div>
              <div className="text-center">
                <p className="font-black text-xl sm:text-2xl" style={{ color: "#00D4B8" }}>{progress.bestAccuracy}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>Best Score</p>
              </div>
            </div>
            {progress.lastProductStudied && (
              <p className="text-xs mt-3 pt-3" style={{ color: "rgba(255,255,255,0.4)", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                Last studied: <span style={{ color: "rgba(255,255,255,0.7)" }}>{progress.lastProductStudied}</span>
              </p>
            )}
          </motion.div>
        )}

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

        {/* ── Today's Focus ── */}
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4" style={{ color: "#F59E0B" }} />
            <h2 className="font-bold text-lg" style={{ color: "#ffffff" }}>Today's Focus</h2>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold ml-1"
              style={{ backgroundColor: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.25)" }}>
              Daily
            </span>
          </div>
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)", backgroundColor: CARD_BG }}>
            {/* Header */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: `linear-gradient(90deg, ${focus.color}18, transparent)` }}>
              <span className="text-xl">{focus.icon}</span>
              <div>
                <p className="font-bold text-sm" style={{ color: "#ffffff" }}>{focus.product}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{focus.category} · Feature of the day</p>
              </div>
            </div>
            {/* Content */}
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {/* Selling tip */}
              <div className="px-4 sm:px-5 py-4 flex gap-3">
                <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#F59E0B" }} />
                <div>
                  <p className="text-xs font-bold mb-1.5 tracking-wide uppercase" style={{ color: "#F59E0B" }}>Selling Tip</p>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>{focus.tip}</p>
                </div>
              </div>
              {/* Competitor angle */}
              <div className="px-4 sm:px-5 py-4 flex gap-3">
                <Star className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#00D4B8" }} />
                <div>
                  <p className="text-xs font-bold mb-1.5 tracking-wide uppercase" style={{ color: "#00D4B8" }}>Competitor Edge</p>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>{focus.competitor}</p>
                </div>
              </div>
            </div>
            {/* CTA */}
            <div className="px-4 sm:px-5 py-3 flex gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <button onClick={onCompare}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(0,212,184,0.12)", color: "#00D4B8", border: "1px solid rgba(0,212,184,0.2)" }}>
                Compare IQ →
              </button>
              <button onClick={handleStart}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.1)" }}>
                Quiz IQ →
              </button>
            </div>
          </div>
        </motion.section>

        {/* ── Popular Products ── */}
        {popularProducts.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg" style={{ color: "#ffffff" }}>Popular Products</h2>
              <button onClick={() => onProductLibrary?.()}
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
                  onProductLibrary?.(`${prod.name} ${prod.sub}`);
                };
                return (
                  <motion.button key={prod.id}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}
                    className="rounded-2xl overflow-hidden group cursor-pointer text-left w-full"
                    style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
                    onClick={handleProdClick}
                    whileHover={{ scale: 1.02, borderColor: "rgba(0,212,184,0.25)" } as never}
                    whileTap={{ scale: 0.98 } as never}>
                    <div className="relative" style={{ height: 140, backgroundColor: "#091729" }}>
                      <img
                        src={prod.productId ? `/api/products/${prod.productId}/image` : prod.img}
                        alt={prod.name}
                        className="w-full h-full object-contain p-3 transition-transform group-hover:scale-105"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = prod.img; }} />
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
