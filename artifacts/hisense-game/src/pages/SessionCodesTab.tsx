import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Copy, X, ToggleLeft, ToggleRight, Trash2, Check } from "lucide-react";

interface SessionCode {
  id: number;
  code: string;
  name: string;
  division: string;
  createdBy: string;
  isActive: boolean;
  usageCount: number;
  expiresAt: string | null;
  createdAt: string;
}

function CodeBadge({ code, isActive }: { code: string; isActive: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={copy}
      className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl font-mono font-bold text-[11px] sm:text-sm transition-all hover:opacity-80 shrink-0"
      style={{
        backgroundColor: isActive ? "rgba(0,174,240,0.15)" : "rgba(255,255,255,0.07)",
        color: isActive ? "#00AEF0" : "rgba(255,255,255,0.3)",
        letterSpacing: "0.08em",
      }}
      title="Click to copy"
    >
      {code}
      {copied ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-green-400" /> : <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
    </button>
  );
}

interface AddCodeModalProps {
  onClose: () => void;
  onCreated: () => void;
}

function AddCodeModal({ onClose, onCreated }: AddCodeModalProps) {
  const [name, setName]         = useState("");
  const [division, setDivision] = useState("all");
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState("");

  const handleCreate = async () => {
    if (!name.trim()) { setError("Session name is required"); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), division }),
      });
      if (!res.ok) throw new Error(await res.text());
      onCreated();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create code");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.93 }}
        className="rounded-2xl shadow-2xl w-full max-w-md p-6"
        style={{ backgroundColor: "#102237", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-white text-lg">Generate Join Code</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
            <X className="w-4 h-4 text-white/50" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>Session Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => { setName(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && handleCreate()}
              placeholder="e.g. UAE Mall of Emirates Training"
              autoFocus
              className="w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)", color: "#ffffff" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>Division</label>
            <div className="grid grid-cols-3 gap-2">
              {[{ v: "all", l: "All", i: "📦" }, { v: "HA", l: "🏠 HA", i: "🏠" }, { v: "TV", l: "📺 TV", i: "📺" }].map(opt => (
                <button
                  key={opt.v}
                  onClick={() => setDivision(opt.v)}
                  className="py-2.5 rounded-xl text-sm font-bold transition-all border"
                  style={{
                    borderColor: division === opt.v ? "#00AEF0" : "rgba(255,255,255,0.12)",
                    backgroundColor: division === opt.v ? "rgba(0,174,240,0.15)" : "rgba(255,255,255,0.04)",
                    color: division === opt.v ? "#00AEF0" : "rgba(255,255,255,0.55)",
                  }}
                >
                  {opt.l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && <p className="text-red-400 text-xs mt-3">{error}</p>}

        <p className="text-xs mt-4" style={{ color: "rgba(255,255,255,0.35)" }}>
          A unique code like <span className="font-mono font-bold">HQ-XXXX-XXXX</span> will be generated automatically
        </p>

        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors" style={{ borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)" }}>
            Cancel
          </button>
          <button onClick={handleCreate} disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-black transition-all hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "#00AEF0" }}>
            {saving ? "Generating…" : "Generate Code"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function SessionCodesTab() {
  const [codes, setCodes]           = useState<SessionCode[]>([]);
  const [loading, setLoading]       = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchCodes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/codes");
      if (res.ok) setCodes(await res.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCodes(); }, [fetchCodes]);

  const toggleActive = async (c: SessionCode) => {
    const res = await fetch(`/api/codes/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !c.isActive }),
    });
    if (res.ok) fetchCodes();
  };

  const deleteCode = async (id: number) => {
    if (!confirm("Delete this join code?")) return;
    await fetch(`/api/codes/${id}`, { method: "DELETE" });
    fetchCodes();
  };

  const divisionBadge = (div: string) => {
    const map: Record<string, { label: string; color: string }> = {
      all: { label: "All",       color: "rgba(0,174,240,0.25)"   },
      HA:  { label: "🏠 HA",    color: "rgba(0,119,182,0.25)"   },
      TV:  { label: "📺 TV",    color: "rgba(61,64,91,0.4)"     },
    };
    return map[div] ?? { label: div, color: "rgba(255,255,255,0.1)" };
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 sm:mb-5">
        <div>
          <h2 className="font-bold text-white text-sm sm:text-base">Session Join Codes</h2>
          <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">Generate codes for promoters to join training sessions without logging in</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-black transition-all hover:opacity-90 shadow shrink-0"
          style={{ backgroundColor: "#00AEF0" }}
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Generate Code
        </button>
      </div>

      {/* How it works note */}
      <div className="rounded-xl sm:rounded-2xl p-2.5 sm:p-4 mb-3 sm:mb-5 border" style={{ backgroundColor: "rgba(0,174,240,0.06)", borderColor: "rgba(0,174,240,0.2)" }}>
        <p className="text-[11px] sm:text-xs font-semibold" style={{ color: "#00AEF0" }}>How join codes work</p>
        <p className="text-[11px] sm:text-xs mt-0.5 sm:mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
          Share a code with promoters → they go to the app → click "Enter Code" → enter the code + their name, country, store → training begins. No login required.
        </p>
      </div>

      {loading ? (
        <div className="text-xs text-muted-foreground py-8 text-center">Loading codes…</div>
      ) : codes.length === 0 ? (
        <div className="text-center py-10 sm:py-12">
          <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🔑</div>
          <p className="font-bold text-white text-sm mb-1">No codes yet</p>
          <p className="text-xs text-muted-foreground">Generate your first join code above</p>
        </div>
      ) : (
        <div className="space-y-1.5 sm:space-y-2">
          {codes.map(c => {
            const badge = divisionBadge(c.division);
            return (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 border"
                style={{
                  backgroundColor: c.isActive ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                  borderColor: c.isActive ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
                  opacity: c.isActive ? 1 : 0.6,
                }}
              >
                <CodeBadge code={c.code} isActive={c.isActive} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs sm:text-sm text-white truncate">{c.name}</div>
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
                    <span className="text-[10px] sm:text-xs rounded-full px-1.5 sm:px-2 py-0.5 font-semibold" style={{ backgroundColor: badge.color, color: c.isActive ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.4)" }}>
                      {badge.label}
                    </span>
                    <span className="text-[10px] sm:text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                      {c.usageCount} use{c.usageCount !== 1 ? "s" : ""}
                    </span>
                    <span className="text-[10px] sm:text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleActive(c)}
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                    title={c.isActive ? "Deactivate" : "Activate"}
                  >
                    {c.isActive
                      ? <ToggleRight className="w-5 h-5" style={{ color: "#00AEF0" }} />
                      : <ToggleLeft className="w-5 h-5 text-white/30" />
                    }
                  </button>
                  <button
                    onClick={() => deleteCode(c.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {showAddModal && (
          <AddCodeModal onClose={() => setShowAddModal(false)} onCreated={fetchCodes} />
        )}
      </AnimatePresence>
    </div>
  );
}
