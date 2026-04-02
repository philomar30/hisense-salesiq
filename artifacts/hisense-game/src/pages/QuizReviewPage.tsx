import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, ChevronRight } from "lucide-react";
import type { ProductConfig } from "@/data/types";
import type { QuizAnswerRecord } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { arabicQuizTranslations } from "@/i18n/arabicTranslations";

interface QuizReviewPageProps {
  playerName: string;
  product: ProductConfig;
  answers: QuizAnswerRecord[];
  totalPoints: number;
  onContinue: () => void;
}

const CERT_TIERS = [
  { min: 3000, labelKey: "certPlatinum" as const, icon: "💎", color: "text-cyan-300", bg: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-400/40" },
  { min: 2200, labelKey: "certGold" as const,     icon: "🥇", color: "text-yellow-400", bg: "from-yellow-500/20 to-amber-500/20", border: "border-yellow-400/40" },
  { min: 1600, labelKey: "certSilver" as const,   icon: "🥈", color: "text-slate-300", bg: "from-slate-400/20 to-gray-500/20", border: "border-slate-300/40" },
  { min: 1000, labelKey: "certBronze" as const,   icon: "🥉", color: "text-amber-600", bg: "from-amber-700/20 to-orange-600/20", border: "border-amber-600/40" },
  { min: 0,    labelKey: "certTrainee" as const,  icon: "📋", color: "text-muted-foreground", bg: "from-secondary/20 to-secondary/10", border: "border-border" },
];

function getCert(points: number) {
  return CERT_TIERS.find(t => points >= t.min) ?? CERT_TIERS[CERT_TIERS.length - 1];
}

export default function QuizReviewPage({ playerName, product, answers, totalPoints, onContinue }: QuizReviewPageProps) {
  const { t, lang } = useLanguage();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const correct = answers.filter(a => a.answeredCorrectly).length;
  const pct = Math.round((correct / answers.length) * 100);
  const cert = getCert(totalPoints);

  const categoryMap: Record<string, { correct: number; total: number }> = {};
  answers.forEach(a => {
    const cat = a.question.category;
    if (!categoryMap[cat]) categoryMap[cat] = { correct: 0, total: 0 };
    categoryMap[cat].total++;
    if (a.answeredCorrectly) categoryMap[cat].correct++;
  });

  const getMastery = (correct: number, total: number) => {
    const pct = total === 0 ? 0 : (correct / total) * 100;
    if (pct >= 80) return { label: t("mastered"), color: "text-green-400", bg: "bg-green-400" };
    if (pct >= 60) return { label: t("developing"), color: "text-yellow-400", bg: "bg-yellow-400" };
    return { label: t("needsWork"), color: "text-red-400", bg: "bg-red-400" };
  };

  const getArData = (qid: number) => lang === "ar" ? arabicQuizTranslations[product.id]?.[qid] : null;

  return (
    <div className="min-h-screen grid-bg p-4 pb-10">
      <div className="max-w-2xl mx-auto">

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6 pt-2">
          <div className="text-5xl mb-3">{cert.icon}</div>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-3">
            <span className="text-primary text-sm font-bold uppercase tracking-wider">{t("quizComplete")}</span>
          </div>
          <h1 className="font-display text-2xl font-black text-white mb-1">{correct}/{answers.length} {t("correctAnswers")}, {playerName}</h1>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r ${cert.bg} border ${cert.border} mt-1`}>
            <span className={`font-display font-black text-sm ${cert.color}`}>{cert.icon} {t(cert.labelKey)}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-5"
        >
          <div className="bg-card/60 border border-border rounded-2xl p-4 text-center">
            <div className="font-display text-3xl font-black text-white">{pct}%</div>
            <div className="text-xs text-muted-foreground mt-1">{t("accuracy")}</div>
          </div>
          <div className="bg-card/60 border border-primary/30 rounded-2xl p-4 text-center">
            <div className="font-display text-3xl font-black text-primary">{totalPoints.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mt-1">{t("pointsSoFar")}</div>
          </div>
          <div className="bg-card/60 border border-border rounded-2xl p-4 text-center">
            <div className="font-display text-3xl font-black text-green-400">{correct}</div>
            <div className="text-xs text-muted-foreground mt-1">{t("correctAnswers")}</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-5"
        >
          <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
            <span>📊</span> {t("categoryMastery")}
          </h3>
          <div className="space-y-3">
            {Object.entries(categoryMap).map(([cat, { correct, total }]) => {
              const mastery = getMastery(correct, total);
              const catMeta = product.categoryMeta.find(c => c.id === cat);
              const barPct = total === 0 ? 0 : (correct / total) * 100;
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{catMeta?.icon ?? "📌"}</span>
                      <span className="text-sm font-bold text-white">{cat}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{correct}/{total}</span>
                      <span className={`text-xs font-bold ${mastery.color}`}>{mastery.label}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barPct}%` }}
                      transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                      className={`h-full rounded-full ${mastery.bg}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {Object.entries(categoryMap).some(([, r]) => r.total > 0 && r.correct / r.total < 0.6) && (
            <div className="mt-4 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
              <p className="text-xs text-amber-300 font-bold mb-1">{t("focusAreas")}</p>
              <p className="text-xs text-muted-foreground">
                {Object.entries(categoryMap)
                  .filter(([, r]) => r.total > 0 && r.correct / r.total < 0.6)
                  .map(([cat]) => cat)
                  .join(", ")} — {t("focusAreasHint")}
              </p>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-5"
        >
          <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
            <span>📝</span> {t("answerReview")}
            <span className="ms-auto text-xs text-muted-foreground">{t("tapToSeeDetails")}</span>
          </h3>

          <div className="grid grid-cols-6 gap-1.5 mb-4">
            {answers.map((a, i) => (
              <button
                key={i}
                onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                className={`rounded-lg p-2 flex flex-col items-center gap-1 border transition-all ${
                  a.answeredCorrectly
                    ? "bg-green-500/10 border-green-500/30 hover:border-green-400/60"
                    : "bg-red-500/10 border-red-500/30 hover:border-red-400/60"
                } ${expandedIdx === i ? "ring-2 ring-primary" : ""}`}
              >
                <span className="text-xs font-bold text-muted-foreground">Q{i + 1}</span>
                {a.answeredCorrectly
                  ? <CheckCircle className="w-4 h-4 text-green-400" />
                  : <XCircle className="w-4 h-4 text-red-400" />
                }
              </button>
            ))}
          </div>

          {expandedIdx !== null && (() => {
            const a = answers[expandedIdx];
            const arData = getArData(a.question.id);
            const displayQ = arData ? a.question.question.length > 0 ? arData.questionAr : a.question.question : a.question.question;
            const displayOptions = arData ? arData.optionsAr : a.question.options;
            const displayExplanation = arData ? arData.explanationAr : a.question.explanation;
            return (
              <motion.div
                key={expandedIdx}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className={`rounded-xl p-4 border ${
                  a.answeredCorrectly ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"
                }`}
              >
                <div className="flex items-start gap-2 mb-3">
                  {a.answeredCorrectly
                    ? <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    : <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  }
                  <div>
                    <span className={`text-xs font-bold ${a.answeredCorrectly ? "text-green-400" : "text-red-400"}`}>
                      Q{expandedIdx + 1} — {a.question.category}
                    </span>
                    <p className="text-sm text-white font-medium mt-1 leading-snug">{arData ? arData.questionAr : a.question.question}</p>
                  </div>
                </div>

                {!a.answeredCorrectly && (
                  <div className="space-y-1.5 mb-3">
                    {a.selectedIndex >= 0 && (
                      <div className="flex items-center gap-2 text-xs">
                        <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="text-red-300">{t("youAnswered")} {displayOptions[a.selectedIndex]}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      <span className="text-green-300">{t("correctAnswer")} {displayOptions[a.question.correctIndex]}</span>
                    </div>
                  </div>
                )}

                <div className="bg-black/20 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">{displayExplanation}</p>
                </div>
              </motion.div>
            );
          })()}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          data-testid="button-continue-to-explorer"
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all text-base"
        >
          {t("continueToExplorer")} <ChevronRight className="w-5 h-5" />
        </motion.button>
        <p className="text-center text-xs text-muted-foreground mt-3">{t("explorerUnlockHint")}</p>
      </div>
    </div>
  );
}
