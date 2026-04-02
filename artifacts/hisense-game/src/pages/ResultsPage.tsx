import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Share2, Award, BookOpen } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { ACHIEVEMENTS, PRODUCT_SPEC } from "@/data/gameData";

interface ResultsPageProps {
  playerName: string;
  quizScore: number;
  quizTotal: number;
  totalPoints: number;
  achievements: string[];
  onRestart: () => void;
}

interface Rank {
  label: string;
  color: string;
  icon: string;
  msg: string;
}

function getRank(points: number): Rank {
  if (points >= 3000) return { label: "PureView Legend", color: "text-yellow-400", icon: "👑", msg: "Outstanding! You have exceptional product knowledge and are ready to confidently sell and demonstrate the PureView Series to any customer." };
  if (points >= 2200) return { label: "PureView Expert", color: "text-cyan-400", icon: "🏆", msg: "Excellent performance! You understand the PureView deeply. Lead with the HiSmart and HiFresh features — they create the most compelling moments with customers." };
  if (points >= 1600) return { label: "PureView Specialist", color: "text-purple-400", icon: "⭐", msg: "Great work! Review the UV Ice & Water, My Fresh Choice zone, and Intelligent Hub features — these are high-impact selling points that resonate with modern families." };
  if (points >= 1000) return { label: "PureView Trainee", color: "text-blue-400", icon: "🎓", msg: "Good start! Focus on the five category pillars — HiSmart, HiFresh, HiStyle, HiComfy, HiEco. Learn one feature from each before your next shift." };
  return { label: "Rookie Promoter", color: "text-gray-400", icon: "🌱", msg: "Keep going! Play through the Feature Explorer again and focus on the PureView Door, Intelligent Hub, and UV Treatment — they are the three biggest conversation starters." };
}

const KEY_SELLING_TIPS = [
  { icon: "👁️", feature: "PureView Door", tip: "Walk up to the fridge — watch SenseLight activate automatically. Ask: 'How often do you open your fridge just to look?'" },
  { icon: "📱", feature: "Intelligent Hub", tip: "Show the recipe screen on the 6.86\" display and contrast it with a phone screen. Large screens are more comfortable for cooking." },
  { icon: "💧", feature: "UV Ice & Water", tip: "Lead with the 99.9% bacteria stat. Ask: 'Would you like to know exactly how clean your family's drinking water is?'" },
  { icon: "🔄", feature: "My Fresh Choice", tip: "Emphasise flexibility — 129L that converts from -18°C to +5°C. Like having an extra fridge or freezer whenever you need it." },
  { icon: "🛡️", feature: "Anti-Bacterial Guard", tip: "Pair with UV Ice & Water for hygiene-focused customers. Together they make the strongest health case for the PureView." },
];

export default function ResultsPage({ playerName, quizScore, quizTotal, totalPoints, achievements, onRestart }: ResultsPageProps) {
  const [animatedPoints, setAnimatedPoints] = useState(0);
  const percentage = Math.round((quizScore / quizTotal) * 100);
  const rank = getRank(totalPoints);
  const earnedAchievements = ACHIEVEMENTS.filter(a => achievements.includes(a.id));

  useEffect(() => {
    let current = 0;
    const step = totalPoints / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= totalPoints) {
        setAnimatedPoints(totalPoints);
        clearInterval(timer);
      } else {
        setAnimatedPoints(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [totalPoints]);

  return (
    <div className="min-h-screen grid-bg p-4 pb-10">
      <div className="max-w-2xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.7 }}
          className="text-center mb-6"
        >
          <div className="text-5xl mb-3">{rank.icon}</div>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-3">
            <span className="text-primary text-sm font-bold uppercase tracking-wider">Training Complete!</span>
          </div>
          <h1 className="font-display text-3xl font-black text-white mb-1">Well Done, {playerName}!</h1>
          <p className={`font-display text-xl font-bold ${rank.color}`}>{rank.label}</p>
        </motion.div>

        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-primary/20 to-cyan-500/10 border border-primary/30 rounded-2xl p-6 mb-4 text-center"
        >
          <div className="font-display text-5xl font-black text-primary glow-text mb-1">
            {animatedPoints.toLocaleString()}
          </div>
          <div className="text-muted-foreground uppercase tracking-widest text-xs mb-4">Total Points</div>

          <StarRating score={totalPoints} total={3000} />

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{quizScore}/{quizTotal}</div>
              <div className="text-xs text-muted-foreground mt-0.5">Quiz Score</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{percentage}%</div>
              <div className="text-xs text-muted-foreground mt-0.5">Accuracy</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{earnedAchievements.length}</div>
              <div className="text-xs text-muted-foreground mt-0.5">Badges</div>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        {earnedAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-card/60 border border-border rounded-2xl p-5 mb-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-yellow-400" />
              <h3 className="font-bold text-white text-sm">Achievements Earned</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {earnedAchievements.map((ach, i) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.08, type: "spring" }}
                  className="bg-gradient-to-br from-yellow-400/10 to-amber-500/10 border border-yellow-400/30 rounded-xl p-2.5 text-center"
                >
                  <div className="text-2xl mb-1">{ach.icon}</div>
                  <div className="text-xs font-bold text-white leading-tight">{ach.name}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Rank feedback */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-4"
        >
          <p className="text-sm text-white/90 leading-relaxed">{rank.msg}</p>
          <div className="mt-3 text-xs text-muted-foreground">
            Model: <span className="text-primary font-bold">{PRODUCT_SPEC.model}</span> ·
            Total Capacity: <span className="text-primary font-bold">{PRODUCT_SPEC.totalCapacity}</span> ·
            Fridge: <span className="text-white">{PRODUCT_SPEC.fridgeCapacity}</span> ·
            Freezer: <span className="text-white">{PRODUCT_SPEC.freezerCapacity}</span> ·
            My Fresh Choice: <span className="text-white">{PRODUCT_SPEC.freshChoiceCapacity}</span>
          </div>
        </motion.div>

        {/* Key selling tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm">Key Selling Tips — Take These to the Floor</h3>
          </div>
          <div className="space-y-3">
            {KEY_SELLING_TIPS.map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xl shrink-0">{tip.icon}</span>
                <div>
                  <div className="text-xs font-bold text-primary mb-0.5">{tip.feature}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tip.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            data-testid="button-play-again"
            onClick={onRestart}
            className="flex-1 bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Play Again
          </button>
          <button
            data-testid="button-share-score"
            onClick={() => {
              const text = `I scored ${totalPoints.toLocaleString()} points as a "${rank.label}" in the Hisense PureView Promoter Training! Model: ${PRODUCT_SPEC.model} | ${PRODUCT_SPEC.totalCapacity} Total Capacity`;
              if (navigator.share) {
                navigator.share({ title: "Hisense PureView Training", text });
              } else {
                navigator.clipboard.writeText(text).then(() => alert("Score copied to clipboard!"));
              }
            }}
            className="bg-secondary border border-border text-white font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 hover:border-primary/50 transition-all"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center mt-6">
          <div className="font-display text-lg font-black text-primary tracking-widest">HISENSE</div>
          <div className="text-xs text-muted-foreground">PureView Series · {PRODUCT_SPEC.model} · "See Inside, Think Ahead."</div>
        </div>
      </div>
    </div>
  );
}
