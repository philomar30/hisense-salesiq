import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface AppNavProps {
  playerName?: string;
  onHomeClick?: () => void;
  onAdminClick: () => void;
  onStartClick?: () => void;
  variant?: "light" | "dark";
}

const ADMIN_PASSWORD = "Hisense@Admin";

export default function AppNav({
  playerName,
  onHomeClick,
  onAdminClick,
  onStartClick,
  variant = "light",
}: AppNavProps) {
  const { t } = useLanguage();
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const handleAdminLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setShowAdminModal(false);
      setAdminPassword("");
      setAdminError("");
      onAdminClick();
    } else {
      setAdminError(t("incorrectPassword"));
    }
  };

  const isLight = variant === "light";

  return (
    <>
      <nav
        style={{
          backgroundColor: isLight ? "#ffffff" : "#0B1F3A",
          borderBottom: isLight ? "1px solid #E2E8F0" : "1px solid rgba(0,174,240,0.15)",
          position: "sticky",
          top: 0,
          zIndex: 40,
          boxShadow: isLight ? "0 1px 8px rgba(0,0,0,0.06)" : "0 1px 8px rgba(0,0,0,0.3)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={onHomeClick}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg text-white shadow-lg group-hover:scale-105 transition-transform"
              style={{ background: "linear-gradient(135deg, #00AEF0, #0077B6)" }}
            >
              H
            </div>
            <div className="leading-none">
              <span
                className="font-black text-sm tracking-tight"
                style={{ color: isLight ? "#0B1F3A" : "#ffffff" }}
              >
                HISENSE
              </span>
              <span
                className="font-black text-sm tracking-tight ms-1"
                style={{ color: "#00AEF0" }}
              >
                QUIZTASTIC
              </span>
            </div>
          </button>

          {/* Center nav links */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: "Training Home", onClick: onHomeClick },
              { label: "Product Library", onClick: onStartClick ?? onHomeClick },
              { label: "How It Works", onClick: undefined },
            ].map(({ label, onClick }) => (
              <button
                key={label}
                onClick={onClick}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                style={{
                  color: isLight ? "#374151" : "rgba(255,255,255,0.75)",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = isLight
                    ? "#F1F5F9"
                    : "rgba(0,174,240,0.1)";
                  (e.currentTarget as HTMLButtonElement).style.color = isLight ? "#0B1F3A" : "#ffffff";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = isLight
                    ? "#374151"
                    : "rgba(255,255,255,0.75)";
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            {playerName && (
              <span
                className="hidden sm:block text-xs font-semibold px-3 py-1.5 rounded-full border"
                style={{
                  color: "#00AEF0",
                  borderColor: "rgba(0,174,240,0.3)",
                  backgroundColor: "rgba(0,174,240,0.08)",
                }}
              >
                {playerName}
              </span>
            )}

            <button
              onClick={() => { setShowAdminModal(true); setAdminError(""); setAdminPassword(""); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border"
              style={{
                color: isLight ? "#64748B" : "rgba(255,255,255,0.5)",
                borderColor: isLight ? "#E2E8F0" : "rgba(255,255,255,0.1)",
                backgroundColor: "transparent",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#00AEF0";
                (e.currentTarget as HTMLButtonElement).style.color = "#00AEF0";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = isLight ? "#E2E8F0" : "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = isLight ? "#64748B" : "rgba(255,255,255,0.5)";
              }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {onStartClick && !playerName && (
              <button
                onClick={onStartClick}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95 shadow"
                style={{ backgroundColor: "#00AEF0" }}
              >
                Start Training
                <span className="text-base">›</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Admin password modal */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "rgba(0,174,240,0.1)" }}
                  >
                    <ShieldCheck className="w-5 h-5" style={{ color: "#00AEF0" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{t("adminLogin")}</h3>
                    <p className="text-xs text-gray-500">{t("adminLoginDesc")}</p>
                  </div>
                </div>
                <button
                  onClick={() => { setShowAdminModal(false); setAdminPassword(""); setAdminError(""); }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                type="password"
                value={adminPassword}
                onChange={e => { setAdminPassword(e.target.value); setAdminError(""); }}
                onKeyDown={e => e.key === "Enter" && handleAdminLogin()}
                placeholder={t("passwordPlaceholder")}
                autoFocus
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 transition-all mb-2"
                style={{ "--tw-ring-color": "rgba(0,174,240,0.2)" } as React.CSSProperties}
              />
              {adminError && <p className="text-red-500 text-xs mb-3">{adminError}</p>}

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { setShowAdminModal(false); setAdminPassword(""); setAdminError(""); }}
                  className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  onClick={handleAdminLogin}
                  className="flex-1 font-bold py-2.5 rounded-xl text-sm text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: "#00AEF0" }}
                >
                  {t("login")}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
