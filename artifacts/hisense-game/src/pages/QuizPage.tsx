import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Zap, ArrowRight } from "lucide-react";
import type { ProductConfig, QuizAnswerRecord } from "@/data/types";
import { ProgressBar } from "@/components/ProgressBar";
import { useLanguage } from "@/i18n/LanguageContext";
import { arabicQuizTranslations } from "@/i18n/arabicTranslations";

interface QuizPageProps {
  playerName: string;
  product: ProductConfig;
  onComplete: (score: number, total: number, points: number, answers: QuizAnswerRecord[]) => void;
  onAchievement: (id: string, name: string, icon: string) => void;
}

const QUESTION_TIME = 22;

export default function QuizPage({ playerName, product, onComplete, onAchievement }: QuizPageProps) {
  const { t, lang } = useLanguage();

  const questions = useMemo(() => {
    return [...product.quizQuestions].sort(() => Math.random() - 0.5).slice(0, Math.min(12, product.quizQuestions.length));
  }, [product]);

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
  const categoryColor = CATEGORIES.find(c => c.id === question?.category)?.color ?? "text-primary";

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
    setLastPointsEarned(null);
  }, [currentQ]);

  const handleNext = () => {
    const isLastQuestion = currentQ + 1 >= questions.length;
    const finalHistory = [...answerHistory];

    if (isLastQuestion) {
      const thisCorrect = selectedAnswer === question.correctIndex;
      const finalScore = thisCorrect ? score : score;
      if (score / questions.length >= 0.8) {
        onAchievement("expert", "Hisense Expert", "🏆");
      }
      onComplete(finalScore, questions.length, totalPoints, finalHistory);
    } else {
      setCurrentQ(q => q + 1);
    }
  };

  const timerPct = (timeLeft / QUESTION_TIME) * 100;
  const timerColor = timeLeft > 12 ? "text-primary" : timeLeft > 6 ? "text-yellow-400" : "text-red-400";
  const timerRingColor = timeLeft > 12 ? "stroke-primary" : timeLeft > 6 ? "stroke-yellow-400" : "stroke-red-400";

  const resultLabel = selectedAnswer === question?.correctIndex
    ? t("correct")
    : selectedAnswer === -1
    ? t("timesUp")
    : t("notQuite");

  return (
    <div className="min-h-screen grid-bg p-4 flex flex-col">
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-muted-foreground text-xs">{t("player")}</div>
            <div className="font-bold text-white">{playerName}</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-black text-primary glow-text">{totalPoints.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{t("points")}</div>
          </div>
          <div className={lang === "ar" ? "text-left" : "text-right"}>
            <div className="text-muted-foreground text-xs">{t("score")}</div>
            <div className="font-bold text-white">{score}/{currentQ + (answered ? 1 : 0)}</div>
          </div>
        </div>

        <ProgressBar
          current={currentQ + (answered ? 1 : 0)}
          total={questions.length}
          label={t("questionOf").replace("{current}", String(currentQ + 1)).replace("{total}", String(questions.length))}
        />

        {streak >= 2 && (
          <div className="mt-1 flex items-center gap-1 justify-end">
            <Zap className="w-3 h-3 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-bold">
              {t("streakBonus").replace("{streak}", String(streak))}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs font-bold ${categoryColor}`}>
                <span>{CATEGORIES.find(c => c.id === question?.category)?.icon}</span>
                {question?.category}
              </div>

              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3" className="stroke-secondary" />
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

            <div className="bg-card/80 border border-border rounded-2xl p-5 mb-4 backdrop-blur-sm">
              <h2 className="text-lg font-bold text-white leading-snug">{displayQuestion?.question}</h2>
              <div className="mt-2 text-xs text-muted-foreground">
                {t("baseReward").replace("{pts}", String(question?.points))}
                {timeLeft > 0 && !answered && (
                  <span className="ms-2">{t("timeBonus").replace("{pts}", String(QUESTION_TIME * 4))}</span>
                )}
              </div>
            </div>

            <div className="grid gap-2.5">
              {displayQuestion?.options.map((opt, idx) => {
                let cls = "option-btn bg-card/60 border border-border text-white hover:border-primary/50";
                if (answered) {
                  if (idx === question.correctIndex) cls = "correct-answer border-2";
                  else if (idx === selectedAnswer) cls = "wrong-answer border-2";
                  else cls = "bg-card/20 border border-border/30 text-muted-foreground";
                }
                return (
                  <button
                    key={idx}
                    data-testid={`option-${idx}`}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                    className={`${cls} rounded-xl p-3.5 text-start flex items-center gap-3 transition-all w-full backdrop-blur-sm`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      answered && idx === question.correctIndex ? "bg-green-500 text-white" :
                      answered && idx === selectedAnswer ? "bg-red-500 text-white" :
                      "bg-secondary text-muted-foreground"
                    }`}>
                      {answered && idx === question.correctIndex ? <CheckCircle className="w-4 h-4" /> :
                       answered && idx === selectedAnswer ? <XCircle className="w-4 h-4" /> :
                       String.fromCharCode(65 + idx)}
                    </div>
                    <span className="font-medium text-sm">{opt}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 rounded-xl p-4 border ${
                    selectedAnswer === question?.correctIndex
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-red-500/10 border-red-500/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {selectedAnswer === question?.correctIndex ? (
                      <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`font-bold text-sm ${selectedAnswer === question?.correctIndex ? "text-green-400" : "text-red-400"}`}>
                          {resultLabel}
                        </span>
                        {lastPointsEarned !== null && lastPointsEarned > 0 && (
                          <span className="text-xs bg-primary/20 text-primary rounded-full px-2 py-0.5 font-bold">
                            +{lastPointsEarned}pts
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{displayQuestion?.explanation}</p>
                    </div>
                  </div>

                  <button
                    data-testid="button-next-question"
                    onClick={handleNext}
                    className="mt-3 w-full bg-gradient-to-r from-primary to-cyan-400 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all text-sm"
                  >
                    {currentQ + 1 >= questions.length ? t("reviewAnswers") : t("nextQuestion")}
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
