import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Star, RefreshCw, Share2, Award } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { ACHIEVEMENTS } from "@/data/gameData";

interface ResultsPageProps {
  playerName: string;
  quizScore: number;
  quizTotal: number;
  totalPoints: number;
  achievements: string[];
  onRestart: () => void;
}

export default function ResultsPage({
  playerName,
  quizScore,
  quizTotal,
  totalPoints,
  achievements,
  onRestart,
}: ResultsPageProps) {
  const [animatedPoints, setAnimatedPoints] = useState(0);
  const percentage = Math.round((quizScore / quizTotal) * 100);

  let rank = "Rookie Promoter";
  let rankColor = "text-gray-400";
  if (totalPoints >= 2500) { rank = "PureView Legend"; rankColor = "text-yellow-400"; }
  else if (totalPoints >= 2000) { rank = "PureView Expert"; rankColor = "text-cyan-400"; }
  else if (totalPoints >= 1500) { rank = "PureView Specialist"; rankColor = "text-purple-400"; }
  else if (totalPoints >= 1000) { rank = "PureView Trainee"; rankColor = "text-blue-400"; }

  useEffect(() => {
    let start = 0;
    const step = totalPoints / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= totalPoints) {
        setAnimatedPoints(totalPoints);
        clearInterval(timer);
      } else {
        setAnimatedPoints(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [totalPoints]);

  const earnedAchievements = ACHIEVEMENTS.filter(a => achievements.includes(a.id));

  return (
    <div className="min-h-screen grid-bg p-4 pb-8 flex items-center justify-center">
      <div className="max-w-2xl mx-auto w-full">
        {/* Congrats header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">🎓</div>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-primary text-sm font-bold uppercase tracking-wider">Training Complete!</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-black text-white mb-2">
            Well Done, {playerName}!
          </h1>
          <p className={`font-display text-xl font-bold ${rankColor}`}>{rank}</p>
        </motion.div>

        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-primary/20 to-cyan-500/10 border border-primary/30 rounded-2xl p-6 mb-6 text-center"
        >
          <div className="font-display text-6xl font-black text-primary glow-text mb-2">
            {animatedPoints.toLocaleString()}
          </div>
          <div className="text-muted-foreground uppercase tracking-widest text-sm mb-4">Total Points</div>

          <StarRating score={totalPoints} total={3000} />

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{quizScore}/{quizTotal}</div>
              <div className="text-xs text-muted-foreground">Quiz Score</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{percentage}%</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{earnedAchievements.length}</div>
              <div className="text-xs text-muted-foreground">Badges</div>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        {earnedAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card/60 border border-border rounded-2xl p-5 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-400" />
              <h3 className="font-bold text-white">Achievements Earned</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {earnedAchievements.map((ach, i) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                  className="bg-gradient-to-br from-yellow-400/10 to-amber-500/10 border border-yellow-400/30 rounded-xl p-3 text-center"
                >
                  <div className="text-3xl mb-1">{ach.icon}</div>
                  <div className="text-xs font-bold text-white">{ach.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{ach.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Performance message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-white">Your Training Summary</h3>
          </div>
          {percentage >= 80 ? (
            <p className="text-green-400 text-sm leading-relaxed">
              Excellent work! You have a strong understanding of the Hisense PureView refrigerator. You're ready to confidently sell and demonstrate this product to customers. Remember to lead with customer benefits, not just technical features!
            </p>
          ) : percentage >= 60 ? (
            <p className="text-yellow-400 text-sm leading-relaxed">
              Good effort! You have a solid foundation. Review the Feature Explorer content again — especially focus on Multi-Air Flow, PureView Glass, and No Frost technology. Practice explaining benefits in simple terms to customers.
            </p>
          ) : (
            <p className="text-orange-400 text-sm leading-relaxed">
              Keep learning! The PureView has amazing features that customers love. Try playing again and spend time in the Feature Explorer. The more you know the features and their benefits, the more confident and effective you'll be on the sales floor.
            </p>
          )}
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
              if (navigator.share) {
                navigator.share({
                  title: "Hisense PureView Training",
                  text: `I scored ${totalPoints} points and earned the rank of "${rank}" in the Hisense PureView Promoter Training!`,
                });
              } else {
                const text = `I scored ${totalPoints} points in the Hisense PureView Promoter Training! Rank: ${rank}`;
                navigator.clipboard.writeText(text).then(() => alert("Score copied to clipboard!"));
              }
            }}
            className="bg-secondary border border-border text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:border-primary/50 transition-all"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Hisense branding */}
        <div className="text-center mt-8">
          <div className="font-display text-lg font-black text-primary tracking-widest">HISENSE</div>
          <div className="text-xs text-muted-foreground">PureView Refrigerator • Promoter Training Program</div>
        </div>
      </div>
    </div>
  );
}
