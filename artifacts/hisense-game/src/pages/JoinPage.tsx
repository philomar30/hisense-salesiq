import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, ChevronRight } from "lucide-react";

interface JoinPageProps {
  onJoin: (name: string, country: string, store: string, code: string, division: string) => void;
  onBack: () => void;
}

const COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

export default function JoinPage({ onJoin, onBack }: JoinPageProps) {
  const [code, setCode]           = useState("");
  const [step, setStep]           = useState<"code" | "info">("code");
  const [codeError, setCodeError] = useState("");
  const [validating, setValidating] = useState(false);
  const [sessionInfo, setSessionInfo] = useState<{ name: string; division: string } | null>(null);

  const [name, setName]             = useState("");
  const [country, setCountry]       = useState("");
  const [store, setStore]           = useState("");
  const [infoError, setInfoError]   = useState("");

  const formatCode = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9]/g, "");

  const handleCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, "");
    setCode(raw);
    setCodeError("");
  };

  const handleJoinCode = async () => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) { setCodeError("Please enter a join code"); return; }
    setValidating(true);
    try {
      const res = await fetch(`/api/codes/validate/${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setCodeError(data.error ?? "Invalid or expired code");
      } else {
        setSessionInfo({ name: data.name, division: data.division });
        setStep("info");
      }
    } catch {
      setCodeError("Network error — please try again");
    } finally {
      setValidating(false);
    }
  };

  const handleStart = () => {
    if (!name.trim())   { setInfoError("Please enter your name"); return; }
    if (!country)       { setInfoError("Please select your country"); return; }
    if (!store.trim())  { setInfoError("Please enter your store location"); return; }
    onJoin(name.trim(), country, store.trim(), code.trim().toUpperCase(), sessionInfo?.division ?? "all");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B1220 0%, #0F2040 50%, #0B1220 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${350 + i * 180}px`,
              height: `${350 + i * 180}px`,
              border: "1px solid rgba(0,174,240,0.06)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
        <div className="absolute text-[40vw] font-black text-white/[0.02] select-none pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none">
          HQ
        </div>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-5 left-5 flex items-center gap-2 text-sm font-semibold hover:opacity-70 transition-opacity z-10"
        style={{ color: "rgba(255,255,255,0.5)" }}
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Logo */}
      <div className="mb-10 text-center relative z-10">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg"
            style={{ background: "linear-gradient(135deg, #00AEF0, #0077B6)" }}
          >
            H
          </div>
          <span className="font-black text-2xl tracking-tight text-white">
            HISENSE <span style={{ color: "#00AEF0" }}>QUIZTASTIC</span>
          </span>
        </div>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>Promoter Training Program</p>
      </div>

      <AnimatePresence mode="wait">
        {step === "code" ? (
          <motion.div
            key="code-step"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 w-full max-w-sm px-4 text-center"
          >
            <h1 className="font-black text-4xl text-white mb-2">Enter Join Code</h1>
            <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>
              Ask your trainer for the session code to get started
            </p>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={code}
                onChange={handleCodeInput}
                onKeyDown={e => e.key === "Enter" && handleJoinCode()}
                placeholder="HQ-XXXX-XXXX"
                autoFocus
                maxLength={12}
                className="flex-1 text-center text-2xl font-black tracking-[0.2em] border-2 rounded-2xl px-4 py-4 focus:outline-none transition-all uppercase"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderColor: codeError ? "#EF4444" : "rgba(0,174,240,0.35)",
                  color: "#ffffff",
                  letterSpacing: "0.15em",
                }}
                onFocus={e => { if (!codeError) e.currentTarget.style.borderColor = "#00AEF0"; }}
                onBlur={e => { if (!codeError) e.currentTarget.style.borderColor = "rgba(0,174,240,0.35)"; }}
              />
              <button
                onClick={handleJoinCode}
                disabled={validating || !code.trim()}
                className="px-5 rounded-2xl font-bold text-white flex items-center gap-2 transition-all hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: "#00AEF0" }}
              >
                {validating ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
              </button>
            </div>

            {codeError && (
              <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold mb-4" style={{ color: "#EF4444" }}>
                {codeError}
              </motion.p>
            )}

            <button
              onClick={handleJoinCode}
              disabled={validating || !code.trim()}
              className="w-full py-3.5 rounded-2xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 shadow-lg mt-2"
              style={{ backgroundColor: "#00AEF0" }}
            >
              {validating ? "Checking…" : "Join Session"}
            </button>

            <p className="mt-6 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              No code? Ask your Hisense trainer to generate one from the Admin portal
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="info-step"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 w-full max-w-sm px-4"
          >
            {/* Session badge */}
            {sessionInfo && (
              <div
                className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-5 border"
                style={{ backgroundColor: "rgba(0,174,240,0.1)", borderColor: "rgba(0,174,240,0.25)" }}
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: "rgba(0,174,240,0.2)" }}>
                  ✅
                </div>
                <div>
                  <div className="font-bold text-sm text-white">{sessionInfo.name}</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Code: {code} · {sessionInfo.division === "all" ? "All Divisions" : sessionInfo.division}</div>
                </div>
              </div>
            )}

            <h2 className="font-black text-3xl text-white mb-1">Your Details</h2>
            <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>Fill in your info to begin training</p>

            <div className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setInfoError(""); }}
                onKeyDown={e => e.key === "Enter" && handleStart()}
                placeholder="Your full name"
                autoFocus
                className="w-full border rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)", color: "#ffffff" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
              />
              <select
                value={country}
                onChange={e => { setCountry(e.target.value); setInfoError(""); }}
                className="w-full border rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none transition-all appearance-none"
                style={{
                  backgroundColor: "rgba(255,255,255,0.07)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: country ? "#ffffff" : "rgba(255,255,255,0.4)",
                }}
              >
                <option value="">Select your country</option>
                {COUNTRIES.map(c => <option key={c} value={c} style={{ color: "#000" }}>{c}</option>)}
              </select>
              <input
                type="text"
                value={store}
                onChange={e => { setStore(e.target.value); setInfoError(""); }}
                onKeyDown={e => e.key === "Enter" && handleStart()}
                placeholder="Store / showroom location"
                className="w-full border rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)", color: "#ffffff" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
              />
            </div>

            {infoError && <p className="text-sm font-semibold mt-2" style={{ color: "#EF4444" }}>{infoError}</p>}

            <button
              onClick={handleStart}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base text-white transition-all hover:opacity-90 active:scale-95 shadow-lg mt-4"
              style={{ backgroundColor: "#00AEF0" }}
            >
              Start Training <ChevronRight className="w-5 h-5" />
            </button>

            <button onClick={() => { setStep("code"); setInfoError(""); }} className="w-full text-center mt-3 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
              ← Change code
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
