import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { PRODUCT_SPEC } from "@/data/gameData";

interface IntroPageProps {
  onStart: (name: string) => void;
}

const CATEGORIES = [
  { icon: "🧠", label: "HiSmart", desc: "PureView Door, Intelligent Hub, UV Treatment, ConnectLife" },
  { icon: "🌿", label: "HiFresh", desc: "My Fresh Choice, Cool Fresh Box, Anti-Bacterial Guard" },
  { icon: "✨", label: "HiStyle", desc: "Flat Door Design, Dark Stainless Steel, Metal Glide Drawers" },
  { icon: "🏡", label: "HiComfy", desc: "615L Capacity, Sliding Shelf, Cantilever Shelves" },
  { icon: "♻️", label: "HiEco", desc: "Door Alarm & energy-saving features" },
];

const STAGES = [
  { icon: BookOpen, label: "Feature Quiz", desc: "12 randomised questions across all 5 categories", color: "text-cyan-400" },
  { icon: Lightbulb, label: "Feature Explorer", desc: "Deep-dive all 16 features with promoter tips", color: "text-yellow-400" },
  { icon: Puzzle, label: "Matching Challenge", desc: "Match features to their customer benefits", color: "text-purple-400" },
];

export default function IntroPage({ onStart }: IntroPageProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleStart = () => {
    if (!name.trim()) {
      setError("Please enter your name to continue");
      return;
    }
    onStart(name.trim());
  };

  return (
    <div className="min-h-screen grid-bg flex items-start justify-center p-4 pt-8 pb-10 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Branding */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-4"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Promoter Training Program</span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-1 glow-text">HISENSE</h1>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">PureView Series</h2>
          <p className="text-muted-foreground font-semibold tracking-widest text-sm uppercase">See Inside, Think Ahead.</p>
        </div>

        {/* Animated fridge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center mb-6"
        >
          <div className="relative w-44 h-60">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-800 rounded-2xl border border-slate-600 shadow-2xl" />
            <div className="absolute inset-3 bg-gradient-to-b from-cyan-900/40 to-blue-900/60 rounded-xl border border-cyan-500/30 overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: "repeating-linear-gradient(0deg, rgba(0,175,240,0.5) 0px, transparent 1px, transparent 28px, rgba(0,175,240,0.5) 28px)",
              }} />
              <div className="absolute top-2 left-2 right-2 grid grid-cols-3 gap-1">
                {["🥛", "🧃", "🥚", "🥗", "🧀", "🍎"].map((item, i) => (
                  <div key={i} className="text-lg text-center">{item}</div>
                ))}
              </div>
              {/* Intelligent Hub screen */}
              <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 rounded-lg border border-cyan-500/40 p-1.5">
                <div className="text-xs text-cyan-400 font-bold text-center">📱 Intelligent Hub</div>
                <div className="text-xs text-center text-white/60">{PRODUCT_SPEC.totalCapacity} Total</div>
              </div>
            </div>
            <div className="absolute right-1 top-1/4 bottom-1/4 w-2 bg-gradient-to-b from-slate-500 to-slate-600 rounded-full" />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 h-3 bg-primary/25 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Category overview */}
        <div className="bg-card/50 border border-border rounded-2xl p-4 mb-5 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground text-center font-bold uppercase tracking-wider mb-3">What you'll be tested on</p>
          <div className="grid grid-cols-1 gap-1.5">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-start gap-3 py-1.5 px-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="text-xl shrink-0 mt-0.5">{cat.icon}</span>
                <div>
                  <span className="font-bold text-white text-sm">{cat.label}</span>
                  <span className="text-muted-foreground text-xs ml-2">{cat.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Stages */}
        <div className="grid grid-cols-3 gap-3 mb-5">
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

        {/* Name input */}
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
            Complete all 3 stages · Model {PRODUCT_SPEC.model} · {PRODUCT_SPEC.totalCapacity} Total Capacity
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
