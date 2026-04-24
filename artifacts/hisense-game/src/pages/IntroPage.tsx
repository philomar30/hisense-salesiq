import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import AppNav from "@/components/AppNav";
import { useCategories } from "@/hooks/useCategories";
import HeroGallery from "@/components/HeroGallery";

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: ProductConfig["type"] | null) => void;
  onAdmin: () => void;
  onProductLibrary?: () => void;
  onCompare?: () => void;
  onJoinCode?: () => void;
  onCategorySelect?: (categoryId: string) => void;
}

const COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

const STAGE_ITEMS = [
  { icon: BookOpen,  color: "#00AEF0", bg: "rgba(0,174,240,0.1)",  label: "Feature Quiz",        desc: "12 timed product questions"  },
  { icon: Lightbulb, color: "#F59E0B", bg: "rgba(245,158,11,0.1)", label: "Feature Explorer",    desc: "Deep-dive with promoter tips" },
  { icon: Puzzle,    color: "#8B5CF6", bg: "rgba(139,92,246,0.1)", label: "Matching Challenge",  desc: "Match features to benefits"  },
];


export default function IntroPage({ onStart, onAdmin, onProductLibrary, onCompare, onJoinCode, onCategorySelect }: IntroPageProps) {
  const { t } = useLanguage();
  const { haCategories, tvCategories } = useCategories();
  const [name, setName]                 = useState("");
  const [country, setCountry]           = useState("");
  const [storeLocation, setStoreLocation] = useState("");
  const [error, setError]               = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const formRef   = useRef<HTMLDivElement>(null);
  const prevScores = loadAllScores();

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  const handleStart = () => {
    if (!name.trim())        { setError(t("nameRequired"));    formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    if (!country)            { setError(t("countryRequired")); formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    if (!storeLocation.trim()) { setError(t("storeRequired")); formRef.current?.scrollIntoView({ behavior: "smooth" }); return; }
    // Map selected category id to ProductConfig type
    const catType = selectedCategoryId as ProductConfig["type"] | null;
    onStart(name.trim(), country, storeLocation.trim(), catType);
  };

  const allCategories = [...haCategories, ...tvCategories];
  const selectedCat   = allCategories.find(c => c.id === selectedCategoryId);

  return (
    <div className="wg-shell">
      <AppNav
        variant="light"
        onAdminClick={onAdmin}
        onStartClick={scrollToForm}
        onProductLibraryClick={onProductLibrary}
        onCompareClick={onCompare}
        onJoinCodeClick={onJoinCode}
        onCategorySelect={cat => { onCategorySelect?.(cat); scrollToForm(); }}
      />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0F2D4A 50%, #0A1E38 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "300px", height: "300px", borderRadius: "50%", border: "1px solid rgba(0,174,240,0.15)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "220px", height: "220px", borderRadius: "50%", border: "1px solid rgba(0,174,240,0.1)", pointerEvents: "none" }} />

        <div className="max-w-4xl mx-auto px-6 py-14 text-center relative">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border"
            style={{ backgroundColor: "rgba(0,174,240,0.12)", borderColor: "rgba(0,174,240,0.3)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#00AEF0" }} />
            <span className="text-xs font-bold tracking-wider" style={{ color: "#00AEF0" }}>PROMOTER TRAINING PROGRAM</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="font-display text-white mb-4"
            style={{ fontSize: "clamp(2rem,5vw,3.5rem)", lineHeight: 1.1 }}
          >
            Master <span style={{ color: "#00AEF0" }}>Hisense</span> Products
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            className="text-base mb-8 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {ALL_PRODUCTS.length} products · Quiz · Explorer · Matching Challenge
            {prevScores.length > 0 && <span style={{ color: "rgba(0,174,240,0.8)" }}> · {prevScores.length} sessions completed</span>}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <button onClick={scrollToForm}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-95 shadow-lg"
              style={{ backgroundColor: "#00AEF0" }}
            >
              Start Your Quiz <ChevronRight className="w-5 h-5" />
            </button>
            <button onClick={onJoinCode}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all hover:bg-white/10 border"
              style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.2)" }}
            >
              🔑 Enter Join Code
            </button>
            <button onClick={onProductLibrary}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm transition-all hover:bg-white/10 border"
              style={{ color: "rgba(255,255,255,0.6)", borderColor: "rgba(255,255,255,0.12)" }}
            >
              Product Library
            </button>
          </motion.div>

        </div>
      </section>

      {/* ── Hero Gallery ──────────────────────────────────── */}
      <section id="browse-section" className="py-10 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="font-bold text-2xl mb-0.5" style={{ color: "#0F172A" }}>Featured Products</h2>
              <p className="text-sm" style={{ color: "#64748B" }}>Premium & upcoming Hisense models — click to explore</p>
            </div>
            <span className="hidden sm:block text-xs font-semibold px-3 py-1 rounded-full border"
              style={{ color: "#00AEF0", borderColor: "rgba(0,174,240,0.25)", backgroundColor: "rgba(0,174,240,0.06)" }}>
              {ALL_PRODUCTS.length} products in training
            </span>
          </div>

          <HeroGallery onSlideClick={scrollToForm} />
        </div>
      </section>

      {/* ── Training Stages ───────────────────────────────── */}
      <section className="py-10 px-4 sm:px-6" style={{ backgroundColor: "#ffffff", borderTop: "1px solid #E2E8F0" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-xl mb-6" style={{ color: "#0F172A" }}>Your Training Includes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STAGE_ITEMS.map(({ icon: Icon, color, bg, label, desc }, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-2xl border" style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div>
                  <div className="font-bold text-sm mb-0.5" style={{ color: "#0F172A" }}>{label}</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>{desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Registration Form ─────────────────────────────── */}
      <section ref={formRef} className="py-12 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}>
        <div className="max-w-lg mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 sm:p-8"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid #E2E8F0" }}
          >
            <h2 className="font-bold text-xl mb-1" style={{ color: "#0F172A" }}>Your Details</h2>
            <p className="text-sm mb-6" style={{ color: "#64748B" }}>Fill in your info to begin your training session</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
                  {t("fullName")} <span style={{ color: "#EF4444" }}>*</span>
                </label>
                <input
                  data-testid="input-player-name"
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleStart()}
                  placeholder={t("namePlaceholder")}
                  className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                  style={{ borderColor: "#E2E8F0", color: "#0F172A", backgroundColor: "#F8FAFC" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
                    {t("country")} <span style={{ color: "#EF4444" }}>*</span>
                  </label>
                  <select
                    data-testid="input-country"
                    value={country}
                    onChange={e => { setCountry(e.target.value); setError(""); }}
                    className="w-full border rounded-xl px-3 py-3 text-sm focus:outline-none appearance-none transition-all"
                    style={{ borderColor: "#E2E8F0", color: country ? "#0F172A" : "#94A3B8", backgroundColor: "#F8FAFC" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <option value="">{t("selectCountry")}</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
                    {t("storeLocation")} <span style={{ color: "#EF4444" }}>*</span>
                  </label>
                  <input
                    data-testid="input-store"
                    type="text"
                    value={storeLocation}
                    onChange={e => { setStoreLocation(e.target.value); setError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleStart()}
                    placeholder={t("storePlaceholder")}
                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                    style={{ borderColor: "#E2E8F0", color: "#0F172A", backgroundColor: "#F8FAFC" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
              </div>
            </div>

            {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs mt-2 px-1" style={{ color: "#EF4444" }}>{error}</motion.p>}

            {selectedCat && (
              <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl border text-sm" style={{ backgroundColor: "rgba(0,174,240,0.06)", borderColor: "rgba(0,174,240,0.2)" }}>
                <span>{selectedCat.icon}</span>
                <span className="font-semibold" style={{ color: "#00AEF0" }}>{selectedCat.label}</span>
                <span className="text-xs" style={{ color: "#64748B" }}>— selected category</span>
                <button className="ml-auto text-xs underline" style={{ color: "#94A3B8" }} onClick={() => setSelectedCategoryId(null)}>clear</button>
              </div>
            )}

            <button
              data-testid="button-start-game"
              onClick={handleStart}
              className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base text-white transition-all hover:opacity-90 active:scale-95 shadow-lg"
              style={{ backgroundColor: "#00AEF0" }}
            >
              {selectedCat ? `${selectedCat.icon} Train on ${selectedCat.label}` : t("startTraining")}
              <ChevronRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs mt-3" style={{ color: "#94A3B8" }}>
              {selectedCat ? t("changeProductHint") : t("selectCategoryHint")}
            </p>
          </motion.div>

          <div className="text-center mt-8">
            <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>HISENSE</div>
            <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
          </div>
        </div>
      </section>
    </div>
  );
}
