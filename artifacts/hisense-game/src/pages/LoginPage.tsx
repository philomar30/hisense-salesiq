import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, Users, BookOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface LoginPageProps {
  onLoginSuccess: () => void;
  onGuestClick: () => void;
}

const ROLE_INFO = {
  developer_admin: { label: "Developer Admin", icon: <ShieldCheck className="w-4 h-4" />, color: "#7C3AED" },
  trainer:         { label: "Trainer",          icon: <BookOpen  className="w-4 h-4" />, color: "#0077B6" },
  promoter:        { label: "Promoter",         icon: <Users     className="w-4 h-4" />, color: "#00AEF0" },
};

export default function LoginPage({ onLoginSuccess, onGuestClick }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    onLoginSuccess();
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(135deg, #0F172A 0%, #0C1A2E 60%, #001E3C 100%)" }}>

      {/* Logo */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
        <div className="inline-flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-lg"
            style={{ backgroundColor: "#00AEF0" }}>H</div>
          <div>
            <div className="font-black text-white text-xl tracking-tight">HISENSE <span style={{ color: "#00AEF0" }}>QUIZTASTIC</span></div>
            <div className="text-xs tracking-widest font-semibold" style={{ color: "#94A3B8" }}>PROMOTER TRAINING PLATFORM</div>
          </div>
        </div>
      </motion.div>

      {/* Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="w-full max-w-sm rounded-2xl p-8 border"
        style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>

        <h2 className="font-black text-xl text-white mb-1">Sign In</h2>
        <p className="text-sm mb-6" style={{ color: "#94A3B8" }}>Access your Hisense training account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#94A3B8" }}>Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#64748B" }} />
              <input
                type="email" required autoComplete="email"
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white border outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.15)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#94A3B8" }}>Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#64748B" }} />
              <input
                type={showPw ? "text" : "password"} required autoComplete="current-password"
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm text-white border outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.15)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.boxShadow = "none"; }}
              />
              <button type="button" onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity">
                {showPw ? <EyeOff className="w-4 h-4 text-white" /> : <Eye className="w-4 h-4 text-white" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
              className="text-xs font-semibold px-3 py-2 rounded-lg"
              style={{ backgroundColor: "rgba(239,68,68,0.12)", color: "#FCA5A5", border: "1px solid rgba(239,68,68,0.2)" }}>
              {error}
            </motion.div>
          )}

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 active:scale-98 disabled:opacity-50"
            style={{ backgroundColor: "#00AEF0" }}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        {/* Role legend */}
        <div className="mt-6 pt-5 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs font-semibold mb-3" style={{ color: "#64748B" }}>ACCOUNT TYPES</p>
          <div className="space-y-2">
            {(Object.entries(ROLE_INFO) as [keyof typeof ROLE_INFO, typeof ROLE_INFO[keyof typeof ROLE_INFO]][]).map(([, info]) => (
              <div key={info.label} className="flex items-center gap-2">
                <span style={{ color: info.color }}>{info.icon}</span>
                <span className="text-xs font-semibold" style={{ color: "#94A3B8" }}>{info.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Guest entry */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="mt-6 text-center">
        <p className="text-sm" style={{ color: "#64748B" }}>
          Joining a training session?{" "}
          <button onClick={onGuestClick}
            className="font-bold transition-colors hover:opacity-80"
            style={{ color: "#00AEF0" }}>
            Enter Join Code →
          </button>
        </p>
      </motion.div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <div className="text-xs font-black tracking-widest" style={{ color: "#1E3A5F" }}>HISENSE · GO TECH AND BEYOND</div>
      </div>
    </div>
  );
}
