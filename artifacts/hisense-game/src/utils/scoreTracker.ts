import { utils, writeFile } from "xlsx";

export interface ScoreEntry {
  id: string;
  sessionId: string;
  playerName: string;
  country: string;
  storeLocation: string;
  productName: string;
  date: string;
  time: string;
  quizScore: number;
  quizTotal: number;
  quizAccuracy: string;
  totalPoints: number;
  rank: string;
  achievements: string[];
  sessionMinutes: number;
  completed: boolean;
}

const STORAGE_KEY = "hisense_promoter_scores_v2";
const API_BASE = "/api";

// ─── Helpers ───────────────────────────────────────────────────────────────

export function getRankLabel(points: number): string {
  if (points >= 3000) return "💎 Platinum";
  if (points >= 2200) return "🥇 Gold";
  if (points >= 1600) return "🥈 Silver";
  if (points >= 1000) return "🥉 Bronze";
  return "📋 Trainee";
}

function formatDate(d: Date): string {
  const day = String(d.getDate()).padStart(2, "0");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${day} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function formatTime(d: Date): string {
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

// ─── localStorage helpers (fallback + offline cache) ────────────────────────

function localSave(entry: Omit<ScoreEntry, "id">): void {
  try {
    const all = localLoad();
    const idx = all.findIndex(s => s.sessionId === entry.sessionId);
    const newEntry: ScoreEntry = { ...entry, id: entry.sessionId };
    if (idx >= 0) all[idx] = newEntry;
    else all.push(newEntry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}

function localLoad(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ScoreEntry[]) : [];
  } catch {
    return [];
  }
}

// ─── API helpers ─────────────────────────────────────────────────────────────

async function apiSave(entry: Omit<ScoreEntry, "id">): Promise<void> {
  const res = await fetch(`${API_BASE}/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  if (!res.ok) throw new Error(`API save failed: ${res.status}`);
}

export async function apiLoadAllScores(): Promise<ScoreEntry[]> {
  const res = await fetch(`${API_BASE}/scores`);
  if (!res.ok) throw new Error(`API load failed: ${res.status}`);
  const rows = await res.json() as Array<Record<string, unknown>>;
  return rows.map(r => ({
    id: String(r.id ?? r.sessionId),
    sessionId: String(r.sessionId ?? r.session_id ?? ""),
    playerName: String(r.playerName ?? r.player_name ?? ""),
    country: String(r.country ?? ""),
    storeLocation: String(r.storeLocation ?? r.store_location ?? ""),
    productName: String(r.productName ?? r.product_name ?? ""),
    date: String(r.date ?? ""),
    time: String(r.time ?? ""),
    quizScore: Number(r.quizScore ?? r.quiz_score ?? 0),
    quizTotal: Number(r.quizTotal ?? r.quiz_total ?? 0),
    quizAccuracy: String(r.quizAccuracy ?? r.quiz_accuracy ?? "0%"),
    totalPoints: Number(r.totalPoints ?? r.total_points ?? 0),
    rank: String(r.rank ?? "📋 Trainee"),
    achievements: Array.isArray(r.achievements) ? r.achievements.map(String) : [],
    sessionMinutes: Number(r.sessionMinutes ?? r.session_minutes ?? 0),
    completed: Boolean(r.completed ?? false),
  }));
}

export async function apiClearAllScores(): Promise<void> {
  const res = await fetch(`${API_BASE}/scores`, { method: "DELETE" });
  if (!res.ok) throw new Error(`API clear failed: ${res.status}`);
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function saveScore(entry: Omit<ScoreEntry, "id">): Promise<void> {
  localSave(entry); // always write locally first (instant, offline-safe)
  try {
    await apiSave(entry); // then persist to the database
  } catch {
    // API unreachable — localStorage already has the data
  }
}

/** Synchronous load from localStorage — used as an offline fallback */
export function loadAllScores(): ScoreEntry[] {
  return localLoad();
}

export function clearAllScores(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}

export function buildScoreEntry(
  playerName: string,
  country: string,
  storeLocation: string,
  quizScore: number,
  quizTotal: number,
  totalPoints: number,
  achievements: string[],
  sessionStartTime: number,
  productName: string,
  sessionId: string,
  completed: boolean = false
): Omit<ScoreEntry, "id"> {
  const now = new Date();
  const sessionMinutes = Math.round((Date.now() - sessionStartTime) / 60000);
  return {
    sessionId,
    playerName,
    country,
    storeLocation,
    productName,
    date: formatDate(now),
    time: formatTime(now),
    quizScore,
    quizTotal,
    quizAccuracy: `${Math.round((quizScore / Math.max(quizTotal, 1)) * 100)}%`,
    totalPoints,
    rank: getRankLabel(totalPoints),
    achievements,
    sessionMinutes,
    completed,
  };
}

export function downloadExcel(scores: ScoreEntry[]): void {
  if (scores.length === 0) return;

  const rows = scores.map((s, i) => ({
    "#": i + 1,
    "Promoter Name": s.playerName,
    "Country": s.country || "-",
    "Store / Location": s.storeLocation || "-",
    "Product Trained": s.productName ?? "Hisense Product",
    "Date": s.date,
    "Time": s.time,
    "Quiz Score": `${s.quizScore}/${s.quizTotal}`,
    "Quiz Accuracy": s.quizAccuracy,
    "Total Points": s.totalPoints,
    "Certification": s.rank,
    "Session Complete": s.completed ? "Yes" : "Partial",
    "Badges Earned": s.achievements.join(", "),
    "Time Spent (mins)": s.sessionMinutes,
  }));

  const wb = utils.book_new();
  const ws = utils.json_to_sheet(rows);

  ws["!cols"] = [
    { wch: 4 }, { wch: 22 }, { wch: 16 }, { wch: 24 }, { wch: 26 },
    { wch: 14 }, { wch: 10 }, { wch: 12 }, { wch: 14 }, { wch: 14 },
    { wch: 14 }, { wch: 18 }, { wch: 40 }, { wch: 18 },
  ];

  utils.book_append_sheet(wb, ws, "Promoter Scores");

  const totalPlayers = scores.length;
  const avgPoints = Math.round(scores.reduce((a, s) => a + s.totalPoints, 0) / totalPlayers);
  const topScore = Math.max(...scores.map(s => s.totalPoints));
  const topPromoter = scores.find(s => s.totalPoints === topScore)?.playerName ?? "-";

  const rankCounts: Record<string, number> = {};
  scores.forEach(s => { rankCounts[s.rank] = (rankCounts[s.rank] ?? 0) + 1; });
  const productCounts: Record<string, number> = {};
  scores.forEach(s => { const p = s.productName ?? "Unknown"; productCounts[p] = (productCounts[p] ?? 0) + 1; });
  const countryCounts: Record<string, number> = {};
  scores.forEach(s => { const c = s.country || "Unknown"; countryCounts[c] = (countryCounts[c] ?? 0) + 1; });

  const summaryRows = [
    { "Metric": "Total Promoters Trained", "Value": totalPlayers },
    { "Metric": "Average Points", "Value": avgPoints },
    { "Metric": "Top Score", "Value": topScore },
    { "Metric": "Top Promoter", "Value": topPromoter },
    { "Metric": "", "Value": "" },
    { "Metric": "=== CERTIFICATION BREAKDOWN ===", "Value": "" },
    ...Object.entries(rankCounts).map(([rank, count]) => ({ "Metric": rank, "Value": count })),
    { "Metric": "", "Value": "" },
    { "Metric": "=== PRODUCTS TRAINED ===", "Value": "" },
    ...Object.entries(productCounts).map(([prod, count]) => ({ "Metric": prod, "Value": count })),
    { "Metric": "", "Value": "" },
    { "Metric": "=== BY COUNTRY ===", "Value": "" },
    ...Object.entries(countryCounts).map(([country, count]) => ({ "Metric": country, "Value": count })),
    { "Metric": "", "Value": "" },
    { "Metric": "Training Program", "Value": "Hisense Promoter Training" },
    { "Metric": "Exported", "Value": new Date().toLocaleString() },
  ];

  const ws2 = utils.json_to_sheet(summaryRows);
  ws2["!cols"] = [{ wch: 30 }, { wch: 28 }];
  utils.book_append_sheet(wb, ws2, "Summary");

  const dateStr = new Date().toISOString().slice(0, 10);
  writeFile(wb, `Hisense_Promoter_Scores_${dateStr}.xlsx`);
}
