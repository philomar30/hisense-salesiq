import { useState } from "react";
import { motion } from "framer-motion";
import { Tv2, WashingMachine, LayoutGrid, BarChart2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ACCENT      = "#00D4B8";
const ACCENT_DARK = "#009E8A";
const BG          = "#091729";

const DIVISIONS = [
  {
    id: "HA",
    icon: WashingMachine,
    label: "Home Appliances",
    short: "HA",
    desc: "Refrigerators, washing machines, dishwashers, Gorenje range & more",
    gradient: "linear-gradient(135deg, #0077B6 0%, #023E8A 100%)",
    glow: "rgba(0,119,182,0.25)",
  },
  {
    id: "AV",
    icon: Tv2,
    label: "Audio & Visual",
    short: "AV",
    desc: "TVs, Laser TVs, soundbars & all display / audio products",
    gradient: "linear-gradient(135deg, #7B2FF7 0%, #4A0E8F 100%)",
    glow: "rgba(123,47,247,0.25)",
  },
  {
    id: "both",
    icon: LayoutGrid,
    label: "Both Divisions",
    short: "HA + AV",
    desc: "I cover all Hisense product categories in my store",
    gradient: `linear-gradient(135deg, ${ACCENT} 0%, ${ACCENT_DARK} 100%)`,
    glow: "rgba(0,212,184,0.25)",
  },
] as const;

export default function DivisionPickerModal() {
  const { user, token, refreshUser } = useAuth();
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError]   = useState("");

  async function pick(divisionId: string) {
    setSaving(divisionId);
    setError("");
    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ division: divisionId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save your division. Please try again.");
        setSaving(null);
        return;
      }
      await refreshUser();
    } catch {
      setError("Network error. Please check your connection.");
      setSaving(null);
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
      style={{
        backgroundColor: BG,
        backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(0,212,184,0.08) 0%, transparent 65%)`,
      }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK})` }}
          >
            <BarChart2 className="w-6 h-6 text-white" />
          </div>
          <div className="text-left leading-tight">
            <div className="font-black text-white text-xl tracking-tight">Hisense</div>
            <div className="font-black text-xl tracking-tight" style={{ color: ACCENT }}>SalesIQ</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <p className="text-white font-black text-2xl mb-1">
            Hi {user?.name?.split(" ")[0]} 👋
          </p>
          <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>
            Which products do you sell at your store?
          </p>
        </motion.div>
      </motion.div>

      {/* Cards */}
      <div className="w-full max-w-sm space-y-3">
        {DIVISIONS.map((div, i) => {
          const Icon    = div.icon;
          const isBusy  = saving === div.id;
          const anyBusy = saving !== null;

          return (
            <motion.button
              key={div.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              onClick={() => !anyBusy && pick(div.id)}
              disabled={anyBusy}
              className="w-full text-left rounded-2xl border transition-all duration-200 p-5 flex items-start gap-4 group"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                borderColor: isBusy ? ACCENT : "rgba(255,255,255,0.08)",
                boxShadow: isBusy ? `0 0 0 2px ${ACCENT}, 0 8px 32px ${div.glow}` : "none",
                opacity: anyBusy && !isBusy ? 0.45 : 1,
                cursor: anyBusy ? "not-allowed" : "pointer",
              }}
              onMouseEnter={e => {
                if (!anyBusy) {
                  (e.currentTarget as HTMLElement).style.borderColor = ACCENT;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0 1px ${ACCENT}, 0 8px 28px ${div.glow}`;
                }
              }}
              onMouseLeave={e => {
                if (!isBusy) {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: div.gradient }}
              >
                {isBusy ? (
                  <div
                    className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
                    style={{ borderColor: "rgba(255,255,255,0.4)", borderTopColor: "#fff" }}
                  />
                ) : (
                  <Icon className="w-5 h-5 text-white" />
                )}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-black text-white text-base">{div.label}</span>
                  <span
                    className="text-xs font-black px-2 py-0.5 rounded-md"
                    style={{ background: div.gradient, color: "#fff" }}
                  >
                    {div.short}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {div.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-xs font-semibold px-4 py-2.5 rounded-xl w-full max-w-sm text-center"
          style={{
            backgroundColor: "rgba(239,68,68,0.12)",
            color: "#FCA5A5",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          {error}
        </motion.div>
      )}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 text-center"
      >
        <p className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.18)" }}>
          You can update this later in your account settings
        </p>
        <div className="mt-4 text-xs font-black tracking-widest" style={{ color: "rgba(255,255,255,0.06)" }}>
          HISENSE · GO TECH AND BEYOND
        </div>
      </motion.div>
    </div>
  );
}
