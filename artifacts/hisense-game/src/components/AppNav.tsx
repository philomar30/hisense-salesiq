import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ChevronDown, BookOpen, Library, QrCode, LogOut, Users, UserCog, BarChart2 } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { useAuth } from "@/context/AuthContext";

const ROLE_LABELS: Record<string, string> = {
  developer_admin: "Dev Admin",
  trainer: "Trainer",
  promoter: "Promoter",
};

interface AppNavProps {
  playerName?: string;
  onHomeClick?: () => void;
  onAdminClick: () => void;
  onStartClick?: () => void;
  onProductLibraryClick?: () => void;
  onCompareClick?: () => void;
  onJoinCodeClick?: () => void;
  onCategorySelect?: (categoryId: string) => void;
  onLogout?: () => void;
  variant?: "light" | "dark";
}

export default function AppNav({
  playerName,
  onHomeClick,
  onAdminClick,
  onStartClick,
  onProductLibraryClick,
  onCompareClick,
  onJoinCodeClick,
  onCategorySelect,
  onLogout,
  variant = "light",
}: AppNavProps) {
  const { haCategories, tvCategories } = useCategories();
  const { user, isRole, logout } = useAuth();
  const [showTrainingDropdown, setShowTrainingDropdown] = useState(false);
  const [showSignupDropdown, setShowSignupDropdown]   = useState(false);
  const [showUserMenu, setShowUserMenu]               = useState(false);
  const dropdownRef  = useRef<HTMLDivElement>(null);
  const signupRef    = useRef<HTMLDivElement>(null);
  const userMenuRef  = useRef<HTMLDivElement>(null);

  const isLight = variant === "light";
  const canAccessAdmin = isRole("developer_admin", "trainer");

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current  && !dropdownRef.current.contains(e.target as Node))  setShowTrainingDropdown(false);
      if (signupRef.current    && !signupRef.current.contains(e.target as Node))    setShowSignupDropdown(false);
      if (userMenuRef.current  && !userMenuRef.current.contains(e.target as Node))  setShowUserMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navText     = isLight ? "#374151"   : "rgba(255,255,255,0.75)";
  const navHoverBg  = isLight ? "#F1F5F9"   : "rgba(0,212,184,0.1)";
  const navHoverText = isLight ? "#091729"  : "#ffffff";

  function NavBtn({ onClick, icon, label, active }: { onClick: () => void; icon: React.ReactNode; label: string; active?: boolean }) {
    const [hov, setHov] = useState(false);
    return (
      <button onClick={onClick}
        className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        style={{ color: (hov || active) ? navHoverText : navText, backgroundColor: (hov || active) ? navHoverBg : "transparent" }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        {icon}{label}
      </button>
    );
  }

  return (
    <nav style={{
      backgroundColor: isLight ? "#ffffff" : "#091729",
      borderBottom: isLight ? "1px solid #E2E8F0" : "1px solid rgba(0,212,184,0.12)",
      position: "sticky", top: 0, zIndex: 40,
      boxShadow: isLight ? "0 1px 8px rgba(0,0,0,0.06)" : "0 1px 8px rgba(0,0,0,0.3)",
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        {/* ── Logo ── */}
        <button onClick={onHomeClick} className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg text-white shadow-lg group-hover:scale-105 transition-transform"
            style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>H</div>
          <div className="leading-none">
            <span className="font-black text-sm tracking-tight" style={{ color: isLight ? "#091729" : "#ffffff" }}>Hisense </span>
            <span className="font-black text-sm tracking-tight" style={{ color: "#00D4B8" }}>SalesIQ</span>
          </div>
        </button>

        {/* ── Centre nav ── */}
        <div className="hidden md:flex items-center gap-1">
          {/* Training Home dropdown */}
          <div ref={dropdownRef} className="relative">
            <button onClick={() => setShowTrainingDropdown(p => !p)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              style={{ color: showTrainingDropdown ? navHoverText : navText, backgroundColor: showTrainingDropdown ? navHoverBg : "transparent" }}>
              <BookOpen className="w-3.5 h-3.5" />
              Training Home
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showTrainingDropdown ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {showTrainingDropdown && (
                <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-72 rounded-2xl shadow-xl overflow-hidden"
                  style={{ backgroundColor: isLight ? "#ffffff" : "#1A2535", border: isLight ? "1px solid #E2E8F0" : "1px solid rgba(255,255,255,0.1)", zIndex: 100 }}>
                  <button onClick={() => { onHomeClick?.(); setShowTrainingDropdown(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors border-b"
                    style={{ color: isLight ? "#0F172A" : "#ffffff", borderColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = isLight ? "#EFF6FF" : "rgba(255,255,255,0.05)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                      style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>🏠</div>
                    <div className="text-start">
                      <div className="font-bold text-xs" style={{ color: isLight ? "#0F172A" : "#ffffff" }}>Training Home</div>
                      <div className="text-xs font-normal" style={{ color: isLight ? "#64748B" : "rgba(255,255,255,0.45)" }}>Start or continue a session</div>
                    </div>
                  </button>
                  {haCategories.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1">
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94A3B8" }}>Home Appliances</p>
                      </div>
                      {haCategories.map(cat => (
                        <button key={cat.id}
                          onClick={() => { onCategorySelect?.(cat.id); setShowTrainingDropdown(false); onStartClick?.(); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                          style={{ color: isLight ? "#374151" : "rgba(255,255,255,0.8)" }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = isLight ? "#F9FAFB" : "rgba(255,255,255,0.05)"}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0"
                            style={{ background: `linear-gradient(135deg, ${cat.gradientStart}, ${cat.gradientEnd})` }}>{cat.icon}</div>
                          <span className="font-semibold">{cat.label}</span>
                        </button>
                      ))}
                    </>
                  )}
                  {tvCategories.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1 border-t" style={{ borderColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)" }}>
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94A3B8" }}>TV & Audio</p>
                      </div>
                      {tvCategories.map(cat => (
                        <button key={cat.id}
                          onClick={() => { onCategorySelect?.(cat.id); setShowTrainingDropdown(false); onStartClick?.(); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                          style={{ color: isLight ? "#374151" : "rgba(255,255,255,0.8)" }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = isLight ? "#F9FAFB" : "rgba(255,255,255,0.05)"}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0"
                            style={{ background: `linear-gradient(135deg, ${cat.gradientStart}, ${cat.gradientEnd})` }}>{cat.icon}</div>
                          <span className="font-semibold">{cat.label}</span>
                        </button>
                      ))}
                    </>
                  )}
                  <div className="h-1.5" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavBtn onClick={onProductLibraryClick ?? onHomeClick ?? (() => {})}
            icon={<Library className="w-3.5 h-3.5" />} label="Product Library" />

          {onCompareClick && (
            <NavBtn onClick={onCompareClick}
              icon={<BarChart2 className="w-3.5 h-3.5" />} label="Compare" />
          )}
        </div>

        {/* ── Right actions ── */}
        <div className="flex items-center gap-1 shrink-0">

          {playerName && (
            <span className="hidden sm:block text-xs font-semibold px-3 py-1.5 rounded-full border mr-1"
              style={{ color: "#00D4B8", borderColor: "rgba(0,212,184,0.3)", backgroundColor: "rgba(0,212,184,0.08)" }}>
              {playerName}
            </span>
          )}

          {/* Logged-in admin user menu */}
          {user ? (
            <>
              {canAccessAdmin && (
                <button onClick={onAdminClick}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border mr-1"
                  style={{ color: isLight ? "#64748B" : "rgba(255,255,255,0.5)", borderColor: isLight ? "#E2E8F0" : "rgba(255,255,255,0.1)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#00D4B8"; (e.currentTarget as HTMLButtonElement).style.color = "#00D4B8"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = isLight ? "#E2E8F0" : "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLButtonElement).style.color = isLight ? "#64748B" : "rgba(255,255,255,0.5)"; }}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              )}

              <div ref={userMenuRef} className="relative">
                <button onClick={() => setShowUserMenu(v => !v)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-colors"
                  style={{ borderColor: "rgba(0,212,184,0.3)", backgroundColor: "rgba(0,212,184,0.06)" }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white"
                    style={{ backgroundColor: "#00D4B8" }}>{user.name[0]?.toUpperCase()}</div>
                  <div className="hidden sm:block text-start leading-none">
                    <p className="text-xs font-bold" style={{ color: isLight ? "#091729" : "#ffffff" }}>{user.name}</p>
                    <p className="text-xs" style={{ color: "#00D4B8" }}>{ROLE_LABELS[user.role] ?? user.role}</p>
                  </div>
                  <ChevronDown className={`w-3 h-3 transition-transform ${showUserMenu ? "rotate-180" : ""}`} style={{ color: "#64748B" }} />
                </button>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-xl overflow-hidden"
                      style={{ backgroundColor: isLight ? "#ffffff" : "#1A2535", border: isLight ? "1px solid #E2E8F0" : "1px solid rgba(255,255,255,0.1)", zIndex: 100 }}>
                      <div className="px-4 py-3 border-b" style={{ borderColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)" }}>
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white"
                            style={{ backgroundColor: "#00D4B8" }}>{user.name[0]?.toUpperCase()}</div>
                          <div>
                            <p className="font-bold text-sm" style={{ color: isLight ? "#0F172A" : "#ffffff" }}>{user.name}</p>
                            <p className="text-xs" style={{ color: isLight ? "#64748B" : "rgba(255,255,255,0.45)" }}>{user.email}</p>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: "rgba(0,212,184,0.1)", color: "#00D4B8" }}>
                            {ROLE_LABELS[user.role] ?? user.role}
                          </span>
                          {user.country !== "all" && (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)", color: isLight ? "#64748B" : "rgba(255,255,255,0.5)" }}>{user.country}</span>
                          )}
                        </div>
                      </div>
                      <button onClick={() => { setShowUserMenu(false); logout(); onLogout?.(); }}
                        className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-colors"
                        style={{ color: "#EF4444" }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(239,68,68,0.08)"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* ── Not logged in: Enter code · Log in · Sign up ── */
            <>
              {/* Enter code */}
              {onJoinCodeClick && (
                <button onClick={onJoinCodeClick}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-semibold transition-colors rounded-lg"
                  style={{ color: navText }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = navHoverText; (e.currentTarget as HTMLButtonElement).style.backgroundColor = navHoverBg; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = navText; (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}>
                  <QrCode className="w-3.5 h-3.5" />
                  Enter code
                </button>
              )}

              {/* Log in */}
              <button onClick={onAdminClick}
                className="px-3 py-2 text-sm font-semibold transition-colors rounded-lg"
                style={{ color: navText }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = navHoverText; (e.currentTarget as HTMLButtonElement).style.backgroundColor = navHoverBg; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = navText; (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}>
                Log in
              </button>

              {/* Sign up dropdown */}
              <div ref={signupRef} className="relative">
                <button onClick={() => setShowSignupDropdown(p => !p)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95 shadow"
                  style={{ backgroundColor: "#00D4B8" }}>
                  Sign up
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSignupDropdown ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {showSignupDropdown && (
                    <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-60 rounded-2xl shadow-xl overflow-hidden"
                      style={{ backgroundColor: isLight ? "#ffffff" : "#1A2535", border: isLight ? "1px solid #E2E8F0" : "1px solid rgba(255,255,255,0.1)", zIndex: 100 }}>

                      <div className="px-4 py-2.5 border-b" style={{ borderColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)" }}>
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94A3B8" }}>I am a…</p>
                      </div>

                      {/* Promoter */}
                      <button
                        onClick={() => { setShowSignupDropdown(false); onStartClick?.(); }}
                        className="w-full flex items-center gap-3 px-4 py-3.5 transition-colors"
                        style={{ color: isLight ? "#0F172A" : "#ffffff" }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = isLight ? "#EFF6FF" : "rgba(255,255,255,0.05)"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                          <Users className="w-4 h-4 text-white" />
                        </div>
                        <div className="text-start">
                          <p className="font-bold text-sm" style={{ color: isLight ? "#0F172A" : "#ffffff" }}>Promoter</p>
                          <p className="text-xs" style={{ color: isLight ? "#64748B" : "rgba(255,255,255,0.45)" }}>Start product training now</p>
                        </div>
                      </button>

                      {/* Trainer */}
                      <button
                        onClick={() => { setShowSignupDropdown(false); onAdminClick(); }}
                        className="w-full flex items-center gap-3 px-4 py-3.5 transition-colors border-t"
                        style={{ color: isLight ? "#0F172A" : "#ffffff", borderColor: isLight ? "#F1F5F9" : "rgba(255,255,255,0.08)" }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = isLight ? "#EEF2FF" : "rgba(255,255,255,0.05)"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: "linear-gradient(135deg, #7C3AED, #4F46E5)" }}>
                          <UserCog className="w-4 h-4 text-white" />
                        </div>
                        <div className="text-start">
                          <p className="font-bold text-sm" style={{ color: isLight ? "#0F172A" : "#ffffff" }}>Trainer / Admin</p>
                          <p className="text-xs" style={{ color: isLight ? "#64748B" : "rgba(255,255,255,0.45)" }}>Sign in to manage your team</p>
                        </div>
                      </button>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
