import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Zap, Trophy, BookOpen } from "lucide-react";

interface IntroPageProps {
  onStart: (name: string) => void;
}

const stages = [
  { icon: BookOpen, label: "Feature Quiz", desc: "12 questions on PureView tech", color: "text-cyan-400" },
  { icon: Zap, label: "Feature Explorer", desc: "Deep dive into key features", color: "text-yellow-400" },
  { icon: Trophy, label: "Matching Challenge", desc: "Match features to benefits", color: "text-purple-400" },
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
    <div className="min-h-screen grid-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Promoter Training</span>
          </motion.div>

          <h1 className="font-display text-4xl md:text-6xl font-black text-white leading-tight mb-3 glow-text">
            HISENSE
          </h1>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
            PureView
          </h2>
          <p className="font-display text-xl text-muted-foreground font-semibold tracking-widest uppercase">
            Refrigerator Training Game
          </p>
        </div>

        {/* Fridge visual */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center mb-10"
        >
          <div className="relative w-48 h-64">
            {/* Fridge body */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-800 rounded-2xl border border-slate-600 shadow-2xl" />
            {/* Glass door effect */}
            <div className="absolute inset-3 bg-gradient-to-b from-cyan-900/40 to-blue-900/60 rounded-xl border border-cyan-500/30 backdrop-blur-sm overflow-hidden">
              {/* Grid lines for glass effect */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,175,240,0.3) 0px, transparent 1px, transparent 30px, rgba(0,175,240,0.3) 30px)',
              }} />
              {/* Food items visible */}
              <div className="absolute top-3 left-2 right-2 grid grid-cols-3 gap-1">
                {["🥛", "🧃", "🥚", "🥗", "🧀", "🍎"].map((item, i) => (
                  <div key={i} className="text-xl text-center">{item}</div>
                ))}
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/10 to-transparent" />
            </div>
            {/* Handle */}
            <div className="absolute right-1 top-1/4 bottom-1/4 w-2 bg-gradient-to-b from-slate-500 to-slate-600 rounded-full" />
            {/* Hisense logo */}
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-xs font-bold text-cyan-400 tracking-widest">HISENSE</span>
            </div>
            {/* Glow underneath */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-primary/30 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Stages */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-card/60 border border-border rounded-xl p-3 text-center backdrop-blur-sm"
            >
              <stage.icon className={`w-6 h-6 ${stage.color} mx-auto mb-2`} />
              <div className="font-bold text-white text-sm">{stage.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{stage.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Name input */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-card/60 border border-border rounded-2xl p-6 backdrop-blur-sm"
        >
          <label className="block text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
            Enter Your Name
          </label>
          <input
            data-testid="input-player-name"
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleStart()}
            placeholder="Your name..."
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-lg"
          />
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

          <button
            data-testid="button-start-game"
            onClick={handleStart}
            className="mt-4 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-4 rounded-xl text-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all glow-primary"
          >
            Start Training <ChevronRight className="w-5 h-5" />
          </button>

          <p className="text-center text-muted-foreground text-sm mt-4">
            Complete all 3 stages to become a certified Hisense PureView expert
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
