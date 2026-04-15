import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import AppNav from "@/components/AppNav";

type CategoryFilter = ProductConfig["type"] | null;

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: CategoryFilter) => void;
  onAdmin: () => void;
}

const COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

type CategoryGroupDef = {
  type: ProductConfig["type"];
  label: string;
  icon: string;
  gradient: string;
  textColor: string;
  startKey: "trainOnRefrigerators" | "trainOnWashingMachines" | "trainOnWasherDryers" | "trainOnGorenje";
};

const CATEGORY_GROUPS: CategoryGroupDef[] = [
  {
    type: "fridge",
    label: "Refrigerators",
    icon: "❄️",
    gradient: "linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)",
    textColor: "#0277BD",
    startKey: "trainOnRefrigerators",
  },
  {
    type: "washer",
    label: "Washing Machines",
    icon: "🫧",
    gradient: "linear-gradient(135deg, #4DD0E1 0%, #00838F 100%)",
    textColor: "#00695C",
    startKey: "trainOnWashingMachines",
  },
  {
    type: "washer-dryer",
    label: "Washer Dryers",
    icon: "💨",
    gradient: "linear-gradient(135deg, #F48FB1 0%, #C2185B 100%)",
    textColor: "#AD1457",
    startKey: "trainOnWasherDryers",
  },
  {
    type: "full-range",
    label: "Gorenje Range",
    icon: "🏠",
    gradient: "linear-gradient(135deg, #FFB74D 0%, #E65100 100%)",
    textColor: "#BF360C",
    startKey: "trainOnGorenje",
  },
];

const STAGE_ITEMS = [
  { icon: BookOpen, color: "#00AEF0", bg: "rgba(0,174,240,0.1)", label: "Feature Quiz", desc: "12 timed product questions" },
  { icon: Lightbulb, color: "#F59E0B", bg: "rgba(245,158,11,0.1)", label: "Feature Explorer", desc: "Deep-dive with promoter tips" },
  { icon: Puzzle, color: "#8B5CF6", bg: "rgba(139,92,246,0.1)", label: "Matching Challenge", desc: "Match features to benefits" },
];

export default function IntroPage({ onStart, onAdmin }: IntroPageProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [storeLocation, setStoreLocation] = useState("");
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const previousScores = loadAllScores();

  const handleStart = (category?: CategoryFilter) => {
    if (!name.trim()) {
      setError(t("nameRequired"));
      formRef.current?.scrollIntoView({ behavior: "smooth" });
      nameInputRef.current?.focus();
      return;
    }
    if (!country) {
      setError(t("countryRequired"));
      formRef.current?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (!storeLocation.trim()) {
      setError(t("storeRequired"));
      formRef.current?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    onStart(name.trim(), country, storeLocation.trim(), category ?? selectedCategory ?? undefined);
  };

  const handleCategoryClick = (type: ProductConfig["type"]) => {
    setSelectedCategory(prev => prev === type ? null : type);
    setError("");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const productsByType = (type: ProductConfig["type"]) => ALL_PRODUCTS.filter(p => p.type === type);

  return (
    <div className="wg-shell">
      {/* Top Navigation */}
      <AppNav
        variant="light"
        onAdminClick={onAdmin}
        onStartClick={scrollToForm}
      />

      {/* Hero Banner (dark navy, Wayground-style) */}
      <section style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0F2D4A 50%, #0A1E38 100%)", position: "relative", overflow: "hidden" }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "300px", height: "300px", borderRadius: "50%", border: "1px solid rgba(0,174,240,0.15)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "220px", height: "220px", borderRadius: "50%", border: "1px solid rgba(0,174,240,0.1)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40px", left: "15%", width: "140px", height: "140px", borderRadius: "50%", border: "1px solid rgba(0,174,240,0.08)", pointerEvents: "none" }} />

        <div className="max-w-4xl mx-auto px-6 py-16 text-center relative">
          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border"
            style={{ backgroundColor: "rgba(0,174,240,0.12)", borderColor: "rgba(0,174,240,0.3)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#00AEF0" }} />
            <span className="text-xs font-bold tracking-wider" style={{ color: "#00AEF0" }}>
              PROMOTER TRAINING PROGRAM
            </span>
          </motion.div>

          {/* Product emojis floating */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex justify-center gap-4 mb-6 text-4xl"
          >
            {CATEGORY_GROUPS.map((g, i) => (
              <motion.span
                key={g.type}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                className="inline-block cursor-pointer"
                onClick={() => handleCategoryClick(g.type)}
                title={g.label}
              >
                {g.icon}
              </motion.span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-white mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1 }}
          >
            Master{" "}
            <span style={{ color: "#00AEF0" }}>Hisense</span>{" "}
            Products
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-lg mb-8 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {ALL_PRODUCTS.length} products · Quiz · Explorer · Matching Challenge
            {previousScores.length > 0 && (
              <span style={{ color: "rgba(0,174,240,0.8)" }}> · {previousScores.length} sessions completed</span>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <button
              onClick={scrollToForm}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-95 shadow-lg"
              style={{ backgroundColor: "#00AEF0" }}
            >
              Start Your Training
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={scrollToForm}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all hover:bg-white/10 border"
              style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.2)" }}
            >
              Browse Products
            </button>
          </motion.div>
        </div>
      </section>

      {/* Browse by Category (Wayground library cards) */}
      <section className="py-12 px-4 sm:px-6" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-2xl mb-2" style={{ color: "#0F172A" }}>Browse by Category</h2>
          <p className="text-sm mb-8" style={{ color: "#64748B" }}>
            Select a product category to focus your training
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORY_GROUPS.map((g, gi) => {
              const products = productsByType(g.type);
              if (products.length === 0) return null;
              const isSelected = selectedCategory === g.type;
              return (
                <motion.button
                  key={g.type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: gi * 0.07 }}
                  onClick={() => handleCategoryClick(g.type)}
                  className="group text-start rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                  style={{
                    boxShadow: isSelected
                      ? `0 0 0 3px #00AEF0, 0 8px 24px rgba(0,174,240,0.25)`
                      : "0 2px 12px rgba(0,0,0,0.08)",
                    backgroundColor: "#ffffff",
                  }}
                >
                  {/* Colorful top */}
                  <div
                    className="h-28 flex items-center justify-center relative overflow-hidden"
                    style={{ background: g.gradient }}
                  >
                    {isSelected && (
                      <div
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "rgba(255,255,255,0.3)", backdropFilter: "blur(4px)" }}
                      >
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}
                    <span
                      className="text-5xl transition-transform group-hover:scale-110"
                      style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))" }}
                    >
                      {g.icon}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="p-3.5">
                    <h3
                      className="font-bold text-sm leading-tight mb-0.5"
                      style={{ color: "#0F172A" }}
                    >
                      {g.label}
                    </h3>
                    <p className="text-xs mb-2" style={{ color: "#64748B" }}>
                      {products.length} {products.length === 1 ? "product" : "products"}
                    </p>
                    <div className="space-y-0.5">
                      {products.map(p => (
                        <div
                          key={p.id}
                          className="text-xs truncate font-medium"
                          style={{ color: g.textColor }}
                        >
                          {p.seriesName}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center text-sm"
              style={{ color: "#00AEF0" }}
            >
              {CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.icon}{" "}
              <strong>{CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.label}</strong> selected —{" "}
              <button
                className="underline"
                style={{ color: "#64748B" }}
                onClick={() => setSelectedCategory(null)}
              >
                clear
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Training Stages */}
      <section className="py-10 px-4 sm:px-6" style={{ backgroundColor: "#ffffff", borderTop: "1px solid #E2E8F0" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-xl mb-6" style={{ color: "#0F172A" }}>Your Training Includes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STAGE_ITEMS.map(({ icon: Icon, color, bg, label, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-2xl border"
                style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: bg }}
                >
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

      {/* Registration Form */}
      <section
        ref={formRef}
        className="py-12 px-4 sm:px-6"
        style={{ backgroundColor: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}
      >
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 sm:p-8"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid #E2E8F0" }}
          >
            <h2 className="font-bold text-xl mb-1" style={{ color: "#0F172A" }}>Your Details</h2>
            <p className="text-sm mb-6" style={{ color: "#64748B" }}>
              Fill in your info to begin your training session
            </p>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
                  {t("fullName")} <span style={{ color: "#EF4444" }}>*</span>
                </label>
                <input
                  ref={nameInputRef}
                  data-testid="input-player-name"
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleStart()}
                  placeholder={t("namePlaceholder")}
                  className="w-full border rounded-xl px-4 py-3 text-sm transition-all focus:outline-none"
                  style={{
                    borderColor: "#E2E8F0",
                    color: "#0F172A",
                    backgroundColor: "#F8FAFC",
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                />
              </div>

              {/* Country + Store */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
                    {t("country")} <span style={{ color: "#EF4444" }}>*</span>
                  </label>
                  <select
                    data-testid="input-country"
                    value={country}
                    onChange={e => { setCountry(e.target.value); setError(""); }}
                    className="w-full border rounded-xl px-3 py-3 text-sm transition-all focus:outline-none appearance-none"
                    style={{
                      borderColor: "#E2E8F0",
                      color: country ? "#0F172A" : "#94A3B8",
                      backgroundColor: "#F8FAFC",
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <option value="">{t("selectCountry")}</option>
                    {COUNTRIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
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
                    className="w-full border rounded-xl px-4 py-3 text-sm transition-all focus:outline-none"
                    style={{
                      borderColor: "#E2E8F0",
                      color: "#0F172A",
                      backgroundColor: "#F8FAFC",
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs mt-2 px-1"
                style={{ color: "#EF4444" }}
              >
                {error}
              </motion.p>
            )}

            <button
              data-testid="button-start-game"
              onClick={() => handleStart()}
              className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base text-white transition-all hover:opacity-90 active:scale-95 shadow-lg"
              style={{ backgroundColor: "#00AEF0" }}
            >
              {selectedCategory
                ? `${CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.icon} ${t(CATEGORY_GROUPS.find(g => g.type === selectedCategory)!.startKey)}`
                : t("startTraining")
              }
              <ChevronRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs mt-3" style={{ color: "#94A3B8" }}>
              {selectedCategory ? t("changeProductHint") : t("selectCategoryHint")}
            </p>
          </motion.div>

          {/* Footer note */}
          <div className="text-center mt-8">
            <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>
              HISENSE
            </div>
            <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
          </div>
        </div>
      </section>
    </div>
  );
}
