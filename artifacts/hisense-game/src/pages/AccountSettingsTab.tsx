import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, CheckCircle, AlertCircle, Eye, EyeOff, Save, ShieldCheck, BookOpen, Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const TOKEN_KEY = "hq_auth_token";

const ROLE_META: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  developer_admin: { label: "Dev Admin", color: "#7C3AED", icon: <ShieldCheck className="w-4 h-4" /> },
  trainer:         { label: "Trainer",   color: "#0077B6", icon: <BookOpen    className="w-4 h-4" /> },
  promoter:        { label: "Promoter",  color: "#00AEF0", icon: <Users       className="w-4 h-4" /> },
};

const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const INPUT_STYLE: React.CSSProperties = {
  backgroundColor: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#ffffff",
};

function PasswordInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="new-password"
        className="w-full rounded-xl px-4 py-2.5 pr-10 text-sm font-medium outline-none"
        style={INPUT_STYLE}
      />
      <button type="button" onClick={() => setShow(v => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-80 transition-opacity">
        {show ? <EyeOff className="w-4 h-4 text-white" /> : <Eye className="w-4 h-4 text-white" />}
      </button>
    </div>
  );
}

export default function AccountSettingsTab() {
  const { user, token, refreshUser } = useAuth();

  // Profile section
  const [name,  setName]  = useState(user?.name  ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [profileStatus, setProfileStatus] = useState<"idle" | "saving" | "ok" | "err">("idle");
  const [profileErr, setProfileErr] = useState("");

  // Password section
  const [currentPw,   setCurrentPw]   = useState("");
  const [newPw,       setNewPw]       = useState("");
  const [confirmPw,   setConfirmPw]   = useState("");
  const [pwStatus,    setPwStatus]    = useState<"idle" | "saving" | "ok" | "err">("idle");
  const [pwErr,       setPwErr]       = useState("");

  const rm = ROLE_META[user?.role ?? "promoter"] ?? ROLE_META.promoter;

  async function callMe(body: Record<string, string>) {
    return fetch("/api/auth/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileStatus("saving"); setProfileErr("");
    const trimName = name.trim(), trimEmail = email.trim().toLowerCase();
    if (!trimName) { setProfileStatus("err"); setProfileErr("Name cannot be empty"); return; }
    const res = await callMe({ name: trimName, email: trimEmail });
    const data = await res.json();
    if (!res.ok) { setProfileStatus("err"); setProfileErr(data.error ?? "Failed to save"); return; }
    // Update stored token with fresh one
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    await refreshUser?.();
    setProfileStatus("ok");
    setTimeout(() => setProfileStatus("idle"), 3000);
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwErr(""); setPwStatus("saving");
    if (newPw !== confirmPw) { setPwStatus("err"); setPwErr("New passwords don't match"); return; }
    if (newPw.length < 8)     { setPwStatus("err"); setPwErr("New password must be at least 8 characters"); return; }
    const res = await callMe({ currentPassword: currentPw, newPassword: newPw });
    const data = await res.json();
    if (!res.ok) { setPwStatus("err"); setPwErr(data.error ?? "Failed to update password"); return; }
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    setPwStatus("ok");
    setTimeout(() => setPwStatus("idle"), 3000);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">

      {/* ── Who you are ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 p-5 rounded-2xl"
        style={{ background: "rgba(255,255,255,0.03)", border: CARD_BDR }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shrink-0"
          style={{ backgroundColor: `${rm.color}22`, color: rm.color, border: `1px solid ${rm.color}33` }}>
          {(user?.name?.[0] ?? "?").toUpperCase()}
        </div>
        <div>
          <p className="font-black text-white text-lg">{user?.name}</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{user?.email}</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${rm.color}18`, color: rm.color }}>
              {rm.icon}{rm.label}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "#94A3B8" }}>
              {user?.country === "all" ? "All Countries" : user?.country}
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Profile details ── */}
      <motion.form onSubmit={saveProfile}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="rounded-2xl p-5 space-y-4"
        style={{ background: "rgba(255,255,255,0.03)", border: CARD_BDR }}>
        <div className="flex items-center gap-2.5 mb-1">
          <User className="w-4 h-4" style={{ color: "#00D4B8" }} />
          <h3 className="font-black text-white">Profile Details</h3>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>Display Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl px-4 py-2.5 text-sm font-medium outline-none"
            style={INPUT_STYLE} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-xl px-4 py-2.5 pl-10 text-sm font-medium outline-none"
              style={INPUT_STYLE} />
          </div>
          <p className="text-xs mt-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
            Changing your email will update your login credentials immediately.
          </p>
        </div>

        {/* Status */}
        {profileStatus === "ok" && (
          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "#10B981" }}>
            <CheckCircle className="w-4 h-4" /> Profile updated successfully
          </div>
        )}
        {profileStatus === "err" && (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#EF4444" }}>
            <AlertCircle className="w-4 h-4" /> {profileErr}
          </div>
        )}

        <button type="submit" disabled={profileStatus === "saving"}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
          style={{ backgroundColor: "#00D4B8", color: "#000" }}>
          <Save className="w-4 h-4" />
          {profileStatus === "saving" ? "Saving…" : "Save Profile"}
        </button>
      </motion.form>

      {/* ── Change password ── */}
      <motion.form onSubmit={savePassword}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl p-5 space-y-4"
        style={{ background: "rgba(255,255,255,0.03)", border: CARD_BDR }}>
        <div className="flex items-center gap-2.5 mb-1">
          <Lock className="w-4 h-4" style={{ color: "#F59E0B" }} />
          <h3 className="font-black text-white">Change Password</h3>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>Current Password</label>
          <PasswordInput value={currentPw} onChange={setCurrentPw} placeholder="Enter your current password" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>New Password</label>
          <PasswordInput value={newPw} onChange={setNewPw} placeholder="At least 8 characters" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>Confirm New Password</label>
          <PasswordInput value={confirmPw} onChange={setConfirmPw} placeholder="Repeat new password" />
        </div>

        {/* Strength hint */}
        {newPw.length > 0 && (
          <div className="flex gap-1">
            {[8, 12, 16].map((threshold, i) => (
              <div key={i} className="h-1 flex-1 rounded-full transition-colors"
                style={{ backgroundColor: newPw.length >= threshold ? ["#EF4444", "#F59E0B", "#10B981"][i] : "rgba(255,255,255,0.1)" }} />
            ))}
            <p className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              {newPw.length < 8 ? "Too short" : newPw.length < 12 ? "Fair" : newPw.length < 16 ? "Good" : "Strong"}
            </p>
          </div>
        )}

        {/* Status */}
        {pwStatus === "ok" && (
          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "#10B981" }}>
            <CheckCircle className="w-4 h-4" /> Password updated successfully
          </div>
        )}
        {pwStatus === "err" && (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#EF4444" }}>
            <AlertCircle className="w-4 h-4" /> {pwErr}
          </div>
        )}

        <button type="submit" disabled={pwStatus === "saving" || !currentPw || !newPw || !confirmPw}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
          style={{ backgroundColor: "#F59E0B", color: "#000" }}>
          <Lock className="w-4 h-4" />
          {pwStatus === "saving" ? "Updating…" : "Update Password"}
        </button>
      </motion.form>
    </div>
  );
}
