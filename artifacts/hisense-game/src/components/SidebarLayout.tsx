import { type ReactNode, useState, useEffect, useRef } from "react";
import {
  Search, Bell, MessageCircle, X, Tv, Thermometer, Wind,
  Menu, Home, Package, BarChart2, GraduationCap, HelpCircle,
  Megaphone, Shield, Zap, LogOut, User, ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarNav, { type NavItem } from "./SidebarNav";
import ChatWidget from "./ChatWidget";
import { useAuth } from "@/context/AuthContext";
import { fuzzyFilter } from "@/utils/fuzzySearch";
import { ALL_TV_PRODUCTS } from "@/data/tvSpecData";
import { ALL_COOLING_PRODUCTS } from "@/data/coolingSpecData";
import { ALL_WM_PRODUCTS } from "@/data/wmSpecData";

// ── Search index ─────────────────────────────────────────────────────────────
interface SearchItem {
  id: string;
  name: string;
  subtitle: string;
  category: "TV" | "Cooling" | "Washing";
  icon: ReactNode;
  searchText: string;
}

const SEARCH_INDEX: SearchItem[] = [
  ...ALL_TV_PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    subtitle: `${p.tier} · ${(p.display?.resolution ?? "")}`,
    category: "TV" as const,
    icon: <Tv className="w-3.5 h-3.5" />,
    searchText: [p.name, p.tier, JSON.stringify(p.display ?? {}), JSON.stringify(p.highlights ?? [])].join(" "),
  })),
  ...ALL_COOLING_PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    subtitle: `${p.typeLabel} · ${p.model}`,
    category: "Cooling" as const,
    icon: <Thermometer className="w-3.5 h-3.5" />,
    searchText: [p.name, p.typeLabel, p.model, JSON.stringify(p.features ?? [])].join(" "),
  })),
  ...ALL_WM_PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    subtitle: `${p.typeLabel} · ${p.model}`,
    category: "Washing" as const,
    icon: <Wind className="w-3.5 h-3.5" />,
    searchText: [p.name, p.typeLabel, p.model, JSON.stringify(p.features ?? {})].join(" "),
  })),
];

const CAT_COLOR: Record<string, string> = {
  TV:      "#0095D5",
  Cooling: "#00D4B8",
  Washing: "#6366F1",
};

// ── Mobile nav items ──────────────────────────────────────────────────────────
interface MobileNavItem {
  id: NavItem;
  label: string;
  icon: React.ElementType;
  action: () => void;
  color?: string;
  divider?: boolean;
}

// ── Props ────────────────────────────────────────────────────────────────────
interface SidebarLayoutProps {
  active: NavItem;
  children: ReactNode;
  onHome: () => void;
  onSpecIQ: () => void;
  onCompareIQ: () => void;
  onPitchIQ: () => void;
  onTrainingIQ: () => void;
  onHowItWorks: () => void;
  onAdmin: () => void;
  onLogout?: () => void;
  hideTopBar?: boolean;
  compactSidebar?: boolean;
  externalChatTrigger?: { prompt?: string; greeting?: string; key: string };
  onSearch?: (query: string) => void;
}

export default function SidebarLayout({
  active, children,
  onHome, onSpecIQ, onCompareIQ, onPitchIQ, onTrainingIQ, onHowItWorks, onAdmin, onLogout,
  hideTopBar = false,
  compactSidebar = false,
  externalChatTrigger,
  onSearch,
}: SidebarLayoutProps) {
  const { user } = useAuth();

  const [chatOpen,     setChatOpen]    = useState(false);
  const [chatPrompt,   setChatPrompt]  = useState<string | undefined>(undefined);
  const [chatGreeting, setChatGreeting] = useState<string | undefined>(undefined);
  const [mobileOpen,   setMobileOpen]  = useState(false);

  // ── Search state ──────────────────────────────────────────────────────────
  const [searchQuery,  setSearchQuery]  = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const results = searchQuery.trim().length >= 2
    ? fuzzyFilter(SEARCH_INDEX, searchQuery, item => item.searchText, 0.30).slice(0, 6)
    : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function handleSearchSubmit(query = searchQuery) {
    if (!query.trim()) return;
    setDropdownOpen(false);
    if (onSearch) {
      onSearch(query.trim());
    } else {
      onSpecIQ();
    }
  }

  // ── Chat ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (externalChatTrigger) {
      setChatPrompt(externalChatTrigger.prompt);
      setChatGreeting(externalChatTrigger.greeting);
      setChatOpen(true);
    }
  }, [externalChatTrigger?.key]);

  function openChat(opts?: { prompt?: string; greeting?: string }) {
    setChatPrompt(opts?.prompt);
    setChatGreeting(opts?.greeting);
    setChatOpen(true);
  }

  // ── Mobile nav items (used in drawer) ────────────────────────────────────
  const mobileNavItems: MobileNavItem[] = [
    { id: "home",       label: "Home",         icon: Home,          action: () => { onHome(); setMobileOpen(false); } },
    { id: "specIQ",     label: "Spec IQ",       icon: Package,       action: () => { onSpecIQ(); setMobileOpen(false); } },
    { id: "compareIQ",  label: "Compare IQ",    icon: BarChart2,     action: () => { onCompareIQ(); setMobileOpen(false); } },
    { id: "pitchIQ",    label: "Pitch IQ",      icon: Megaphone,     action: () => { onPitchIQ(); setMobileOpen(false); } },
    { id: "trainingIQ", label: "Training IQ",   icon: GraduationCap, action: () => { onTrainingIQ(); setMobileOpen(false); } },
    { id: "howItWorks", label: "How it Works",  icon: HelpCircle,    action: () => { onHowItWorks(); setMobileOpen(false); } },
    { id: "objectionIQ",label: "Objection IQ",  icon: Shield,        action: () => { openChat({ greeting: "I'm here to help you handle customer objections. What objection are you facing — tell me the exact pushback and I'll give you the response to use." }); setMobileOpen(false); } },
    { id: "quickIQ",    label: "Quick IQ",      icon: Zap,           action: () => { openChat({ greeting: "Quick IQ ready! Ask me anything — product specs, a competitor comparison, a key selling point, or a closing line. What do you need?" }); setMobileOpen(false); } },
    { id: "profile",    label: "Admin / Profile",icon: User,         action: () => { onAdmin(); setMobileOpen(false); } },
  ];

  return (
    <div className="flex" style={{ minHeight: "100vh", backgroundColor: "#0E1F33" }}>
      {/* Desktop sidebar — hidden on small screens */}
      <div className="hidden md:flex">
        <SidebarNav
          active={active}
          onHome={onHome}
          onSpecIQ={onSpecIQ}
          onCompareIQ={onCompareIQ}
          onPitchIQ={onPitchIQ}
          onTrainingIQ={onTrainingIQ}
          onHowItWorks={onHowItWorks}
          onObjectionIQ={() => openChat({ greeting: "I'm here to help you handle customer objections. What objection are you facing — tell me the exact pushback and I'll give you the response to use." })}
          onQuickIQ={() => openChat({ greeting: "Quick IQ ready! Ask me anything — product specs, a competitor comparison, a key selling point, or a closing line. What do you need?" })}
          onAdmin={onAdmin}
          onLogout={onLogout}
          compact={compactSidebar}
        />
      </div>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        {!hideTopBar && (
          <div className="sticky top-0 z-30 px-4 sm:px-5 py-3.5 flex items-center gap-2 sm:gap-3"
            style={{ backgroundColor: "#091729", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex md:hidden items-center justify-center w-9 h-9 rounded-xl shrink-0 hover:bg-white/10 transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.10)" }}
              aria-label="Open menu">
              <Menu className="w-4.5 h-4.5" style={{ color: "rgba(255,255,255,0.7)" }} />
            </button>

            {/* Desktop logo area placeholder (sidebar shows the logo) */}
            <div className="hidden md:flex items-center gap-2 mr-1">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                <span className="text-white font-black text-xs">IQ</span>
              </div>
            </div>

            {/* ── Search with live dropdown ── */}
            <div className="flex-1 relative" ref={searchRef}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                style={{ color: dropdownOpen ? "rgba(0,212,184,0.7)" : "rgba(255,255,255,0.28)" }} />
              <input
                type="text"
                value={searchQuery}
                placeholder="Search products…"
                className="w-full rounded-xl py-2.5 pl-9 pr-4 text-sm focus:outline-none transition-colors"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: `1px solid ${dropdownOpen ? "rgba(0,212,184,0.45)" : "rgba(255,255,255,0.09)"}`,
                  color: "rgba(255,255,255,0.85)",
                  borderRadius: dropdownOpen && results.length > 0 ? "0.75rem 0.75rem 0 0" : "0.75rem",
                }}
                onChange={e => { setSearchQuery(e.target.value); setDropdownOpen(true); }}
                onFocus={() => setDropdownOpen(true)}
                onKeyDown={e => {
                  if (e.key === "Enter") handleSearchSubmit();
                  if (e.key === "Escape") { setDropdownOpen(false); setSearchQuery(""); }
                }}
              />

              <AnimatePresence>
                {dropdownOpen && results.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 right-0 top-full z-50 overflow-hidden"
                    style={{
                      backgroundColor: "#091729",
                      border: "1px solid rgba(0,212,184,0.3)",
                      borderTop: "none",
                      borderRadius: "0 0 0.75rem 0.75rem",
                      boxShadow: "0 8px 32px rgba(0,10,30,0.7)",
                    }}>
                    {results.map((item, i) => (
                      <button
                        key={item.id}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/6"
                        style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
                        onMouseDown={e => { e.preventDefault(); handleSearchSubmit(item.name); }}>
                        <span className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                          style={{ backgroundColor: CAT_COLOR[item.category] + "22", color: CAT_COLOR[item.category] }}>
                          {item.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold truncate" style={{ color: "#fff" }}>{item.name}</p>
                          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.42)" }}>{item.subtitle}</p>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full shrink-0 font-semibold"
                          style={{ backgroundColor: CAT_COLOR[item.category] + "18", color: CAT_COLOR[item.category] }}>
                          {item.category}
                        </span>
                      </button>
                    ))}
                    <button
                      className="w-full px-4 py-2.5 text-xs font-bold text-left transition-colors hover:bg-white/6"
                      style={{ color: "#00D4B8", borderTop: "1px solid rgba(255,255,255,0.06)" }}
                      onMouseDown={e => { e.preventDefault(); handleSearchSubmit(); }}>
                      View all results for "{searchQuery}" →
                    </button>
                  </motion.div>
                )}
                {dropdownOpen && searchQuery.trim().length >= 2 && results.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 right-0 top-full z-50 px-4 py-3 text-xs text-center"
                    style={{
                      backgroundColor: "#091729",
                      border: "1px solid rgba(255,255,255,0.09)",
                      borderTop: "none",
                      borderRadius: "0 0 0.75rem 0.75rem",
                      color: "rgba(255,255,255,0.42)",
                    }}>
                    No products found — try "TV", "fridge", or a model name
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="p-2.5 rounded-xl transition-colors hover:bg-white/8 shrink-0 hidden sm:flex"
              style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
              <Bell className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>

            <button onClick={onAdmin}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl transition-colors hover:bg-white/8 shrink-0"
              style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                style={{ backgroundColor: "#00D4B8" }}>
                {user ? user.name[0]?.toUpperCase() : "P"}
              </div>
              <div className="hidden sm:block text-left leading-none">
                <p className="text-xs font-bold" style={{ color: "#ffffff" }}>{user?.name ?? "Guest"}</p>
                <p className="text-xs" style={{ color: "#00D4B8" }}>
                  {user ? (user.role === "developer_admin" ? "Dev Admin" : user.role) : "Promoter"}
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Page content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>

      {/* ── Mobile nav drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer-panel"
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 left-0 bottom-0 z-50 md:hidden flex flex-col"
              style={{ width: 280, backgroundColor: "#091729", borderRight: "1px solid rgba(255,255,255,0.08)" }}>

              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                    <span className="text-white font-black text-xs">IQ</span>
                  </div>
                  <span className="font-black text-base" style={{ color: "#00D4B8" }}>SalesIQ</span>
                </div>
                <button onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                  <X className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
                </button>
              </div>

              {/* Nav items */}
              <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
                {mobileNavItems.map(item => {
                  const isActive = active === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-semibold transition-all"
                      style={{
                        backgroundColor: isActive ? "rgba(0,212,184,0.12)" : "transparent",
                        color: isActive ? "#00D4B8" : "rgba(255,255,255,0.65)",
                        borderLeft: `2px solid ${isActive ? "#00D4B8" : "transparent"}`,
                      }}>
                      <Icon className="w-4 h-4 shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Bottom: user + logout */}
              <div className="px-4 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                    style={{ backgroundColor: "#00D4B8" }}>
                    {user ? user.name[0]?.toUpperCase() : "P"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate" style={{ color: "#ffffff" }}>{user?.name ?? "Guest"}</p>
                    <p className="text-xs truncate" style={{ color: "#00D4B8" }}>
                      {user ? (user.role === "developer_admin" ? "Dev Admin" : user.role) : "Promoter"}
                    </p>
                  </div>
                </div>
                {onLogout && (
                  <button onClick={() => { onLogout!(); setMobileOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors hover:bg-white/8"
                    style={{ color: "rgba(255,255,255,0.45)" }}>
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Global Floating Chatbot ── */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-24 right-5 z-50 overflow-hidden rounded-2xl shadow-2xl"
            style={{ width: 380, maxWidth: "calc(100vw - 40px)", height: "min(580px, calc(100vh - 110px))", border: "1px solid rgba(0,212,184,0.25)", backgroundColor: "#091729" }}>

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3"
              style={{ backgroundColor: "#091729", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                  <MessageCircle className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <p className="text-xs font-black" style={{ color: "#ffffff" }}>SalesIQ Assistant</p>
                  <p className="text-xs" style={{ color: "#00D4B8" }}>AI-powered selling help</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                <X className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
              </button>
            </div>

            {/* Quick navigation pills */}
            <div className="flex items-center gap-1.5 px-3 py-2 overflow-x-auto"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", backgroundColor: "rgba(0,0,0,0.15)" }}>
              <span className="text-xs shrink-0" style={{ color: "rgba(255,255,255,0.3)" }}>Go to:</span>
              {[
                { label: "Spec IQ", icon: Package, action: () => { setChatOpen(false); onSpecIQ(); } },
                { label: "Training IQ", icon: GraduationCap, action: () => { setChatOpen(false); onTrainingIQ(); } },
                { label: "Compare IQ", icon: BarChart2, action: () => { setChatOpen(false); onCompareIQ(); } },
              ].map(({ label, icon: Icon, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 transition-all hover:opacity-90"
                  style={{ backgroundColor: "rgba(0,212,184,0.1)", border: "1px solid rgba(0,212,184,0.2)", color: "#00D4B8" }}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                  <ChevronRight className="w-2.5 h-2.5 opacity-60" />
                </button>
              ))}
            </div>

            <ChatWidget
              key={`${chatPrompt ?? ""}-${chatGreeting ?? ""}`}
              initialPrompt={chatPrompt}
              greeting={chatGreeting}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat bubble trigger */}
      <motion.button
        onClick={() => chatOpen ? setChatOpen(false) : openChat()}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)", border: "2px solid rgba(255,255,255,0.15)" }}
        title="SalesIQ Assistant">
        <AnimatePresence mode="wait" initial={false}>
          {chatOpen
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <X className="w-6 h-6 text-white" />
              </motion.span>
            : <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <MessageCircle className="w-6 h-6 text-white" />
              </motion.span>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
