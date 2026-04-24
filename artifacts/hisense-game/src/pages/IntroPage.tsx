import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Package, BarChart2, Megaphone, Shield, Zap, ArrowRight, Heart } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCategories } from "@/hooks/useCategories";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: ProductConfig["type"] | null) => void;
  onAdmin: () => void;
  onProductLibrary?: () => void;
  onCompare?: () => void;
  onJoinCode?: () => void;
  onCategorySelect?: (categoryId: string) => void;
}

const COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

const TOOLS = [
  {
    id: "product",
    label: "Product IQ",
    icon: Package,
    iconBg: "linear-gradient(135deg, #00AEF0, #006EB0)",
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
    label: "Pitch IQ",
    icon: Megaphone,
    iconBg: "linear-gradient(135deg, #0EA5E9, #0284C7)",
    desc: "Ready-to-use selling points.",
    action: "pitch" as const,
  },
  {
    id: "objection",
    label: "Objection IQ",
    icon: Shield,
    iconBg: "linear-gradient(135deg, #F59E0B, #D97706)",
    desc: "Handle customer objections with ease.",
    soon: true,
  },
  {
    id: "quick",
    label: "Quick IQ",
    icon: Zap,
    iconBg: "linear-gradient(135deg, #10B981, #059669)",
    desc: "Quick answers to common questions.",
    soon: true,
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
  onStart, onAdmin, onProductLibrary, onCompare, onJoinCode,
}: IntroPageProps) {
  const { t } = useLanguage();
  const { haCategories, tvCategories } = useCategories();
  const { logout } = useAuth();
  const [name, setName]         = useState("");
  const [country, setCountry]   = useState("");
  const [store, setStore]       = useState("");
  const [error, setError]       = useState("");
  const [favs, setFavs]         = useState<Set<number>>(new Set());
  const formRef = useRef<HTMLDivElement>(null);
  const prevScores = loadAllScores();

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  const handleStart = () => {
    if (!name.trim())  { setError(t("nameRequired"));    formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    if (!country)      { setError(t("countryRequired")); formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    if (!store.trim()) { setError(t("storeRequired"));   formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    onStart(name.trim(), country, store.trim(), null);
  };

  function handleToolClick(tool: typeof TOOLS[number]) {
    if (tool.soon) return;
    if (tool.action === "productLibrary") { onProductLibrary?.(); return; }
    if (tool.action === "compare")        { onCompare?.(); return; }
    scrollToForm();
  }

  const inputStyle = {
    backgroundColor: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#ffffff",
    borderRadius: "12px",
  };
  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,174,240,0.5)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.1)";
  };
  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <SidebarLayout
      active="home"
      onHome={() => {}}
      onProductIQ={onProductLibrary ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={scrollToForm}
      onAdmin={onAdmin}
      onLogout={() => { logout(); }}
    >
      <div className="px-6 py-6 space-y-7" style={{ backgroundColor: "#0D1B2E", minHeight: "100%" }}>

        {/* ── Welcome Banner ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-7 sm:p-9"
          style={{ background: "linear-gradient(130deg, #00305A 0%, #004B8A 45%, #00AEF020 100%)", border: CARD_BDR }}>

          <div style={{ position: "absolute", top: -40, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,174,240,0.18), transparent 70%)", pointerEvents: "none" }} />

          <div className="relative max-w-sm">
            <p className="text-xs font-bold mb-2 tracking-wider" style={{ color: "rgba(0,174,240,0.8)" }}>PROMOTER TRAINING PLATFORM</p>
            <h1 className="font-black mb-3" style={{ fontSize: "clamp(1.5rem,3vw,2.2rem)", color: "#ffffff", lineHeight: 1.15 }}>
              Welcome to<br /><span style={{ color: "#00AEF0" }}>Hisense SalesIQ</span>
            </h1>
            <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.58)" }}>
              Your smart selling partner for every product, every customer, every time.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={scrollToForm}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#00AEF0" }}>
                Explore Products <ChevronRight className="w-4 h-4" />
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
                  whileHover={!tool.soon ? { scale: 1.02, backgroundColor: "rgba(0,174,240,0.07)" } : {}}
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
                      style={{ color: "#00AEF0" }} />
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
              style={{ color: "#00AEF0" }}>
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
                <div className="relative" style={{ height: 140, backgroundColor: "#0A1628" }}>
                  <img src={prod.img} alt={prod.name}
                    className="w-full h-full object-contain p-3 transition-transform group-hover:scale-105" />
                  <button
                    onClick={e => { e.stopPropagation(); setFavs(f => { const n = new Set(f); n.has(i) ? n.delete(i) : n.add(i); return n; }); }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg"
                    style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
                    <Heart className="w-3.5 h-3.5" style={{ color: favs.has(i) ? "#EF4444" : "rgba(255,255,255,0.4)", fill: favs.has(i) ? "#EF4444" : "none" }} />
                  </button>
                </div>
                <div className="p-3.5">
                  <p className="font-bold text-sm mb-0.5" style={{ color: "#ffffff" }}>{prod.name}</p>
                  <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.42)" }}>{prod.sub}</p>
                  <button className="text-xs font-semibold hover:opacity-70 transition-opacity" style={{ color: "#00AEF0" }}>
                    View Details →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Registration / Start Training Form ── */}
        <section ref={formRef} className="pb-4">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="rounded-2xl p-6 sm:p-8 max-w-2xl"
            style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #00AEF0, #006EB0)" }}>
                <Megaphone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg" style={{ color: "#ffffff" }}>Start Training</h2>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Fill in your details to begin your session
                  {prevScores.length > 0 && ` · ${prevScores.length} sessions completed`}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>
                  Full Name <span style={{ color: "#EF4444" }}>*</span>
                </label>
                <input
                  data-testid="input-player-name"
                  type="text" value={name}
                  onChange={e => { setName(e.target.value); setError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleStart()}
                  placeholder={t("namePlaceholder")}
                  className="w-full px-4 py-3 text-sm focus:outline-none transition-all"
                  style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>
                    Country <span style={{ color: "#EF4444" }}>*</span>
                  </label>
                  <select
                    data-testid="input-country"
                    value={country}
                    onChange={e => { setCountry(e.target.value); setError(""); }}
                    className="w-full px-3 py-3 text-sm focus:outline-none appearance-none transition-all"
                    style={{ ...inputStyle, color: country ? "#ffffff" : "rgba(255,255,255,0.35)" }}
                    onFocus={inputFocus} onBlur={inputBlur}
                  >
                    <option value="" style={{ backgroundColor: "#0D1B2E" }}>{t("selectCountry")}</option>
                    {COUNTRIES.map(c => <option key={c} value={c} style={{ backgroundColor: "#0D1B2E" }}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>
                    Store Location <span style={{ color: "#EF4444" }}>*</span>
                  </label>
                  <input
                    data-testid="input-store"
                    type="text" value={store}
                    onChange={e => { setStore(e.target.value); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleStart()}
                    placeholder={t("storePlaceholder")}
                    className="w-full px-4 py-3 text-sm focus:outline-none transition-all"
                    style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                  />
                </div>
              </div>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-xs mt-3 px-1" style={{ color: "#F87171" }}>
                {error}
              </motion.p>
            )}

            <button
              data-testid="button-start-game"
              onClick={handleStart}
              className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base text-white transition-all hover:opacity-90 active:scale-95 shadow-lg"
              style={{ backgroundColor: "#00AEF0" }}>
              {t("startTraining")} <ChevronRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs mt-3" style={{ color: "rgba(255,255,255,0.28)" }}>
              {ALL_PRODUCTS.length} products · Quiz · Explorer · Matching Challenge
            </p>
          </motion.div>
        </section>
      </div>
    </SidebarLayout>
  );
}
