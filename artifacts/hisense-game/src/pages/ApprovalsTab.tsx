import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, RefreshCw, MapPin, Store, Mail, Clock, Briefcase } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ACCENT = "#00D4B8";

interface PendingUser {
  id: number;
  name: string;
  email: string;
  country: string;
  store: string;
  description: string;
  role: string;
  createdAt: string;
}

function timeAgo(date: string) {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function ApprovalsTab() {
  const { token } = useAuth();
  const [users, setUsers]     = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy]       = useState<Record<number, boolean>>({});
  const [done, setDone]       = useState<Record<number, "approved" | "rejected">>({});

  const fetchPending = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/users/pending", { headers: { Authorization: `Bearer ${token}` } });
      if (r.ok) setUsers(await r.json());
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchPending(); }, [fetchPending]);

  async function handleAction(userId: number, action: "approve" | "reject") {
    setBusy(b => ({ ...b, [userId]: true }));
    try {
      const r = await fetch(`/api/users/${userId}/${action}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (r.ok) {
        setDone(d => ({ ...d, [userId]: action === "approve" ? "approved" : "rejected" }));
        setTimeout(() => {
          setUsers(u => u.filter(x => x.id !== userId));
          setDone(d => { const n = { ...d }; delete n[userId]; return n; });
        }, 1400);
      }
    } finally {
      setBusy(b => ({ ...b, [userId]: false }));
    }
  }

  const pending = users.filter(u => !done[u.id]);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-black text-xl text-white">Sign-Up Approvals</h2>
          <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
            Review and approve registration requests
          </p>
        </div>
        <button onClick={fetchPending} disabled={loading}
          className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all disabled:opacity-50"
          style={{ color: "rgba(255,255,255,0.5)", borderColor: "rgba(255,255,255,0.1)" }}>
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-16">
          <RefreshCw className="w-7 h-7 animate-spin mb-3" style={{ color: ACCENT }} />
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Loading pending requests…</p>
        </div>
      ) : pending.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center py-16 rounded-2xl border"
          style={{ borderColor: "rgba(255,255,255,0.07)", backgroundColor: "rgba(255,255,255,0.02)" }}>
          <CheckCircle className="w-10 h-10 mx-auto mb-3" style={{ color: ACCENT }} />
          <p className="font-bold text-white mb-1">All caught up!</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>No pending sign-up requests right now.</p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {/* Count badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-bold px-3 py-1 rounded-full"
              style={{ backgroundColor: "rgba(0,212,184,0.12)", color: ACCENT }}>
              {pending.length} pending
            </span>
          </div>

          <AnimatePresence>
            {users.map(user => {
              const status = done[user.id];
              return (
                <motion.div key={user.id}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: status === "approved" ? 40 : -40, scale: 0.96 }}
                  className="rounded-2xl p-5 border"
                  style={{
                    backgroundColor: status === "approved" ? "rgba(0,212,184,0.07)" : status === "rejected" ? "rgba(239,68,68,0.06)" : "rgba(255,255,255,0.03)",
                    borderColor: status === "approved" ? "rgba(0,212,184,0.25)" : status === "rejected" ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.07)",
                  }}>

                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    {/* User info */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                        style={{ background: `linear-gradient(135deg, ${ACCENT}, #009E8A)` }}>
                        {user.name[0]?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">{user.name}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Mail className="w-3 h-3 shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
                          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.45)" }}>{user.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Approve / Reject buttons */}
                    {!status ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleAction(user.id, "approve")}
                          disabled={busy[user.id]}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
                          style={{ backgroundColor: ACCENT }}>
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(user.id, "reject")}
                          disabled={busy[user.id]}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:bg-red-500/20 active:scale-95 disabled:opacity-50"
                          style={{ color: "#FCA5A5", border: "1px solid rgba(239,68,68,0.25)" }}>
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-1.5 text-sm font-bold"
                        style={{ color: status === "approved" ? ACCENT : "#FCA5A5" }}>
                        {status === "approved" ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {status === "approved" ? "Approved" : "Rejected"}
                      </motion.div>
                    )}
                  </div>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
                    <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                      <MapPin className="w-3 h-3" /> {user.country}
                    </span>
                    {user.role && (
                      <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                        style={user.role === "trainer"
                          ? { backgroundColor: "rgba(96,165,250,0.15)", color: "#60A5FA" }
                          : { backgroundColor: "rgba(0,212,184,0.1)", color: "#00D4B8" }}>
                        {user.role === "trainer" ? "Trainer" : "Promoter"} role
                      </span>
                    )}
                    {user.description && (
                      <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}>
                        <Briefcase className="w-3 h-3" /> {user.description}
                      </span>
                    )}
                    {user.store && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                        <Store className="w-3 h-3" /> {user.store}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                      <Clock className="w-3 h-3" /> {timeAgo(user.createdAt)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
