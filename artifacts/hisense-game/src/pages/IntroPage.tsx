import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";

const heroImg = `${import.meta.env.BASE_URL}hisense_hero.png`;

type CategoryFilter = ProductConfig["type"] | null;

interface IntroPageProps {
  onStart: (name: string, initialCategory?: CategoryFilter) => void;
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

export default function IntroPage({ onStart }: IntroPageProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousScores = loadAllScores();

  const handleStart = (category?: CategoryFilter) => {
    if (!name.trim()) {
      setError("Please enter your name to continue");
      nameInputRef.current?.focus();
      return;
    }
    onStart(name.trim(), category ?? selectedCategory ?? undefined);
  };

  const handleCategoryClick = (type: ProductConfig["type"]) => {
    if (selectedCategory === type) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(type);
    }
    setError("");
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

        {/* Category quick-select buttons */}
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
                  transition={{ delay: 0.2 + gi * 0.07 }}
                  onClick={() => handleCategoryClick(g.type)}
                  className={`relative rounded-2xl p-4 border text-center transition-all hover:scale-[1.03] active:scale-[0.97] ${
                    isActive
                      ? g.activeBg
                      : `bg-card/50 ${g.border} hover:border-white/20`
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-pulse" />
                  )}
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
              {CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.icon} {CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.label} selected — or tap again to deselect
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
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-card/60 border border-border rounded-xl p-3 text-center backdrop-blur-sm"
            >
              <stage.icon className={`w-5 h-5 ${stage.color} mx-auto mb-1.5`} />
              <div className="font-bold text-white text-xs">{stage.label}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-tight">{stage.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Name input + Start */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-card/60 border border-border rounded-2xl p-5 backdrop-blur-sm"
        >
          <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
            Enter Your Name to Begin
          </label>
          <input
            ref={nameInputRef}
            data-testid="input-player-name"
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleStart()}
            placeholder="Your name..."
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
          {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}

          <button
            data-testid="button-start-game"
            onClick={() => handleStart()}
            className="mt-3 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-3.5 rounded-xl text-base flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all glow-primary"
          >
            {selectedCategory
              ? `Train on ${CATEGORY_GROUPS.find(g => g.type === selectedCategory)?.label}`
              : "Start Training"
            }
            <ChevronRight className="w-5 h-5" />
          </button>

          <p className="text-center text-muted-foreground text-xs mt-3">
            {selectedCategory ? "You can change product after entering your name" : "Select a category above, or browse all products after entering your name"}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
