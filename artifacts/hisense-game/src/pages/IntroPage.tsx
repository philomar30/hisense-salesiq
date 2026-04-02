import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle, ShieldCheck } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";

const heroImg = `${import.meta.env.BASE_URL}hisense_hero.png`;

type CategoryFilter = ProductConfig["type"] | null;

interface IntroPageProps {
  onStart: (name: string, country: string, storeLocation: string, initialCategory?: CategoryFilter) => void;
  onAdmin: () => void;
}

const STAGES = [
  { icon: BookOpen, label: "Feature Quiz", desc: "12 timed product questions", color: "text-cyan-400" },
  { icon: Lightbulb, label: "Feature Explorer", desc: "Deep-dive with promoter tips", color: "text-yellow-400" },
  { icon: Puzzle, label: "Matching Challenge", desc: "Match features to benefits", color: "text-purple-400" },
];

const CATEGORY_GROUPS: { type: ProductConfig["type"]; label: string; icon: string; color: string; activeBg: string; border: string }[] = [
  { type: "fridge", label: "Refrigerators", icon: "❄️", color: "text-cyan-400", activeBg: "bg-cyan-500/20 border-cyan-400/60", border: "border-cyan-400/20" },
  { type: "washer", label: "Washing Machines", icon: "🫧", color: "text-blue-400", activeBg: "bg-blue-500/20 border-blue-400/60", border: "border-blue-400/20" },
  { type: "washer-dryer", label: "Washer Dryers", icon: "💨", color: "text-rose-400", activeBg: "bg-rose-500/20 border-rose-400/60", border: "border-rose-400/20" },
];

const COUNTRIES = [
  "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman",
  "Egypt", "Libya", "Algeria", "Morocco", "Tunisia",
  "South Africa", "Nigeria", "Ghana", "Kenya", "Tanzania", "Ethiopia",
  "India", "Pakistan", "Bangladesh",
  "Other",
];

export default function IntroPage({ onStart, onAdmin }: IntroPageProps) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [storeLocation, setStoreLocation] = useState("");
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(null);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousScores = loadAllScores();

  const ADMIN_PASSWORD = "Hisense@Admin";

  const handleStart = (category?: CategoryFilter) => {
    if (!name.trim()) {
      setError("Please enter your name to continue");
      nameInputRef.current?.focus();
      return;
    }
    if (!country) {
      setError("Please select your country");
      return;
    }
    if (!storeLocation.trim()) {
      setError("Please enter your store or location");
      return;
    }
    onStart(name.trim(), country, storeLocation.trim(), category ?? selectedCategory ?? undefined);
  };

  const handleCategoryClick = (type: ProductConfig["type"]) => {
    setSelectedCategory(prev => prev === type ? null : type);
    setError("");
  };

  const handleAdminLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setShowAdminModal(false);
      setAdminPassword("");
      setAdminError("");
      onAdmin();
    } else {
      setAdminError("Incorrect password. Please try again.");
    }
  };

  const productsByType = (type: ProductConfig["type"]) => ALL_PRODUCTS.filter(p => p.type === type);

  return (
    <div className="min-h-screen grid-bg flex flex-col items-center pb-10 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Image */}
      <div className="w-full relative">
        <img
          src={heroImg}
          alt="Hisense Promoter Training Program"
          className="w-full object-cover"
          style={{ maxHeight: "300px", objectPosition: "center center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="absolute top-4 left-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-primary/40 rounded-full px-3 py-1.5"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-xs font-semibold tracking-wider uppercase">Promoter Training Program</span>
          </motion.div>
        </div>

        {/* Clickable category count pills */}
        <div className="absolute bottom-4 right-4 flex flex-wrap gap-1.5 justify-end">
          {CATEGORY_GROUPS.map(g => {
            const count = productsByType(g.type).length;
            if (count === 0) return null;
            const isActive = selectedCategory === g.type;
            return (
              <button
                key={g.type}
                onClick={() => handleCategoryClick(g.type)}
                className={`backdrop-blur-sm border rounded-lg px-2.5 py-1 text-center transition-all hover:scale-105 active:scale-95 ${
                  isActive ? "bg-white/25 border-white/60" : "bg-black/60 border-white/20 hover:border-white/40"
                }`}
              >
                <div className={`font-display text-xs font-black ${isActive ? "text-white" : "text-primary"}`}>{count}</div>
                <div className="text-xs text-white/80">{g.label}</div>
              </button>
            );
          })}
          <div className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-lg px-2.5 py-1 text-center">
            <div className="font-display text-xs font-black text-primary">{ALL_PRODUCTS.length}</div>
            <div className="text-xs text-white/70">Products</div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-2xl px-4 -mt-2"
      >
        {/* Headline */}
        <div className="text-center mb-5">
          <h1 className="font-display text-4xl font-black text-white leading-tight mb-1 glow-text">HISENSE</h1>
          <h2 className="font-display text-2xl font-bold text-primary mb-1">Promoter Training Game</h2>
          <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
            {ALL_PRODUCTS.length} Products · Quiz · Explorer · Matching Challenge
          </p>
          {previousScores.length > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              {previousScores.length} training session{previousScores.length !== 1 ? "s" : ""} completed so far
            </p>
          )}
        </div>

        {/* Category quick-select */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground text-center font-bold uppercase tracking-wider mb-3">Choose a category to train on</p>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORY_GROUPS.map((g, gi) => {
              const products = productsByType(g.type);
              if (products.length === 0) return null;
              const isActive = selectedCategory === g.type;
              return (
                <motion.button
                  key={g.type}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + gi * 0.05 }}
                  onClick={() => handleCategoryClick(g.type)}
                  className={`relative rounded-2xl p-4 border text-center transition-all hover:scale-[1.03] active:scale-[0.97] ${
                    isActive ? g.activeBg : `bg-card/50 ${g.border} hover:border-white/20`
                  }`}
                >
                  {isActive && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-pulse" />}
                  <div className="text-3xl mb-2">{g.icon}</div>
                  <div className={`font-bold text-xs ${isActive ? g.color : "text-white"} leading-tight`}>{g.label}</div>
                  <div className="text-muted-foreground text-xs mt-1">{products.length} product{products.length !== 1 ? "s" : ""}</div>
                  <div className="mt-2 space-y-0.5">
                    {products.map(p => (
                      <div key={p.id} className="text-xs text-muted-foreground truncate leading-tight">{p.seriesName}</div>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
          {selectedCategory && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xs text-primary mt-2"
            >
              {CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.icon}{" "}
              {CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.label} selected — tap again to deselect
            </motion.p>
          )}
        </div>

        {/* 3 Stages */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {STAGES.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="bg-card/60 border border-border rounded-xl p-3 text-center backdrop-blur-sm"
            >
              <stage.icon className={`w-5 h-5 ${stage.color} mx-auto mb-1.5`} />
              <div className="font-bold text-white text-xs">{stage.label}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-tight">{stage.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Promoter registration form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card/60 border border-border rounded-2xl p-5 backdrop-blur-sm"
        >
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Your Details</p>

          <div className="space-y-3">
            {/* Name */}
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Full Name <span className="text-red-400">*</span></label>
              <input
                ref={nameInputRef}
                data-testid="input-player-name"
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(""); }}
                onKeyDown={e => e.key === "Enter" && handleStart()}
                placeholder="Your name..."
                className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            {/* Country + Store in a row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Country <span className="text-red-400">*</span></label>
                <select
                  data-testid="input-country"
                  value={country}
                  onChange={e => { setCountry(e.target.value); setError(""); }}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-all appearance-none"
                >
                  <option value="">Select country...</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Store / Location <span className="text-red-400">*</span></label>
                <input
                  data-testid="input-store"
                  type="text"
                  value={storeLocation}
                  onChange={e => { setStoreLocation(e.target.value); setError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleStart()}
                  placeholder="e.g. Mall of Emirates"
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          {error && <p className="text-red-400 text-xs mt-2">{error}</p>}

          <button
            data-testid="button-start-game"
            onClick={() => handleStart()}
            className="mt-4 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-3.5 rounded-xl text-base flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all glow-primary"
          >
            {selectedCategory
              ? `Train on ${CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.label}`
              : "Start Training"
            }
            <ChevronRight className="w-5 h-5" />
          </button>

          <p className="text-center text-muted-foreground text-xs mt-3">
            {selectedCategory ? "You can change product after entering your details" : "Select a category above, or browse all products"}
          </p>
        </motion.div>

        {/* Admin link */}
        <div className="text-center mt-5">
          <button
            onClick={() => { setShowAdminModal(true); setAdminError(""); setAdminPassword(""); }}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Access
          </button>
        </div>
      </motion.div>

      {/* Admin password modal */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-white text-base">Admin Login</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-4">Enter the admin password to access score management.</p>
            <input
              type="password"
              value={adminPassword}
              onChange={e => { setAdminPassword(e.target.value); setAdminError(""); }}
              onKeyDown={e => e.key === "Enter" && handleAdminLogin()}
              placeholder="Password..."
              autoFocus
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all mb-2"
            />
            {adminError && <p className="text-red-400 text-xs mb-3">{adminError}</p>}
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => { setShowAdminModal(false); setAdminPassword(""); setAdminError(""); }}
                className="flex-1 bg-secondary border border-border text-muted-foreground font-bold py-2.5 rounded-xl text-sm hover:text-white transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAdminLogin}
                className="flex-1 bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-2.5 rounded-xl text-sm hover:opacity-90 transition-all"
              >
                Login
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
