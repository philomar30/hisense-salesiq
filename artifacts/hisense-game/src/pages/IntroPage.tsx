import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { PRODUCT_SPEC } from "@/data/gameData";
import { loadAllScores } from "@/utils/scoreTracker";

const heroImg = `${import.meta.env.BASE_URL}pureview_hero.jpg`;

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
  { icon: BookOpen, label: "Feature Quiz", desc: "12 questions across 5 categories", color: "text-cyan-400" },
  { icon: Lightbulb, label: "Feature Explorer", desc: "All 16 features with promoter tips", color: "text-yellow-400" },
  { icon: Puzzle, label: "Matching Challenge", desc: "Match features to their benefits", color: "text-purple-400" },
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

      {/* ── Official Hero Image ── */}
      <div className="w-full relative">
        <img
          src={heroImg}
          alt="Hisense PureView Series – See Inside. Think Ahead."
          className="w-full object-cover"
          style={{ maxHeight: "340px", objectPosition: "center center" }}
        />
        {/* Dark gradient overlay at bottom so text flows into the page */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Branding badge top-left */}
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

        {/* Spec pills — bottom-right of image */}
        <div className="absolute bottom-4 right-4 flex flex-wrap gap-1.5 justify-end">
          {[
            { label: "Total", value: PRODUCT_SPEC.totalCapacity },
            { label: "Fridge", value: PRODUCT_SPEC.fridgeCapacity },
            { label: "Freezer", value: PRODUCT_SPEC.freezerCapacity },
            { label: "My Fresh", value: PRODUCT_SPEC.freshChoiceCapacity },
          ].map(spec => (
            <div key={spec.label} className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-lg px-2.5 py-1 text-center">
              <div className="font-display text-xs font-black text-primary">{spec.value}</div>
              <div className="text-xs text-white/70">{spec.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Page content below image ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-2xl px-4 -mt-2"
      >
        {/* Headline */}
        <div className="text-center mb-5">
          <h1 className="font-display text-4xl font-black text-white leading-tight mb-1 glow-text">HISENSE</h1>
          <h2 className="font-display text-2xl font-bold text-primary mb-1">PureView Series Training</h2>
          <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
            Model {PRODUCT_SPEC.model} · 615L Total Capacity
          </p>
          {previousScores.length > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              {previousScores.length} promoter{previousScores.length !== 1 ? "s" : ""} trained so far
            </p>
          )}
        </div>

        {/* Category overview */}
        <div className="bg-card/50 border border-border rounded-2xl p-4 mb-4 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground text-center font-bold uppercase tracking-wider mb-3">What you'll be trained on</p>
          <div className="grid grid-cols-1 gap-1">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-start gap-3 py-1 px-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="text-lg shrink-0">{cat.icon}</span>
                <div>
                  <span className="font-bold text-white text-sm">{cat.label}</span>
                  <span className="text-muted-foreground text-xs ml-2">{cat.desc}</span>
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
            Your score will be saved for the Excel report on completion
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
