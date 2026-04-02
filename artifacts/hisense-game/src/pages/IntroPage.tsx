import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen, Lightbulb, Puzzle } from "lucide-react";
import { PRODUCT_SPEC } from "@/data/gameData";
import { loadAllScores } from "@/utils/scoreTracker";
const fridgeImg = `${import.meta.env.BASE_URL}hisense_pureview_fridge.png`;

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
    <div className="min-h-screen grid-bg flex items-start justify-center p-4 pt-6 pb-10 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Hero section — branding + fridge image side by side */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
          {/* Fridge product image */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative shrink-0"
          >
            <div className="relative w-48 md:w-56">
              <img
                src={fridgeImg}
                alt="Hisense PureView Series Refrigerator"
                className="w-full rounded-2xl shadow-2xl border border-white/10 object-cover"
                style={{ maxHeight: "320px", objectPosition: "center top" }}
              />
              {/* Glow beneath */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-primary/30 blur-xl rounded-full" />
              {/* Badge overlay */}
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm border border-primary/40 rounded-lg px-2 py-1">
                <div className="text-primary text-xs font-bold font-display tracking-wider">{PRODUCT_SPEC.model}</div>
                <div className="text-white/70 text-xs">{PRODUCT_SPEC.totalCapacity}</div>
              </div>
            </div>
          </motion.div>

          {/* Branding */}
          <div className="text-center md:text-left flex-1">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-3 py-1 mb-3"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">Promoter Training Program</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl font-black text-white leading-tight mb-1 glow-text">HISENSE</h1>
            <h2 className="font-display text-3xl font-bold text-primary mb-1">PureView Series</h2>
            <p className="text-muted-foreground text-sm font-semibold tracking-widest uppercase mb-4">See Inside, Think Ahead.</p>

            {/* Spec pills */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {[
                { label: "Total", value: PRODUCT_SPEC.totalCapacity },
                { label: "Fridge", value: PRODUCT_SPEC.fridgeCapacity },
                { label: "Freezer", value: PRODUCT_SPEC.freezerCapacity },
                { label: "My Fresh", value: PRODUCT_SPEC.freshChoiceCapacity },
              ].map(spec => (
                <div key={spec.label} className="bg-secondary/60 border border-border rounded-lg px-3 py-1.5 text-center">
                  <div className="font-display text-sm font-black text-primary">{spec.value}</div>
                  <div className="text-xs text-muted-foreground">{spec.label}</div>
                </div>
              ))}
            </div>

            {previousScores.length > 0 && (
              <div className="mt-3 text-xs text-muted-foreground">
                {previousScores.length} promoter{previousScores.length !== 1 ? "s" : ""} trained so far
              </div>
            )}
          </div>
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
