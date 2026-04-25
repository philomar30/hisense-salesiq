import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Share2, Award, BookOpen, Download, Users, Trash2 } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { loadAllScores, downloadExcel, clearAllScores, type ScoreEntry } from "@/utils/scoreTracker";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";

interface ResultsPageProps {
  playerName: string;
  product: ProductConfig;
  quizScore: number;
  quizTotal: number;
  totalPoints: number;
  achievements: string[];
  onSaveScore: (finalPoints: number, finalAchievements: string[]) => void;
  onRestart: () => void;
}

const CERT_TIERS = [
  { min: 3000, labelKey: "certPlatinum" as const, icon: "💎", color: "text-cyan-300", bg: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-400/40", leaderColor: "text-cyan-300" },
  { min: 2200, labelKey: "certGold" as const,     icon: "🥇", color: "text-yellow-400", bg: "from-yellow-500/20 to-amber-500/20", border: "border-yellow-400/40", leaderColor: "text-yellow-400" },
  { min: 1600, labelKey: "certSilver" as const,   icon: "🥈", color: "text-slate-300", bg: "from-slate-400/20 to-gray-500/20", border: "border-slate-300/40", leaderColor: "text-slate-300" },
  { min: 1000, labelKey: "certBronze" as const,   icon: "🥉", color: "text-amber-600", bg: "from-amber-700/20 to-orange-600/20", border: "border-amber-600/40", leaderColor: "text-amber-500" },
  { min: 0,    labelKey: "certTrainee" as const,  icon: "📋", color: "text-muted-foreground", bg: "from-secondary/20 to-secondary/10", border: "border-border", leaderColor: "text-muted-foreground" },
];

function getCert(points: number) {
  return CERT_TIERS.find(t => points >= t.min) ?? CERT_TIERS[CERT_TIERS.length - 1];
}

interface Rank { label: string; color: string; icon: string; msg: string }

function getRank(points: number, productName: string): Rank {
  if (points >= 3000) return { label: `${productName} Legend`, color: "text-yellow-400", icon: "👑", msg: `Outstanding! You have exceptional product knowledge and are ready to confidently sell and demonstrate the ${productName} to any customer.` };
  if (points >= 2200) return { label: `${productName} Expert`, color: "text-cyan-400", icon: "🏆", msg: `Excellent performance! You deeply understand the ${productName}. Review the key selling tips below and take your confidence to the showroom floor.` };
  if (points >= 1600) return { label: `${productName} Specialist`, color: "text-purple-400", icon: "⭐", msg: `Great work! You have a solid understanding of the ${productName}. Focus on the highest-impact features that resonate most with customers.` };
  if (points >= 1000) return { label: `${productName} Trainee`, color: "text-blue-400", icon: "🎓", msg: `Good start! Review the product categories again and focus on the top 3–5 features that create the strongest customer moments.` };
  return { label: "Rookie Promoter", color: "text-gray-400", icon: "🌱", msg: `Keep going! Play through the Feature Explorer once more and focus on the product's key selling points.` };
}

function RankIcon({ rank }: { rank: string }) {
  if (rank.includes("Platinum")) return <span className="text-xs font-bold text-cyan-300">{rank}</span>;
  if (rank.includes("Gold")) return <span className="text-xs font-bold text-yellow-400">{rank}</span>;
  if (rank.includes("Silver")) return <span className="text-xs font-bold text-slate-300">{rank}</span>;
  if (rank.includes("Bronze")) return <span className="text-xs font-bold text-amber-500">{rank}</span>;
  return <span className="text-xs font-bold text-gray-400">{rank}</span>;
}

const PODIUM_CONFIG = {
  1: { color: "#FFD700", bg: "rgba(255,215,0,0.12)", border: "rgba(255,215,0,0.35)", height: 68, crown: "👑" },
  2: { color: "#CBD5E1", bg: "rgba(203,213,225,0.10)", border: "rgba(203,213,225,0.25)", height: 48, crown: "🥈" },
  3: { color: "#D97706", bg: "rgba(217,119,6,0.10)",  border: "rgba(217,119,6,0.25)",  height: 38, crown: "🥉" },
} as const;

function PodiumSlot({ entry, rank, isSelf, avg }: { entry: ScoreEntry; rank: 1 | 2 | 3; isSelf: boolean; avg: number }) {
  const cfg = PODIUM_CONFIG[rank];
  const trend = entry.totalPoints >= avg ? "up" : "down";
  const initials = entry.playerName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
  return (
    <div className={`flex flex-col items-center gap-1 flex-1 ${rank === 1 ? "order-2 -mb-0" : rank === 2 ? "order-1" : "order-3"}`} style={{ minWidth: 0 }}>
      <div className="text-base mb-0.5">{cfg.crown}</div>
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black border-2"
        style={{ backgroundColor: cfg.bg, borderColor: cfg.border, color: cfg.color, boxShadow: isSelf ? `0 0 0 2px ${cfg.color}60` : "none" }}>
        {initials}
      </div>
      <p className="font-bold text-xs text-white text-center truncate w-full px-1">{entry.playerName.split(" ")[0]}</p>
      <p className="font-black text-xs" style={{ color: cfg.color }}>{entry.totalPoints.toLocaleString()}</p>
      <span className={`text-xs font-bold ${trend === "up" ? "text-green-400" : "text-red-400"}`}>{trend === "up" ? "↑" : "↓"} vs avg</span>
      <div className="w-full rounded-t-lg flex items-center justify-center font-black text-base"
        style={{ height: cfg.height, backgroundColor: cfg.bg, border: `1px solid ${cfg.border}`, borderBottom: "none", color: cfg.color }}>
        {rank}
      </div>
    </div>
  );
}

export default function ResultsPage({
  playerName,
  product,
  quizScore,
  quizTotal,
  totalPoints,
  achievements,
  onSaveScore,
  onRestart,
}: ResultsPageProps) {
  const { t } = useLanguage();
  const [animatedPoints, setAnimatedPoints] = useState(0);
  const [allScores, setAllScores] = useState<ScoreEntry[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const savedRef = useRef(false);

  const percentage = Math.round((quizScore / Math.max(quizTotal, 1)) * 100);
  const rank = getRank(totalPoints, product.seriesName);
  const cert = getCert(totalPoints);
  const earnedAchievements = product.achievements.filter(a => achievements.includes(a.id));

  useEffect(() => {
    if (!savedRef.current) {
      savedRef.current = true;
      onSaveScore(totalPoints, achievements);
      setScoreSaved(true);
      setAllScores(loadAllScores());
    }
  }, []); // eslint-disable-line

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

  const handleDownloadExcel = () => {
    const scores = loadAllScores();
    downloadExcel(scores);
  };

  const handleClearScores = () => {
    if (confirm(t("confirmClearScores"))) {
      clearAllScores();
      setAllScores([]);
    }
  };

  const sortedScores = [...allScores].sort((a, b) => b.totalPoints - a.totalPoints);

  return (
    <div className="min-h-screen grid-bg p-4 pb-10">
      <div className="max-w-2xl mx-auto">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.7 }}
          className="text-center mb-6"
        >
          <div className="text-5xl mb-3">{cert.icon}</div>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-3">
            <span className="text-primary text-sm font-bold uppercase tracking-wider">{t("trainingComplete")}</span>
          </div>
          <h1 className="font-display text-3xl font-black text-white mb-2">{t("wellDone")}, {playerName}!</h1>
          <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-gradient-to-r ${cert.bg} border ${cert.border} mb-2`}>
            <span className={`font-display font-black text-lg ${cert.color}`}>{cert.icon} {t(cert.labelKey)}</span>
          </div>
          <p className={`font-display text-sm font-bold ${rank.color}`}>{rank.label}</p>
          <p className="text-xs text-muted-foreground mt-1">{product.name} · {product.model}</p>
          {scoreSaved && (
            <p className="text-xs text-muted-foreground mt-0.5">✓ Score saved</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-violet-600/20 to-purple-900/20 border border-violet-500/30 rounded-2xl p-6 mb-4 text-center"
        >
          <div className="font-display text-5xl font-black text-primary glow-text mb-1">
            {animatedPoints.toLocaleString()}
          </div>
          <div className="text-muted-foreground uppercase tracking-widest text-xs mb-4">{t("totalPoints")}</div>
          <StarRating score={totalPoints} total={3000} />
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{quizScore}/{quizTotal}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{t("quizScore")}</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{percentage}%</div>
              <div className="text-xs text-muted-foreground mt-0.5">{t("accuracy")}</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3">
              <div className="font-display text-2xl font-black text-white">{earnedAchievements.length}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{t("badges")}</div>
            </div>
          </div>
        </motion.div>

        {earnedAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-card/60 border border-border rounded-2xl p-5 mb-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-yellow-400" />
              <h3 className="font-bold text-white text-sm">{t("achievementsEarned")}</h3>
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-4"
        >
          <p className="text-sm text-white/90 leading-relaxed">{rank.msg}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {product.specHighlights.map(s => (
              <span key={s.label} className="text-xs text-muted-foreground">
                {s.label}: <span className="text-primary font-bold">{s.value}</span>
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card/60 border border-primary/20 rounded-2xl p-5 mb-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-bold text-white text-sm">{t("promoterLeaderboard")}</h3>
              {allScores.length > 0 && (
                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
                  {allScores.length}
                </span>
              )}
            </div>
            <button onClick={() => setShowLeaderboard(v => !v)} className="text-xs text-primary hover:text-cyan-300 transition-colors">
              {showLeaderboard ? "▲" : "▼"}
            </button>
          </div>

          {sortedScores.length > 0 ? (
            <>
              {/* Podium — top 3 */}
              {sortedScores.length >= 2 && (
                <div className="flex items-end justify-center gap-3 mb-5 pt-2">
                  {/* #2 */}
                  {sortedScores[1] && (
                    <PodiumSlot entry={sortedScores[1]} rank={2} isSelf={sortedScores[1].playerName === playerName && sortedScores[1].totalPoints === totalPoints} avg={sortedScores.reduce((s,e)=>s+e.totalPoints,0)/sortedScores.length} />
                  )}
                  {/* #1 — raised */}
                  <PodiumSlot entry={sortedScores[0]} rank={1} isSelf={sortedScores[0].playerName === playerName && sortedScores[0].totalPoints === totalPoints} avg={sortedScores.reduce((s,e)=>s+e.totalPoints,0)/sortedScores.length} />
                  {/* #3 */}
                  {sortedScores[2] && (
                    <PodiumSlot entry={sortedScores[2]} rank={3} isSelf={sortedScores[2].playerName === playerName && sortedScores[2].totalPoints === totalPoints} avg={sortedScores.reduce((s,e)=>s+e.totalPoints,0)/sortedScores.length} />
                  )}
                </div>
              )}

              {/* Ranked list — 4th and beyond (or all if only 1-2 scores) */}
              <div className="space-y-1.5 mb-4">
                {(showLeaderboard ? sortedScores : sortedScores.slice(0, Math.min(sortedScores.length, 5))).filter((_, i) => sortedScores.length >= 2 ? i >= 3 : true).map((s, relIdx) => {
                  const absIdx = sortedScores.length >= 2 ? relIdx + 3 : relIdx;
                  const avg = sortedScores.reduce((acc, e) => acc + e.totalPoints, 0) / sortedScores.length;
                  const trend = s.totalPoints >= avg ? "up" : "down";
                  const isSelf = s.playerName === playerName && s.totalPoints === totalPoints;
                  return (
                    <div key={s.id} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${isSelf ? "bg-primary/10 border border-primary/30" : "bg-secondary/40"}`}>
                      <span className="font-display font-black w-5 text-center shrink-0 text-muted-foreground">{absIdx + 1}</span>
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                        {s.playerName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-white text-sm truncate block">{s.playerName}</span>
                        <span className="text-xs text-muted-foreground">{s.rank}</span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{s.productName?.split(" ")[0]}</span>
                      <span className={`text-xs font-bold shrink-0 ${trend === "up" ? "text-green-400" : "text-red-400"}`}>
                        {trend === "up" ? "↑" : "↓"}
                      </span>
                      <span className="font-display text-primary font-black text-sm shrink-0">{s.totalPoints.toLocaleString()} pts</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground mb-4">No scores saved yet.</p>
          )}

          <div className="flex gap-2">
            <button
              data-testid="button-download-excel"
              onClick={handleDownloadExcel}
              disabled={allScores.length === 0}
              className="flex-1 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              {t("downloadExcel")}
            </button>
            {allScores.length > 0 && (
              <button
                onClick={handleClearScores}
                className="bg-secondary border border-border hover:border-red-500/50 text-muted-foreground hover:text-red-400 font-bold py-3 px-4 rounded-xl flex items-center justify-center transition-all"
                title={t("clearScores")}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card/60 border border-border rounded-2xl p-5 mb-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm">{t("keySellingTips")}</h3>
          </div>
          <div className="space-y-3">
            {product.sellingTips.map((tip, i) => (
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

        <div className="flex gap-3">
          <button
            data-testid="button-play-again"
            onClick={onRestart}
            className="flex-1 bg-white text-purple-900 font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all shadow-lg"
          >
            <RefreshCw className="w-4 h-4" />
            {t("trainAnotherProduct")}
          </button>
          <button
            data-testid="button-share-score"
            onClick={() => {
              const text = `I scored ${totalPoints.toLocaleString()} points as "${rank.label}" in the Hisense Promoter Training! Product: ${product.name} (${product.model})`;
              if (navigator.share) {
                navigator.share({ title: "Hisense Promoter Training", text });
              } else {
                navigator.clipboard.writeText(text).then(() => alert("Copied!"));
              }
            }}
            className="bg-secondary border border-border text-white font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 hover:border-primary/50 transition-all"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center mt-6">
          <div className="font-display text-lg font-black text-primary tracking-widest">HISENSE</div>
          <div className="text-xs text-muted-foreground">{product.name} · "{product.tagline}"</div>
        </div>
      </div>
    </div>
  );
}
