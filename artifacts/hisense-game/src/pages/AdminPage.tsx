import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Download, Trash2, LogOut, Search, ChevronUp, ChevronDown, RefreshCw, Wifi, WifiOff, BarChart3, BookOpen, Layers, KeyRound, Users, ClipboardList, Home, LayoutDashboard, Settings, TableProperties as TableIcon } from "lucide-react";
import CategoriesTab from "./CategoriesTab";
import SessionCodesTab from "./SessionCodesTab";
import UserManagementPage from "./UserManagementPage";
import ApprovalsTab from "./ApprovalsTab";
import TrainerDashboard from "./TrainerDashboard";
import LandingPageTab from "./LandingPageTab";
import {
  apiLoadAllScores,
  apiClearAllScores,
  loadAllScores,
  clearAllScores,
  downloadExcel,
  type ScoreEntry,
} from "@/utils/scoreTracker";
import ContentLibraryTab from "./ContentLibraryTab";
import AccountSettingsTab from "./AccountSettingsTab";
import SpecIQAdminTab from "./SpecIQAdminTab";
import CompareIQAdminTab from "./CompareIQAdminTab";
import { useAuth } from "@/context/AuthContext";

interface AdminPageProps {
  onLogout: () => void;
  onHome?: () => void;
}

type SortKey = keyof ScoreEntry;
type SortDir = "asc" | "desc";
type AdminTab = "landing" | "approvals" | "scores" | "content" | "categories" | "codes" | "users" | "account" | "speciq" | "compareiq";

const CERT_COLOR: Record<string, string> = {
  Platinum: "text-cyan-300",
  Gold: "text-yellow-400",
  Silver: "text-slate-300",
  Bronze: "text-amber-500",
  Trainee: "text-muted-foreground",
};

function certColor(rank: string) {
  for (const [k, v] of Object.entries(CERT_COLOR)) {
    if (rank.includes(k)) return v;
  }
  return "text-muted-foreground";
}

export default function AdminPage({ onLogout, onHome }: AdminPageProps) {
  const { isRole, user } = useAuth();
  const [adminTab, setAdminTab] = useState<AdminTab>("landing");
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<"db" | "local" | "none">("none");
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [productFilter, setProductFilter] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("sessionId");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchScores = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await apiLoadAllScores();
      setScores(rows);
      setSource("db");
    } catch {
      // Fallback to localStorage if API unreachable
      const local = loadAllScores();
      setScores(local);
      setSource(local.length > 0 ? "local" : "none");
    } finally {
      setLoading(false);
      setLastRefresh(new Date());
    }
  }, []);

  useEffect(() => {
    fetchScores();
  }, [fetchScores]);

  const countries = useMemo(() => {
    const set = new Set(scores.map(s => s.country || "Unknown"));
    return ["All", ...Array.from(set).sort()];
  }, [scores]);

  const products = useMemo(() => {
    const set = new Set(scores.map(s => s.productName || "Unknown"));
    return ["All", ...Array.from(set).sort()];
  }, [scores]);

  const filtered = useMemo(() => {
    let list = [...scores];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.playerName.toLowerCase().includes(q) ||
        (s.storeLocation || "").toLowerCase().includes(q) ||
        (s.country || "").toLowerCase().includes(q)
      );
    }
    if (countryFilter !== "All") list = list.filter(s => (s.country || "Unknown") === countryFilter);
    if (productFilter !== "All") list = list.filter(s => (s.productName || "Unknown") === productFilter);
    list.sort((a, b) => {
      const av = a[sortKey] as string | number | boolean;
      const bv = b[sortKey] as string | number | boolean;
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      const as = String(av ?? "");
      const bs = String(bv ?? "");
      return sortDir === "asc" ? as.localeCompare(bs) : bs.localeCompare(as);
    });
    return list;
  }, [scores, search, countryFilter, productFilter, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const handleClear = async () => {
    if (!confirm("Delete ALL saved scores from the database? This cannot be undone.")) return;
    try {
      await apiClearAllScores();
    } catch { /* ignore */ }
    clearAllScores();
    setScores([]);
  };

  const handleDownload = () => {
    downloadExcel(filtered.length < scores.length ? filtered : scores);
  };

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k
      ? sortDir === "asc" ? <ChevronUp className="w-3 h-3 inline ml-0.5" /> : <ChevronDown className="w-3 h-3 inline ml-0.5" />
      : null;

  const stats = useMemo(() => ({
    total: scores.length,
    avg: scores.length ? Math.round(scores.reduce((a, s) => a + s.totalPoints, 0) / scores.length) : 0,
    platinum: scores.filter(s => s.rank.includes("Platinum")).length,
    gold: scores.filter(s => s.rank.includes("Gold")).length,
    silver: scores.filter(s => s.rank.includes("Silver")).length,
    bronze: scores.filter(s => s.rank.includes("Bronze")).length,
  }), [scores]);

  const refreshLabel = `${String(lastRefresh.getHours()).padStart(2,"0")}:${String(lastRefresh.getMinutes()).padStart(2,"0")}:${String(lastRefresh.getSeconds()).padStart(2,"0")}`;

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const TABS = [
    { id: "landing",    label: "Landing",    icon: LayoutDashboard },
    { id: "approvals",  label: "Approvals",  icon: ClipboardList },
    { id: "scores",     label: "Scores",     icon: BarChart3 },
    { id: "content",    label: "Content",    icon: BookOpen },
    { id: "categories", label: "Categories", icon: Layers },
    { id: "codes",      label: "Codes",      icon: KeyRound },
    { id: "users",      label: "Users",      icon: Users },
    { id: "speciq",     label: "Spec IQ",    icon: TableIcon },
    { id: "compareiq",  label: "Compare IQ", icon: BarChart3 },
    { id: "account",    label: "Account",    icon: Settings },
  ] as { id: AdminTab; label: string; icon: React.ElementType }[];

  const activeTab = TABS.find(t => t.id === adminTab)!;

  // Only developer_admin and manager get the full admin panel
  if (!isRole("developer_admin", "manager")) {
    return <TrainerDashboard onLogout={onLogout} onHome={onHome} />;
  }

  return (
    <div className="min-h-screen grid-bg pb-10">
      {/* Admin nav bar */}
      <nav style={{ backgroundColor: "#0C1015", borderBottom: "1px solid rgba(0,212,184,0.12)", position: "sticky", top: 0, zIndex: 40 }}>
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-base text-white" style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>H</div>
            <div>
              <span className="font-black text-sm text-white">Hisense </span>
              <span className="font-black text-sm" style={{ color: "#00D4B8" }}>SalesIQ</span>
              {user?.role === "manager" ? (
                <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(0,174,240,0.15)", color: "#00AEF0" }}>Manager</span>
              ) : (
                <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(0,255,150,0.12)", color: "#4ADE80" }}>Developer Admin</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!loading && (
              <span className={`flex items-center gap-1 text-xs font-bold ${source === "db" ? "text-green-400" : source === "local" ? "text-yellow-400" : "text-red-400"}`}>
                {source === "db" ? <><Wifi className="w-3 h-3" /> DB</> : source === "local" ? <><WifiOff className="w-3 h-3" /> Local</> : null}
              </span>
            )}
            <button
              onClick={fetchScores}
              disabled={loading}
              title={`Last refreshed at ${refreshLabel}`}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary border border-border hover:border-primary/50 px-3 py-2 rounded-xl transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Loading…" : refreshLabel}
            </button>
            {onHome && (
              <button
                onClick={onHome}
                className="flex items-center gap-1.5 text-xs border px-3 py-2 rounded-xl transition-all"
                style={{ color: "#00D4B8", borderColor: "rgba(0,212,184,0.3)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(0,212,184,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}
              >
                <Home className="w-3.5 h-3.5" />
                Home
              </button>
            )}
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-xs border px-3 py-2 rounded-xl transition-all"
              style={{ color: "#94A3B8", borderColor: "rgba(255,255,255,0.1)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#ffffff"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#94A3B8"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 pt-6">
        {/* Admin section dropdown */}
        <div ref={menuRef} className="relative mb-5" style={{ zIndex: 50 }}>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-bold text-sm transition-all"
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(0,212,184,0.25)",
              color: "#ffffff",
            }}
          >
            <span
              className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
              style={{ backgroundColor: "#00D4B8" }}
            >
              <activeTab.icon className="w-3.5 h-3.5 text-black" />
            </span>
            <span className="flex-1 text-left">{activeTab.label}</span>
            <ChevronDown
              className="w-4 h-4 shrink-0 transition-transform"
              style={{
                color: "#00D4B8",
                transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </button>

          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden"
              style={{
                backgroundColor: "#0C1015",
                border: "1px solid rgba(0,212,184,0.18)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
              }}
            >
              {TABS.map(({ id, label, icon: Icon }) => {
                const isActive = adminTab === id;
                return (
                  <button
                    key={id}
                    onClick={() => { setAdminTab(id); setMenuOpen(false); }}
                    className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold transition-all"
                    style={{
                      backgroundColor: isActive ? "rgba(0,212,184,0.12)" : "transparent",
                      color: isActive ? "#00D4B8" : "rgba(255,255,255,0.6)",
                      borderLeft: isActive ? "3px solid #00D4B8" : "3px solid transparent",
                    }}
                    onMouseEnter={e => {
                      if (!isActive) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.05)";
                    }}
                    onMouseLeave={e => {
                      if (!isActive) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                    }}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {label}
                    {isActive && (
                      <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold" style={{ backgroundColor: "rgba(0,212,184,0.2)", color: "#00D4B8" }}>
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </div>

        {/* Landing Page Editor tab */}
        {adminTab === "landing" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <LandingPageTab />
          </motion.div>
        )}

        {/* Approvals tab */}
        {adminTab === "approvals" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <ApprovalsTab />
          </motion.div>
        )}

        {/* Users tab */}
        {adminTab === "users" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <UserManagementPage />
          </motion.div>
        )}

        {/* Spec IQ tab */}
        {adminTab === "speciq" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <SpecIQAdminTab />
          </motion.div>
        )}

        {adminTab === "compareiq" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="h-full">
            <CompareIQAdminTab />
          </motion.div>
        )}

        {/* Account Settings tab */}
        {adminTab === "account" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <AccountSettingsTab />
          </motion.div>
        )}

        {/* Session Codes tab */}
        {adminTab === "codes" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <SessionCodesTab />
          </motion.div>
        )}

        {/* Categories tab */}
        {adminTab === "categories" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CategoriesTab />
          </motion.div>
        )}

        {/* Content Library tab */}
        {adminTab === "content" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <ContentLibraryTab />
          </motion.div>
        )}

        {/* Score Tracker tab */}
        {adminTab === "scores" && <div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-5"
        >
          {[
            { label: "Total", value: stats.total, color: "text-white" },
            { label: "Avg Pts", value: stats.avg.toLocaleString(), color: "text-primary" },
            { label: "💎 Plat.", value: stats.platinum, color: "text-cyan-300" },
            { label: "🥇 Gold", value: stats.gold, color: "text-yellow-400" },
            { label: "🥈 Silver", value: stats.silver, color: "text-slate-300" },
            { label: "🥉 Bronze", value: stats.bronze, color: "text-amber-500" },
          ].map(stat => (
            <div key={stat.label} className="bg-card/60 border border-border rounded-xl p-3 text-center">
              <div className={`font-display text-xl font-black ${stat.color}`}>{loading ? "—" : stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters + actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/60 border border-border rounded-2xl p-4 mb-4"
        >
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[180px]">
              <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider block mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Name, store or country..."
                  className="w-full bg-secondary/50 border border-border rounded-xl pl-8 pr-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>
            <div className="min-w-[140px]">
              <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider block mb-1">Country</label>
              <select
                value={countryFilter}
                onChange={e => setCountryFilter(e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
              >
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="min-w-[160px]">
              <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider block mb-1">Product</label>
              <select
                value={productFilter}
                onChange={e => setProductFilter(e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
              >
                {products.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <button
              onClick={handleDownload}
              disabled={filtered.length === 0}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-4 py-2 rounded-xl text-sm transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              Export Excel ({filtered.length})
            </button>
            {scores.length > 0 && (
              <button
                onClick={handleClear}
                className="flex items-center gap-2 text-muted-foreground hover:text-red-400 border border-border hover:border-red-500/40 px-3 py-2 rounded-xl text-sm transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            )}
          </div>
        </motion.div>

        {/* Score table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card/60 border border-border rounded-2xl overflow-hidden"
        >
          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">Loading scores from database…</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-muted-foreground text-sm">
                {scores.length === 0
                  ? "No scores saved yet. Complete a training session to see results here."
                  : "No scores match your filters."}
              </p>
              <button
                onClick={fetchScores}
                className="mt-4 flex items-center gap-2 mx-auto text-xs text-primary hover:text-white border border-primary/40 hover:border-primary/80 px-4 py-2 rounded-xl transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Refresh scores
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    {(
                      [
                        { key: "playerName",    label: "Name" },
                        { key: "country",       label: "Country" },
                        { key: "storeLocation", label: "Store / Location" },
                        { key: "productName",   label: "Product" },
                        { key: "date",          label: "Date" },
                        { key: "time",          label: "Time" },
                        { key: "quizAccuracy",  label: "Accuracy" },
                        { key: "totalPoints",   label: "Points" },
                        { key: "rank",          label: "Certification" },
                        { key: "completed",     label: "Status" },
                        { key: "sessionMinutes",label: "Mins" },
                      ] as { key: SortKey; label: string }[]
                    ).map(col => (
                      <th
                        key={col.key}
                        onClick={() => handleSort(col.key)}
                        className="text-left px-3 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-white transition-colors select-none whitespace-nowrap"
                      >
                        {col.label}<SortIcon k={col.key} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr
                      key={s.id}
                      className={`border-b border-border/50 hover:bg-white/3 transition-colors ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}
                    >
                      <td className="px-3 py-2.5 font-bold text-white whitespace-nowrap">{s.playerName}</td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.country || "—"}</td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.storeLocation || "—"}</td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.productName || "—"}</td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.date}</td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.time}</td>
                      <td className="px-3 py-2.5 text-white font-bold whitespace-nowrap">{s.quizAccuracy}</td>
                      <td className="px-3 py-2.5 text-primary font-display font-black whitespace-nowrap">{s.totalPoints.toLocaleString()}</td>
                      <td className={`px-3 py-2.5 font-bold whitespace-nowrap ${certColor(s.rank)}`}>{s.rank}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {s.completed
                          ? <span className="text-xs font-bold text-green-400">✓ Complete</span>
                          : <span className="text-xs font-bold text-yellow-400">⏳ Partial</span>
                        }
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">{s.sessionMinutes}m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {filtered.length > 0 && (
          <p className="text-center text-xs text-muted-foreground mt-3">
            Showing {filtered.length} of {scores.length} sessions · Sorted by {String(sortKey)} {sortDir}
          </p>
        )}
        </div>}
      </div>
    </div>
  );
}
