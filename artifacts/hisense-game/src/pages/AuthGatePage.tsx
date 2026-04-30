import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, User, MapPin, Store, BarChart2, CheckCircle, Clock, Briefcase, Tv2, WashingMachine, LayoutGrid } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ACCENT = "#00D4B8";
const ACCENT_DARK = "#009E8A";
const BG = "#091729";
const CARD_BG = "rgba(255,255,255,0.04)";
const CARD_BORDER = "rgba(255,255,255,0.08)";
const LABEL_CLR = "rgba(255,255,255,0.55)";
const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

const DESCRIPTION_OPTIONS = [
  "Promoter",
  "Manager",
  "Brand Ambassador",
  "Hisense Trainer",
  "Hisense Staff",
  "Other",
];

type Tab = "login" | "signup";
type SignupState = "form" | "pending";

const inputBase: React.CSSProperties = {
  backgroundColor: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  color: "#ffffff",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  width: "100%",
};

function InputField({
  label, type = "text", value, onChange, placeholder, icon: Icon,
  rightEl, required = true, autoComplete,
}: {
  label: string; type?: string; value: string; onChange: (v: string) => void;
  placeholder?: string; icon: React.ElementType; rightEl?: React.ReactNode; required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: LABEL_CLR }}>{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
        <input
          type={type} required={required} value={value} autoComplete={autoComplete}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="pl-9 pr-10 py-2.5 text-sm"
          style={inputBase}
          onFocus={e => {
            e.currentTarget.style.borderColor = ACCENT;
            e.currentTarget.style.boxShadow = `0 0 0 3px rgba(0,212,184,0.12)`;
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {rightEl && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</div>}
      </div>
    </div>
  );
}

interface Props {
  onLoginSuccess: () => void;
}

export default function AuthGatePage({ onLoginSuccess }: Props) {
  const { login, register } = useAuth();
  const [tab, setTab] = useState<Tab>("login");

  const [loginEmail, setLoginEmail]       = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw]     = useState(false);
  const [loginLoading, setLoginLoading]   = useState(false);
  const [loginError, setLoginError]       = useState("");
  const [pendingMsg, setPendingMsg]       = useState("");

  const [regName, setRegName]               = useState("");
  const [regEmail, setRegEmail]             = useState("");
  const [regPassword, setRegPassword]       = useState("");
  const [regCountry, setRegCountry]         = useState("");
  const [regDescription, setRegDescription] = useState("");
  const [regStore, setRegStore]             = useState("");
  const [regDivision, setRegDivision]       = useState("");
  const [showRegPw, setShowRegPw]           = useState(false);
  const [regLoading, setRegLoading]         = useState(false);
  const [regError, setRegError]             = useState("");
  const [regState, setRegState]             = useState<SignupState>("form");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(""); setPendingMsg("");
    setLoginLoading(true);
    const result = await login(loginEmail.trim(), loginPassword);
    setLoginLoading(false);
    if (result.pendingApproval) {
      setPendingMsg(result.error ?? "Your account is pending admin approval.");
      return;
    }
    if (result.error) { setLoginError(result.error); return; }
    onLoginSuccess();
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setRegError("");
    setRegLoading(true);
    const result = await register({ email: regEmail.trim(), password: regPassword, name: regName.trim(), country: regCountry, store: regStore.trim(), description: regDescription, division: regDescription === "Promoter" ? regDivision || undefined : undefined });
    setRegLoading(false);
    if (result.error) { setRegError(result.error); return; }
    setRegState("pending");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
      style={{ backgroundColor: BG, backgroundImage: "radial-gradient(ellipse at 60% 20%, rgba(0,212,184,0.06) 0%, transparent 60%)" }}>

      {/* Logo */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
        <div className="inline-flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK})` }}>
            <BarChart2 className="w-6 h-6 text-white" />
          </div>
          <div className="text-left leading-tight">
            <div className="font-black text-white text-xl tracking-tight">Hisense</div>
            <div className="font-black text-xl tracking-tight" style={{ color: ACCENT }}>SalesIQ</div>
          </div>
        </div>
        <p className="text-xs font-semibold tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
          KNOW MORE. SELL BETTER.
        </p>
      </motion.div>

      {/* Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
        className="w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}`, backdropFilter: "blur(12px)" }}>

        {/* Tab bar */}
        <div className="flex border-b" style={{ borderColor: CARD_BORDER }}>
          {(["login", "signup"] as Tab[]).map(t => (
            <button key={t} onClick={() => { setTab(t); setLoginError(""); setRegError(""); setPendingMsg(""); }}
              className="flex-1 py-3.5 text-sm font-bold transition-all"
              style={{
                color: tab === t ? ACCENT : "rgba(255,255,255,0.35)",
                borderBottom: tab === t ? `2px solid ${ACCENT}` : "2px solid transparent",
                backgroundColor: "transparent",
              }}>
              {t === "login" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {/* ── LOGIN TAB ── */}
            {tab === "login" && (
              <motion.div key="login" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}>
                {pendingMsg ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-4">
                    <Clock className="w-10 h-10 mx-auto mb-3" style={{ color: ACCENT }} />
                    <p className="font-bold text-white mb-2">Pending Approval</p>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{pendingMsg}</p>
                    <button onClick={() => setPendingMsg("")}
                      className="mt-4 text-xs font-semibold hover:opacity-70 transition-opacity"
                      style={{ color: ACCENT }}>
                      ← Back to Sign In
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="mb-5">
                      <h2 className="font-black text-lg text-white mb-0.5">Welcome back</h2>
                      <p className="text-xs" style={{ color: LABEL_CLR }}>Sign in to your Hisense SalesIQ account</p>
                    </div>

                    <InputField label="Email address" type="email" value={loginEmail} onChange={setLoginEmail}
                      placeholder="your@email.com" icon={Mail} autoComplete="email" />

                    <InputField label="Password" type={showLoginPw ? "text" : "password"} value={loginPassword}
                      onChange={setLoginPassword} placeholder="••••••••" icon={Lock} autoComplete="current-password"
                      rightEl={
                        <button type="button" onClick={() => setShowLoginPw(v => !v)}
                          className="opacity-40 hover:opacity-80 transition-opacity">
                          {showLoginPw ? <EyeOff className="w-4 h-4 text-white" /> : <Eye className="w-4 h-4 text-white" />}
                        </button>
                      } />

                    {loginError && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                        className="text-xs font-semibold px-3 py-2 rounded-lg"
                        style={{ backgroundColor: "rgba(239,68,68,0.12)", color: "#FCA5A5", border: "1px solid rgba(239,68,68,0.2)" }}>
                        {loginError}
                      </motion.div>
                    )}

                    <button type="submit" disabled={loginLoading}
                      className="w-full py-3 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 mt-2"
                      style={{ backgroundColor: ACCENT }}>
                      {loginLoading ? "Signing in…" : "Sign In"}
                    </button>

                    <p className="text-center text-xs" style={{ color: LABEL_CLR }}>
                      Don't have an account?{" "}
                      <button type="button" onClick={() => setTab("signup")}
                        className="font-bold hover:opacity-80 transition-opacity" style={{ color: ACCENT }}>
                        Create one
                      </button>
                    </p>
                  </form>
                )}
              </motion.div>
            )}

            {/* ── SIGN UP TAB ── */}
            {tab === "signup" && (
              <motion.div key="signup" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
                {regState === "pending" ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-4">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3" style={{ color: ACCENT }} />
                    <p className="font-black text-white text-lg mb-2">Request Submitted!</p>
                    <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Your account is pending admin approval.
                    </p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                      You'll be able to sign in once your trainer or admin approves your account.
                    </p>
                    <button onClick={() => { setRegState("form"); setTab("login"); }}
                      className="mt-5 text-xs font-bold hover:opacity-80 transition-opacity"
                      style={{ color: ACCENT }}>
                      ← Back to Sign In
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-3.5">
                    <div className="mb-4">
                      <h2 className="font-black text-lg text-white mb-0.5">Create account</h2>
                      <p className="text-xs" style={{ color: LABEL_CLR }}>Your request will be reviewed by an admin</p>
                    </div>

                    {/* ── 1. Role / Description — first so the form adapts ── */}
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: LABEL_CLR }}>
                        Your role / description
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 z-10" style={{ color: "rgba(255,255,255,0.3)" }} />
                        <select required value={regDescription} onChange={e => setRegDescription(e.target.value)}
                          className="pl-9 pr-4 py-2.5 text-sm appearance-none"
                          style={{ ...inputBase, color: regDescription ? "#ffffff" : "rgba(255,255,255,0.35)" }}
                          onFocus={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,212,184,0.12)"; }}
                          onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}>
                          <option value="" style={{ backgroundColor: "#091729" }}>Select your role…</option>
                          {DESCRIPTION_OPTIONS.map(opt => (
                            <option key={opt} value={opt} style={{ backgroundColor: "#091729" }}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* ── 2. Common fields ── */}
                    <InputField label="Full name" value={regName} onChange={setRegName}
                      placeholder="e.g. Ahmed Al-Farsi" icon={User} />

                    <InputField label="Email address" type="email" value={regEmail} onChange={setRegEmail}
                      placeholder="your@email.com" icon={Mail} />

                    <InputField label="Password" type={showRegPw ? "text" : "password"} value={regPassword}
                      onChange={setRegPassword} placeholder="Min 6 characters" icon={Lock} autoComplete="new-password"
                      rightEl={
                        <button type="button" onClick={() => setShowRegPw(v => !v)}
                          className="opacity-40 hover:opacity-80 transition-opacity">
                          {showRegPw ? <EyeOff className="w-4 h-4 text-white" /> : <Eye className="w-4 h-4 text-white" />}
                        </button>
                      } />

                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: LABEL_CLR }}>Country</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 z-10" style={{ color: "rgba(255,255,255,0.3)" }} />
                        <select required value={regCountry} onChange={e => setRegCountry(e.target.value)}
                          className="pl-9 pr-4 py-2.5 text-sm appearance-none"
                          style={{ ...inputBase, color: regCountry ? "#ffffff" : "rgba(255,255,255,0.35)" }}
                          onFocus={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,212,184,0.12)"; }}
                          onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}>
                          <option value="" style={{ backgroundColor: "#091729" }}>Select your country…</option>
                          {GCC_COUNTRIES.map(c => <option key={c} value={c} style={{ backgroundColor: "#091729" }}>{c}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* ── 3. Store — only for Promoters ── */}
                    {regDescription === "Promoter" && (
                      <InputField label="Store / Location" value={regStore} onChange={setRegStore}
                        placeholder="e.g. LuLu Hypermarket, Dubai" icon={Store} />
                    )}

                    {/* ── 4. Division — only for Promoters ── */}
                    {regDescription === "Promoter" && (
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: LABEL_CLR }}>
                          Which products do you sell?
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {([
                            { id: "HA",   Icon: WashingMachine, label: "Home Appliances", short: "HA",     bg: "#0077B6" },
                            { id: "AV",   Icon: Tv2,            label: "Audio & Visual",  short: "AV",     bg: "#7B2FF7" },
                            { id: "both", Icon: LayoutGrid,     label: "Both",            short: "HA+AV",  bg: ACCENT_DARK },
                          ] as const).map(({ id, Icon, short, bg }) => {
                            const active = regDivision === id;
                            return (
                              <button key={id} type="button" onClick={() => setRegDivision(id)}
                                className="flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all text-xs font-bold"
                                style={{
                                  backgroundColor: active ? `${bg}22` : "rgba(255,255,255,0.03)",
                                  borderColor: active ? bg : "rgba(255,255,255,0.1)",
                                  color: active ? "#fff" : "rgba(255,255,255,0.4)",
                                  boxShadow: active ? `0 0 0 1px ${bg}` : "none",
                                }}>
                                <Icon className="w-4 h-4" style={{ color: active ? bg : "rgba(255,255,255,0.3)" }} />
                                <span>{short}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {regError && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                        className="text-xs font-semibold px-3 py-2 rounded-lg"
                        style={{ backgroundColor: "rgba(239,68,68,0.12)", color: "#FCA5A5", border: "1px solid rgba(239,68,68,0.2)" }}>
                        {regError}
                      </motion.div>
                    )}

                    <button type="submit" disabled={regLoading}
                      className="w-full py-3 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 mt-1"
                      style={{ backgroundColor: ACCENT }}>
                      {regLoading ? "Submitting…" : "Submit for Approval"}
                    </button>

                    <p className="text-center text-xs" style={{ color: LABEL_CLR }}>
                      Already have an account?{" "}
                      <button type="button" onClick={() => setTab("login")}
                        className="font-bold hover:opacity-80 transition-opacity" style={{ color: ACCENT }}>
                        Sign in
                      </button>
                    </p>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="mt-6 text-center">
        <div className="text-xs font-black tracking-widest" style={{ color: "rgba(255,255,255,0.08)" }}>
          HISENSE · GO TECH AND BEYOND
        </div>
      </motion.div>
    </div>
  );
}
