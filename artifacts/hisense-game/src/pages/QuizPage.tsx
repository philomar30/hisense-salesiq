import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Clock, Zap, ArrowRight } from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/gameData";
import { ProgressBar } from "@/components/ProgressBar";

interface QuizPageProps {
  playerName: string;
  onComplete: (score: number, total: number, points: number) => void;
  onAchievement: (id: string, name: string, icon: string) => void;
}

const QUESTION_TIME = 20;

export default function QuizPage({ playerName, onComplete, onAchievement }: QuizPageProps) {
  const questions = QUIZ_QUESTIONS;
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [streak, setStreak] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [achievements, setAchievements] = useState<string[]>([]);

  const question = questions[currentQ];

  const handleAnswer = useCallback((idx: number) => {
    if (answered) return;
    setSelectedAnswer(idx);
    setAnswered(true);
    setShowExplanation(true);

    const isCorrect = idx === question.correctIndex;
    const timeBonus = Math.floor(timeLeft * 5);
    const basePoints = isCorrect ? question.points : 0;
    const streakBonus = isCorrect && streak >= 2 ? 50 : 0;
    const earned = basePoints + timeBonus + streakBonus;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setScore(s => s + 1);
      setTotalPoints(p => p + earned);

      if (currentQ === 0 && !achievements.includes("first_blood")) {
        setAchievements(a => [...a, "first_blood"]);
        onAchievement("first_blood", "First Answer", "🎯");
      }
      if (newStreak === 3 && !achievements.includes("hot_streak")) {
        setAchievements(a => [...a, "hot_streak"]);
        onAchievement("hot_streak", "Hot Streak!", "🔥");
      }
      if (timeLeft >= 15 && !achievements.includes("quick_draw")) {
        setAchievements(a => [...a, "quick_draw"]);
        onAchievement("quick_draw", "Quick Draw!", "⚡");
      }
    } else {
      setStreak(0);
    }
  }, [answered, question, timeLeft, streak, currentQ, achievements, onAchievement]);

  useEffect(() => {
    if (answered) return;
    if (timeLeft <= 0) {
      handleAnswer(-1);
      return;
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, answered, handleAnswer]);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME);
    setAnswered(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  }, [currentQ]);

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      const finalScore = score + (selectedAnswer === question.correctIndex ? 1 : 0);
      const finalPoints = totalPoints;
      if (finalScore / questions.length >= 0.8) {
        onAchievement("expert", "Hisense Expert", "🏆");
      }
      onComplete(finalScore, questions.length, finalPoints);
    } else {
      setCurrentQ(q => q + 1);
    }
  };

  const timerColor = timeLeft > 10 ? "text-primary" : timeLeft > 5 ? "text-yellow-400" : "text-red-400";
  const timerBg = timeLeft > 10 ? "bg-primary/20" : timeLeft > 5 ? "bg-yellow-400/20" : "bg-red-400/20";

  return (
    <div className="min-h-screen grid-bg p-4 flex flex-col">
      {/* Header */}
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-muted-foreground text-sm">Player</div>
            <div className="font-bold text-white text-lg">{playerName}</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-black text-primary glow-text">{totalPoints}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Points</div>
          </div>
          <div className="text-right">
            <div className="text-muted-foreground text-sm">Score</div>
            <div className="font-bold text-white text-lg">{score}/{currentQ + (answered ? 1 : 0)}</div>
          </div>
        </div>

        <ProgressBar current={currentQ} total={questions.length} label={`Question ${currentQ + 1} of ${questions.length}`} />

        {streak >= 2 && (
          <div className="mt-2 flex items-center gap-1 justify-end">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-bold">{streak} Streak!</span>
          </div>
        )}
      </div>

      {/* Question card */}
      <div className="flex-1 flex items-center justify-center py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >
            {/* Category badge + timer */}
            <div className="flex items-center justify-between mb-4">
              <div className="bg-primary/10 border border-primary/30 rounded-full px-3 py-1 text-primary text-xs font-bold uppercase tracking-wider">
                {question.category}
              </div>
              <div className={`flex items-center gap-2 ${timerBg} rounded-full px-3 py-1`}>
                <Clock className={`w-4 h-4 ${timerColor}`} />
                <span className={`font-display font-bold ${timerColor}`}>{timeLeft}s</span>
              </div>
            </div>

            {/* Question */}
            <div className="bg-card/80 border border-border rounded-2xl p-6 mb-4 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-white leading-relaxed">{question.question}</h2>
              <div className="mt-2 text-xs text-primary font-semibold">+{question.points} pts base reward</div>
            </div>

            {/* Options */}
            <div className="grid gap-3">
              {question.options.map((opt, idx) => {
                let cls = "option-btn bg-card/60 border border-border text-white hover:border-primary/50";
                if (answered) {
                  if (idx === question.correctIndex) cls = "correct-answer border-2";
                  else if (idx === selectedAnswer && idx !== question.correctIndex) cls = "wrong-answer border-2";
                  else cls = "bg-card/30 border border-border/30 text-muted-foreground";
                }
                return (
                  <button
                    key={idx}
                    data-testid={`option-${idx}`}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                    className={`${cls} rounded-xl p-4 text-left flex items-center gap-3 transition-all w-full backdrop-blur-sm`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                      answered && idx === question.correctIndex ? "bg-green-500 text-white" :
                      answered && idx === selectedAnswer ? "bg-red-500 text-white" :
                      "bg-secondary text-muted-foreground"
                    }`}>
                      {answered && idx === question.correctIndex ? <CheckCircle className="w-5 h-5" /> :
                       answered && idx === selectedAnswer ? <XCircle className="w-5 h-5" /> :
                       String.fromCharCode(65 + idx)}
                    </div>
                    <span className="font-medium">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 rounded-xl p-4 border ${
                    selectedAnswer === question.correctIndex
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-red-500/10 border-red-500/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {selectedAnswer === question.correctIndex ? (
                      <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className={`font-bold mb-1 ${selectedAnswer === question.correctIndex ? "text-green-400" : "text-red-400"}`}>
                        {selectedAnswer === question.correctIndex ? "Correct!" : "Not quite..."}
                      </div>
                      <p className="text-sm text-muted-foreground">{question.explanation}</p>
                    </div>
                  </div>

                  <button
                    data-testid="button-next-question"
                    onClick={handleNext}
                    className="mt-4 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                  >
                    {currentQ + 1 >= questions.length ? "See Results" : "Next Question"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
