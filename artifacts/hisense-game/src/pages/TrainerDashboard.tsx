import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { KeyRound, BookOpen, Users, BarChart3, LogOut, QrCode, RefreshCw, Trophy, Home } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import SessionCodesTab from "./SessionCodesTab";
import ContentLibraryTab from "./ContentLibraryTab";
import UserManagementPage from "./UserManagementPage";
import { apiLoadAllScores, type ScoreEntry } from "@/utils/scoreTracker";

type TrainerTab = "codes" | "content" | "team" | "scores";

const COUNTRY_FLAG: Record<string, string> = {
  UAE: "🇦🇪", Oman: "🇴🇲", Bahrain: "🇧🇭", Qatar: "🇶🇦", Kuwait: "🇰🇼",
};

interface TrainerDashboardProps { onLogout: () => void; onHome?: () => void; }

export default function TrainerDashboard({ onLogout, onHome }: TrainerDashboardProps) {
  const { user } = useAuth();
  const [tab, setTab] = useState<TrainerTab>("codes");
  const [scores, setScores]   = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const countryScores = scores.filter(s => user?.country === "all" || s.country === user?.country);

  const loadScores = useCallback(async () => {
    setLoading(true);
    try { setScores(await apiLoadAllScores()); } catch { setScores([]); }
    setLoading(false);
  }, []);

  useEffect(() => { loadScores(); }, [loadScores]);

  const stats = {
    sessions: countryScores.length,
    avgScore: countryScores.length ? Math.round(countryScores.reduce((a, s) => a + s.totalPoints, 0) / countryScores.length) : 0,
    top: countryScores.reduce((best, s) => s.totalPoints > (best?.totalPoints ?? 0) ? s : best, null as ScoreEntry | null),
  };

  const TAB_CONFIG: { id: TrainerTab; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: "codes",   label: "Quiz Codes",    icon: <KeyRound className="w-4 h-4" />,  desc: "Share codes with promoters" },
    { id: "content", label: "Quiz Content",  icon: <BookOpen className="w-4 h-4" />,  desc: "Edit questions & features" },
    { id: "team",    label: "My Team",       icon: <Users    className="w-4 h-4" />,  desc: "Manage your promoters" },
    { id: "scores",  label: "Scores",        icon: <BarChart3 className="w-4 h-4" />, desc: "Track performance" },
  ];

  return (
    <div className="min-h-screen grid-bg pb-10">

      {/* ── Top nav ── */}
      <nav style={{ backgroundColor: "#0C1015", borderBottom: "1px solid rgba(0,212,184,0.15)", position: "sticky", top: 0, zIndex: 40 }}>
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-black text-sm text-white">Hisense </span>
              <span className="font-black text-sm" style={{ color: "#00D4B8" }}>SalesIQ</span>
              <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: "rgba(0,212,184,0.12)", color: "#00D4B8" }}>
                Trainer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Country badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{ backgroundColor: "rgba(0,212,184,0.08)", color: "#00D4B8" }}>
              <span>{COUNTRY_FLAG[user?.country ?? ""] ?? "🌍"}</span>
              <span>{user?.country ?? ""}</span>
            </div>

            {/* User */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                style={{ backgroundColor: "#009E8A" }}>{user?.name[0]?.toUpperCase()}</div>
              <span className="hidden sm:block text-xs font-semibold text-white">{user?.name}</span>
            </div>

            {onHome && (
              <button onClick={onHome}
                className="flex items-center gap-1.5 text-xs border px-3 py-2 rounded-xl transition-all"
                style={{ color: "#00D4B8", borderColor: "rgba(0,212,184,0.3)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(0,212,184,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}>
                <Home className="w-3.5 h-3.5" /> Home
              </button>
            )}
            <button onClick={onLogout}
              className="flex items-center gap-1.5 text-xs border px-3 py-2 rounded-xl transition-all"
              style={{ color: "#94A3B8", borderColor: "rgba(255,255,255,0.1)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#fff"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#94A3B8"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)"; }}>
              <LogOut className="w-3.5 h-3.5" /> Log Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-3 sm:px-4 pt-3 sm:pt-6">

        {/* ── Welcome banner ── */}
        <div className="rounded-2xl p-3 sm:p-5 mb-3 sm:mb-6 border"
          style={{ background: "linear-gradient(135deg, rgba(0,212,184,0.08) 0%, rgba(0,158,138,0.06) 100%)", borderColor: "rgba(0,212,184,0.18)" }}>
          <div className="flex items-center justify-between flex-wrap gap-2 sm:gap-4">
            <div>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: "#00D4B8" }}>Welcome back</p>
              <h1 className="font-black text-base sm:text-xl text-white leading-tight">{user?.name}</h1>
              <p className="text-[11px] sm:text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>
                Managing promoters in <span className="font-bold" style={{ color: "#00D4B8" }}>
                  {COUNTRY_FLAG[user?.country ?? ""] ?? ""} {user?.country}
                </span>
              </p>
            </div>
            {/* Quick stats */}
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {[
                { label: "Sessions",   value: loading ? "…" : String(stats.sessions),                           color: "#00D4B8" },
                { label: "Avg Points", value: loading ? "…" : String(stats.avgScore),                           color: "#4ADE80" },
                { label: "Top Score",  value: loading || !stats.top ? "…" : String(stats.top.totalPoints),      color: "#FBBF24" },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="font-black text-base sm:text-xl" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-[10px] sm:text-xs font-semibold" style={{ color: "#64748B" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tab navigation ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 mb-3 sm:mb-6">
          {TAB_CONFIG.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex flex-col items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 sm:py-3 rounded-xl border transition-all text-center"
              style={{
                backgroundColor: tab === t.id ? "rgba(0,212,184,0.10)" : "rgba(255,255,255,0.03)",
                borderColor: tab === t.id ? "#00D4B8" : "rgba(255,255,255,0.08)",
                color: tab === t.id ? "#00D4B8" : "#64748B",
              }}>
              <span style={{ color: tab === t.id ? "#00D4B8" : "#475569" }}>{t.icon}</span>
              <span className="font-bold text-xs sm:text-sm" style={{ color: tab === t.id ? "#fff" : "#94A3B8" }}>{t.label}</span>
              <span className="text-[10px] hidden sm:block" style={{ color: tab === t.id ? "rgba(0,212,184,0.7)" : "#475569" }}>{t.desc}</span>
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>

          {tab === "codes" && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(0,212,184,0.12)" }}>
                  <QrCode className="w-4 h-4" style={{ color: "#00D4B8" }} />
                </div>
                <div>
                  <h2 className="font-black text-white text-base">Quiz Join Codes</h2>
                  <p className="text-xs" style={{ color: "#64748B" }}>Generate and share codes — promoters enter them on the main page to start</p>
                </div>
              </div>
              <SessionCodesTab />
            </div>
          )}

          {tab === "content" && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(0,212,184,0.12)" }}>
                  <BookOpen className="w-4 h-4" style={{ color: "#00D4B8" }} />
                </div>
                <div>
                  <h2 className="font-black text-white text-base">Quiz Content</h2>
                  <p className="text-xs" style={{ color: "#64748B" }}>Add or edit quiz questions, feature cards, and matching pairs for each product</p>
                </div>
              </div>
              <ContentLibraryTab />
            </div>
          )}

          {tab === "team" && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(124,58,237,0.15)" }}>
                  <Users className="w-4 h-4" style={{ color: "#A78BFA" }} />
                </div>
                <div>
                  <h2 className="font-black text-white text-base">My Promoters</h2>
                  <p className="text-xs" style={{ color: "#64748B" }}>Add, edit, or deactivate promoter accounts for {user?.country}</p>
                </div>
              </div>
              <UserManagementPage />
            </div>
          )}

          {tab === "scores" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(251,191,36,0.15)" }}>
                    <Trophy className="w-4 h-4" style={{ color: "#FBBF24" }} />
                  </div>
                  <div>
                    <h2 className="font-black text-white text-base">Score Tracker</h2>
                    <p className="text-xs" style={{ color: "#64748B" }}>Performance results for your country's promoters</p>
                  </div>
                </div>
                <button onClick={loadScores} className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all"
                  style={{ color: "#64748B", borderColor: "rgba(255,255,255,0.1)" }}>
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>

              {loading ? (
                <div className="text-center py-16 text-muted-foreground text-sm">Loading scores…</div>
              ) : countryScores.length === 0 ? (
                <div className="text-center py-16 rounded-2xl border-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <Trophy className="w-12 h-12 mx-auto mb-3" style={{ color: "#1E3A5F" }} />
                  <p className="font-bold text-white">No sessions yet</p>
                  <p className="text-sm mt-1" style={{ color: "#64748B" }}>Share a quiz code to get your first results</p>
                </div>
              ) : (
                <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.04)" }}>
                        {["Promoter", "Product", "Score", "Points", "Rank", "Date"].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider" style={{ color: "#64748B" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {countryScores.sort((a, b) => b.totalPoints - a.totalPoints).map((s, i) => (
                        <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                          className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3">
                            <p className="font-bold text-white text-xs">{s.playerName}</p>
                            <p className="text-xs" style={{ color: "#64748B" }}>{s.storeLocation}</p>
                          </td>
                          <td className="px-4 py-3 text-xs" style={{ color: "#94A3B8" }}>{s.productName ?? "—"}</td>
                          <td className="px-4 py-3">
                            <span className="font-bold text-xs" style={{ color: "#00D4B8" }}>{s.quizScore}/{s.quizTotal}</span>
                          </td>
                          <td className="px-4 py-3 font-black text-xs" style={{ color: "#FBBF24" }}>{s.totalPoints.toLocaleString()}</td>
                          <td className="px-4 py-3">
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: s.rank.includes("Platinum") ? "rgba(34,211,238,0.12)" :
                                  s.rank.includes("Gold") ? "rgba(251,191,36,0.12)" :
                                  s.rank.includes("Silver") ? "rgba(148,163,184,0.12)" :
                                  s.rank.includes("Bronze") ? "rgba(180,83,9,0.12)" : "rgba(255,255,255,0.06)",
                                color: s.rank.includes("Platinum") ? "#22D3EE" :
                                  s.rank.includes("Gold") ? "#FBBF24" :
                                  s.rank.includes("Silver") ? "#CBD5E1" :
                                  s.rank.includes("Bronze") ? "#B45309" : "#64748B",
                              }}>{s.rank}</span>
                          </td>
                          <td className="px-4 py-3 text-xs" style={{ color: "#64748B" }}>
                            {new Date(s.sessionStartTime).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
