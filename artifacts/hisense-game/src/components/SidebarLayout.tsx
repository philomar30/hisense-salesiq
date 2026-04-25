import { type ReactNode, useState, useEffect, useRef } from "react";
import { Search, Bell, MessageCircle, X, Tv, Thermometer, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarNav, { type NavItem } from "./SidebarNav";
import ChatWidget from "./ChatWidget";
import { useAuth } from "@/context/AuthContext";
import { fuzzyFilter } from "@/utils/fuzzySearch";
import { ALL_TV_PRODUCTS } from "@/data/tvSpecData";
import { ALL_COOLING_PRODUCTS } from "@/data/coolingSpecData";
import { ALL_WM_PRODUCTS } from "@/data/wmSpecData";

// ── Build flat search index ──────────────────────────────────────────────────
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
    subtitle: `${p.tier} · ${(p.specs?.display?.resolution ?? "")}`,
    category: "TV" as const,
    icon: <Tv className="w-3.5 h-3.5" />,
    searchText: [p.name, p.tier, JSON.stringify(p.specs ?? {}), JSON.stringify(p.highlights ?? [])].join(" "),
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
    searchText: [p.name, p.typeLabel, p.model, JSON.stringify((p as Record<string,unknown>).features ?? [])].join(" "),
  })),
];

const CAT_COLOR: Record<string, string> = {
  TV:      "#0095D5",
  Cooling: "#00D4B8",
  Washing: "#6366F1",
};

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
  externalChatTrigger?: { prompt?: string; key: string };
  /** Called when user submits a search — navigate to Spec IQ with this query pre-filled */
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

  const [chatOpen,   setChatOpen]   = useState(false);
  const [chatPrompt, setChatPrompt] = useState<string | undefined>(undefined);

  // ── Search state ──────────────────────────────────────────────────────────
  const [searchQuery,   setSearchQuery]   = useState("");
  const [dropdownOpen,  setDropdownOpen]  = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const results = searchQuery.trim().length >= 2
    ? fuzzyFilter(SEARCH_INDEX, searchQuery, item => item.searchText, 0.30).slice(0, 6)
    : [];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSearchSubmit(query = searchQuery) {
    if (!query.trim()) return;
    setDropdownOpen(false);
    if (onSearch) {
      onSearch(query.trim());
    } else {
      // Fallback: navigate to Spec IQ
      onSpecIQ();
    }
  }

  // ── Chat ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (externalChatTrigger) {
      setChatPrompt(externalChatTrigger.prompt);
      setChatOpen(true);
    }
  }, [externalChatTrigger?.key]);

  function openChat(prompt?: string) {
    setChatPrompt(prompt);
    setChatOpen(true);
  }

  return (
    <div className="flex" style={{ minHeight: "100vh", backgroundColor: "#0E1F33" }}>
      {/* Sidebar — hidden on small screens, shown md+ */}
      <div className="hidden md:flex">
        <SidebarNav
          active={active}
          onHome={onHome}
          onSpecIQ={onSpecIQ}
          onCompareIQ={onCompareIQ}
          onPitchIQ={onPitchIQ}
          onTrainingIQ={onTrainingIQ}
          onHowItWorks={onHowItWorks}
          onObjectionIQ={() => openChat("Give me the top 3 customer objections I'll face today and how to handle each one in 2 sentences.")}
          onQuickIQ={() => openChat("What are the 5 most important facts a promoter needs to know about Hisense products right now?")}
          onAdmin={onAdmin}
          onLogout={onLogout}
          compact={compactSidebar}
        />
      </div>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        {!hideTopBar && (
          <div className="sticky top-0 z-30 px-5 py-3.5 flex items-center gap-3"
            style={{ backgroundColor: "#091729", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>

            {/* Mobile logo */}
            <div className="flex md:hidden items-center gap-2 mr-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                <span className="text-white font-black text-xs">IQ</span>
              </div>
              <span className="font-black text-sm" style={{ color: "#00D4B8" }}>SalesIQ</span>
            </div>

            {/* ── Search with live dropdown ── */}
            <div className="flex-1 relative max-w-lg" ref={searchRef}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                style={{ color: dropdownOpen ? "rgba(0,212,184,0.7)" : "rgba(255,255,255,0.28)" }} />
              <input
                type="text"
                value={searchQuery}
                placeholder="Search products, features, comparisons…"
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

              {/* Live results dropdown */}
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
                        onMouseDown={e => { e.preventDefault(); handleSearchSubmit(item.name); }}
                      >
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
                    {/* View all link */}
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
                    No products found — try "TV", "fridge", "washer", or a model name
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="p-2.5 rounded-xl transition-colors hover:bg-white/8"
              style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
              <Bell className="w-4 h-4" style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>

            <button onClick={onAdmin}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors hover:bg-white/8"
              style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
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
            style={{ width: 380, height: 560, border: "1px solid rgba(0,212,184,0.25)", backgroundColor: "#091729" }}>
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
            <ChatWidget key={chatPrompt ?? "default"} initialPrompt={chatPrompt} />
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
