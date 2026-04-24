import { type ReactNode, useState, useEffect } from "react";
import { Search, Bell, MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarNav, { type NavItem } from "./SidebarNav";
import ChatWidget from "./ChatWidget";
import { useAuth } from "@/context/AuthContext";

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
}

export default function SidebarLayout({
  active, children,
  onHome, onSpecIQ, onCompareIQ, onPitchIQ, onTrainingIQ, onHowItWorks, onAdmin, onLogout,
  hideTopBar = false,
  compactSidebar = false,
  externalChatTrigger,
}: SidebarLayoutProps) {
  const { user } = useAuth();

  const [chatOpen, setChatOpen]   = useState(false);
  const [chatPrompt, setChatPrompt] = useState<string | undefined>(undefined);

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
    <div className="flex" style={{ minHeight: "100vh", backgroundColor: "#111720" }}>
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
            style={{ backgroundColor: "#0C1015", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>

            {/* Mobile logo */}
            <div className="flex md:hidden items-center gap-2 mr-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00D4B8, #009E8A)" }}>
                <span className="text-white font-black text-xs">IQ</span>
              </div>
              <span className="font-black text-sm" style={{ color: "#00D4B8" }}>SalesIQ</span>
            </div>

            <div className="flex-1 relative max-w-lg">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.28)" }} />
              <input
                type="text"
                placeholder="Search products, features, comparisons…"
                className="w-full rounded-xl py-2.5 pl-9 pr-4 text-sm focus:outline-none"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "rgba(255,255,255,0.75)",
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(0,212,184,0.45)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; }}
              />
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
            style={{ width: 380, height: 560, border: "1px solid rgba(0,212,184,0.25)", backgroundColor: "#0C1015" }}>
            <div className="flex items-center justify-between px-4 py-3"
              style={{ backgroundColor: "#0C1015", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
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
