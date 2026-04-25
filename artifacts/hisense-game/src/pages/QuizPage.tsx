import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, ArrowRight, Zap } from "lucide-react";
import type { ProductConfig, QuizAnswerRecord } from "@/data/types";
import { ProgressBar } from "@/components/ProgressBar";
import { useLanguage } from "@/i18n/LanguageContext";
import { arabicQuizTranslations } from "@/i18n/arabicTranslations";
import { useProductContent } from "@/hooks/useProductContent";

interface QuizPageProps {
  playerName: string;
  product: ProductConfig;
  onComplete: (score: number, total: number, points: number, answers: QuizAnswerRecord[]) => void;
  onAchievement: (id: string, name: string, icon: string) => void;
}

const QUESTION_TIME = 22;

const KAHOOT_SHAPES = ["▲", "◆", "●", "■"];
const KAHOOT_COLORS = ["kahoot-btn-0", "kahoot-btn-1", "kahoot-btn-2", "kahoot-btn-3"];
const KAHOOT_LABELS = ["A", "B", "C", "D"];

export default function QuizPage({ playerName, product, onComplete, onAchievement }: QuizPageProps) {
  const { t, lang } = useLanguage();
  const { questions: dbQuestions, loading: contentLoading } = useProductContent(product);

  const questions = useMemo(() => {
    if (dbQuestions.length === 0) return [];
    return [...dbQuestions].sort(() => Math.random() - 0.5).slice(0, Math.min(12, dbQuestions.length));
  }, [dbQuestions]);

  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [streak, setStreak] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [lastPointsEarned, setLastPointsEarned] = useState<number | null>(null);
  const [answerHistory, setAnswerHistory] = useState<QuizAnswerRecord[]>([]);

  const question = questions[currentQ];

  const arData = lang === "ar" ? arabicQuizTranslations[product.id]?.[question?.id] : null;
  const displayQuestion = arData
    ? { ...question, question: arData.questionAr, options: arData.optionsAr, explanation: arData.explanationAr }
    : question;

  const CATEGORIES = product.categoryMeta;

  const handleAnswer = useCallback((idx: number) => {
    if (answered) return;
    setSelectedAnswer(idx);
    setAnswered(true);
    setShowExplanation(true);

    const isCorrect = idx === question.correctIndex;
    const timeBonus = isCorrect ? Math.floor(timeLeft * 4) : 0;
    const streakBonus = isCorrect && streak >= 2 ? 50 : 0;
    const earned = isCorrect ? question.points + timeBonus + streakBonus : 0;
    const timeUsed = QUESTION_TIME - timeLeft;

    setLastPointsEarned(earned);
    setAnswerHistory(prev => [...prev, {
      question,
      answeredCorrectly: isCorrect,
      selectedIndex: idx,
      timeUsed,
    }]);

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
      if (timeLeft >= 17 && !achievements.includes("quick_draw")) {
        setAchievements(a => [...a, "quick_draw"]);
        onAchievement("quick_draw", "Quick Draw!", "⚡");
      }
    } else {
      setStreak(0);
    }
  }, [answered, question, timeLeft, streak, currentQ, achievements, onAchievement]);

  useEffect(() => {
    if (answered) return;
    if (timeLeft <= 0) { handleAnswer(-1); return; }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, answered, handleAnswer]);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME);
    setAnswered(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setLastPointsEarned(null);
  }, [currentQ]);

  const handleNext = () => {
    const isLastQuestion = currentQ + 1 >= questions.length;
    if (isLastQuestion) {
      if (score / questions.length >= 0.8) onAchievement("expert", "Hisense Expert", "🏆");
      onComplete(score, questions.length, totalPoints, answerHistory);
    } else {
      setCurrentQ(q => q + 1);
    }
  };

  const timerPct = (timeLeft / QUESTION_TIME) * 100;
  const timerColor =
    timeLeft > 12 ? "text-white" :
    timeLeft > 6 ? "text-yellow-300" : "text-red-300";
  const timerRingColor =
    timeLeft > 12 ? "stroke-white" :
    timeLeft > 6 ? "stroke-yellow-300" : "stroke-red-300";

  const isCorrectResult = selectedAnswer === question?.correctIndex;
  const isTimedOut = selectedAnswer === -1;
  const resultLabel = isCorrectResult ? t("correct") : isTimedOut ? t("timesUp") : t("notQuite");

  const getBtnClass = (idx: number) => {
    if (!answered) return `kahoot-btn ${KAHOOT_COLORS[idx]}`;
    if (idx === question.correctIndex) return `kahoot-btn kahoot-btn-correct`;
    if (idx === selectedAnswer) return `kahoot-btn kahoot-btn-wrong`;
    return `kahoot-btn kahoot-btn-dim ${KAHOOT_COLORS[idx]}`;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0E1F33" }}>

      {/* Top bar */}
      <div className="px-4 pt-4 pb-3 max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-black text-white">
              {playerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-bold text-white text-xs leading-none">{playerName}</div>
              <div className="text-white/50 text-xs leading-none mt-0.5">{t("score")}: {score}/{currentQ + (answered ? 1 : 0)}</div>
            </div>
          </div>

          <div className="text-center">
            <div className="font-display text-2xl font-black text-white leading-none">{totalPoints.toLocaleString()}</div>
            <div className="text-white/60 text-xs uppercase tracking-wider">{t("points")}</div>
          </div>

          {/* Timer ring */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3" stroke="rgba(255,255,255,0.15)" />
              <circle
                cx="18" cy="18" r="15" fill="none" strokeWidth="3"
                className={`${timerRingColor} transition-all duration-1000`}
                strokeDasharray={`${timerPct * 0.942} 94.2`}
                strokeLinecap="round"
              />
            </svg>
            <span className={`font-display font-black text-sm ${timerColor}`}>{timeLeft}</span>
          </div>
        </div>

        <ProgressBar
          current={currentQ + (answered ? 1 : 0)}
          total={questions.length}
          label={t("questionOf").replace("{current}", String(currentQ + 1)).replace("{total}", String(questions.length))}
        />

        {streak >= 2 && (
          <div className="mt-1.5 flex items-center gap-1 justify-center">
            <Zap className="w-3 h-3 text-yellow-300" />
            <span className="text-yellow-300 text-xs font-black">
              {t("streakBonus").replace("{streak}", String(streak))}
            </span>
          </div>
        )}
      </div>

      {/* Question area */}
      <div className="flex-1 flex flex-col px-4 max-w-2xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col flex-1"
          >
            {/* Category pill */}
            <div className="flex items-center justify-between mb-3">
              <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1 text-xs font-bold text-white/80">
                <span>{CATEGORIES.find(c => c.id === question?.category)?.icon}</span>
                {question?.category}
              </div>
              <div className="text-white/50 text-xs font-bold">
                {t("baseReward").replace("{pts}", String(question?.points))}
                {!answered && <span className="ms-1 text-yellow-300/80">{t("timeBonus").replace("{pts}", String(QUESTION_TIME * 4))}</span>}
              </div>
            </div>

            {/* Question card */}
            <div className="rounded-2xl p-5 mb-4" style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <h2 className="font-black text-xl leading-snug text-center" style={{ color: "#ffffff" }}>
                {displayQuestion?.question}
              </h2>
            </div>

            {/* Kahoot 2×2 answer grid */}
            <div className="grid grid-cols-2 gap-3 flex-1" style={{ minHeight: "220px" }}>
              {displayQuestion?.options.map((opt, idx) => (
                <button
                  key={idx}
                  data-testid={`option-${idx}`}
                  onClick={() => handleAnswer(idx)}
                  disabled={answered}
                  className={`${getBtnClass(idx)} w-full flex items-center gap-3 px-4 py-5 text-white font-black text-base transition-all`}
                  style={{ minHeight: "90px" }}
                >
                  <span className="text-2xl shrink-0 leading-none" aria-hidden="true">{KAHOOT_SHAPES[idx]}</span>
                  <span className="text-start leading-snug flex-1 text-sm font-bold">{opt}</span>
                  {answered && idx === question.correctIndex && (
                    <CheckCircle className="w-5 h-5 shrink-0 text-white" />
                  )}
                  {answered && idx === selectedAnswer && idx !== question.correctIndex && (
                    <XCircle className="w-5 h-5 shrink-0 text-white" />
                  )}
                </button>
              ))}
            </div>

            {/* Explanation panel */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`mt-4 rounded-2xl p-4 border ${
                    isCorrectResult
                      ? "bg-green-500/15 border-green-400/40"
                      : "bg-red-500/15 border-red-400/40"
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    {isCorrectResult ? (
                      <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`font-black text-sm ${isCorrectResult ? "text-green-300" : "text-red-300"}`}>
                          {resultLabel}
                        </span>
                        {lastPointsEarned !== null && lastPointsEarned > 0 && (
                          <span className="text-xs bg-white/15 text-white rounded-full px-2 py-0.5 font-black">
                            +{lastPointsEarned} pts
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/70 leading-relaxed">{displayQuestion?.explanation}</p>
                    </div>
                  </div>

                  <button
                    data-testid="button-next-question"
                    onClick={handleNext}
                    className="w-full font-black py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all text-sm"
                    style={{ backgroundColor: "#00D4B8", color: "#000" }}
                  >
                    {currentQ + 1 >= questions.length ? t("reviewAnswers") : t("nextQuestion")}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pb-4" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
