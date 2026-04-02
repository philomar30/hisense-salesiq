import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { loadAllScores } from "@/utils/scoreTracker";
import { ALL_PRODUCTS } from "@/data/productRegistry";

const heroImg = `${import.meta.env.BASE_URL}pureview_hero.jpg`;

interface IntroPageProps {
  onStart: (name: string) => void;
}

const STAGES = [
  { icon: BookOpen, label: "Feature Quiz", desc: "12 timed product questions", color: "text-cyan-400" },
  { icon: Lightbulb, label: "Feature Explorer", desc: "Deep-dive with promoter tips", color: "text-yellow-400" },
  { icon: Puzzle, label: "Matching Challenge", desc: "Match features to benefits", color: "text-purple-400" },
];

const PRODUCT_GROUPS = [
  {
    label: "Refrigerators",
    icon: "❄️",
    products: ALL_PRODUCTS.filter(p => p.type === "fridge"),
    color: "text-cyan-400",
  },
  {
    label: "Washing Machines",
    icon: "🫧",
    products: ALL_PRODUCTS.filter(p => p.type === "washer"),
    color: "text-blue-400",
  },
  {
    label: "Washer Dryers",
    icon: "💨",
    products: ALL_PRODUCTS.filter(p => p.type === "washer-dryer"),
    color: "text-rose-400",
  },
];

export default function IntroPage({ onStart }: IntroPageProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const previousScores = loadAllScores();

  const handleStart = () => {
    if (!name.trim()) {
      setError("Please enter your name to continue");
      return;
    }
    onStart(name.trim());
  };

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

        {/* Product count pills */}
        <div className="absolute bottom-4 right-4 flex flex-wrap gap-1.5 justify-end">
          {PRODUCT_GROUPS.map(g => g.products.length > 0 && (
            <div key={g.label} className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-lg px-2.5 py-1 text-center">
              <div className="font-display text-xs font-black text-primary">{g.products.length}</div>
              <div className="text-xs text-white/70">{g.label}</div>
            </div>
          ))}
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

        {/* Product overview */}
        <div className="bg-card/50 border border-border rounded-2xl p-4 mb-4 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground text-center font-bold uppercase tracking-wider mb-3">Products you can train on</p>
          <div className="space-y-3">
            {PRODUCT_GROUPS.map((g, gi) => g.products.length > 0 && (
              <motion.div
                key={g.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + gi * 0.07 }}
              >
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${g.color}`}>
                  {g.icon} {g.label}
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {g.products.map(p => (
                    <div key={p.id} className="flex items-center gap-2 py-0.5 px-2">
                      <span className="text-sm">{p.icon}</span>
                      <span className="text-white text-xs font-medium">{p.name}</span>
                      <span className="text-muted-foreground text-xs">({p.model})</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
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
            onClick={handleStart}
            className="mt-3 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-3.5 rounded-xl text-base flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all glow-primary"
          >
            Start Training <ChevronRight className="w-5 h-5" />
          </button>

          <p className="text-center text-muted-foreground text-xs mt-3">
            Choose your product after entering your name · Score saved to Excel report
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
