import { utils, writeFile } from "xlsx";
import { PRODUCT_SPEC } from "@/data/gameData";

export interface ScoreEntry {
  id: string;
  playerName: string;
  date: string;
  time: string;
  quizScore: number;
  quizTotal: number;
  quizAccuracy: string;
  totalPoints: number;
  rank: string;
  achievements: string[];
  sessionMinutes: number;
}

const STORAGE_KEY = "hisense_pureview_scores";

function getRankLabel(points: number): string {
  if (points >= 3000) return "PureView Legend";
  if (points >= 2200) return "PureView Expert";
  if (points >= 1600) return "PureView Specialist";
  if (points >= 1000) return "PureView Trainee";
  return "Rookie Promoter";
}

export function saveScore(entry: Omit<ScoreEntry, "id">): void {
  const all = loadAllScores();
  const newEntry: ScoreEntry = { ...entry, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` };
  all.push(newEntry);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // localStorage might be unavailable in some contexts
  }
}

export function loadAllScores(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ScoreEntry[];
  } catch {
    return [];
  }
}

export function clearAllScores(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function buildScoreEntry(
  playerName: string,
  quizScore: number,
  quizTotal: number,
  totalPoints: number,
  achievements: string[],
  sessionStartTime: number
): Omit<ScoreEntry, "id"> {
  const now = new Date();
  const sessionMinutes = Math.round((Date.now() - sessionStartTime) / 60000);
  return {
    playerName,
    date: now.toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" }),
    time: now.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" }),
    quizScore,
    quizTotal,
    quizAccuracy: `${Math.round((quizScore / quizTotal) * 100)}%`,
    totalPoints,
    rank: getRankLabel(totalPoints),
    achievements,
    sessionMinutes,
  };
}

export function downloadExcel(scores: ScoreEntry[]): void {
  if (scores.length === 0) return;

  const rows = scores.map((s, i) => ({
    "#": i + 1,
    "Promoter Name": s.playerName,
    "Date": s.date,
    "Time": s.time,
    "Quiz Score": `${s.quizScore}/${s.quizTotal}`,
    "Quiz Accuracy": s.quizAccuracy,
    "Total Points": s.totalPoints,
    "Rank Achieved": s.rank,
    "Badges Earned": s.achievements.join(", "),
    "Time Spent (mins)": s.sessionMinutes,
    "Product Model": PRODUCT_SPEC.model,
    "Training Program": "Hisense PureView Series",
  }));

  const wb = utils.book_new();
  const ws = utils.json_to_sheet(rows);

  // Column widths
  ws["!cols"] = [
    { wch: 4 },   // #
    { wch: 22 },  // Name
    { wch: 14 },  // Date
    { wch: 10 },  // Time
    { wch: 12 },  // Quiz Score
    { wch: 14 },  // Accuracy
    { wch: 14 },  // Points
    { wch: 22 },  // Rank
    { wch: 40 },  // Badges
    { wch: 18 },  // Time Spent
    { wch: 14 },  // Model
    { wch: 26 },  // Program
  ];

  utils.book_append_sheet(wb, ws, "Promoter Scores");

  // Summary sheet
  const totalPlayers = scores.length;
  const avgPoints = Math.round(scores.reduce((a, s) => a + s.totalPoints, 0) / totalPlayers);
  const topScore = Math.max(...scores.map(s => s.totalPoints));
  const topPromoter = scores.find(s => s.totalPoints === topScore)?.playerName ?? "-";

  const rankCounts: Record<string, number> = {};
  scores.forEach(s => { rankCounts[s.rank] = (rankCounts[s.rank] ?? 0) + 1; });

  const summaryRows = [
    { "Metric": "Total Promoters Trained", "Value": totalPlayers },
    { "Metric": "Average Points", "Value": avgPoints },
    { "Metric": "Top Score", "Value": topScore },
    { "Metric": "Top Promoter", "Value": topPromoter },
    { "Metric": "", "Value": "" },
    { "Metric": "=== RANK BREAKDOWN ===", "Value": "" },
    ...Object.entries(rankCounts).map(([rank, count]) => ({ "Metric": rank, "Value": count })),
    { "Metric": "", "Value": "" },
    { "Metric": "Product", "Value": "Hisense PureView Series" },
    { "Metric": "Model", "Value": PRODUCT_SPEC.model },
    { "Metric": "Total Capacity", "Value": PRODUCT_SPEC.totalCapacity },
    { "Metric": "Exported", "Value": new Date().toLocaleString() },
  ];

  const ws2 = utils.json_to_sheet(summaryRows);
  ws2["!cols"] = [{ wch: 28 }, { wch: 28 }];
  utils.book_append_sheet(wb, ws2, "Summary");

  const dateStr = new Date().toISOString().slice(0, 10);
  writeFile(wb, `Hisense_PureView_Promoter_Scores_${dateStr}.xlsx`);
}
