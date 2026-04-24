import { type ReactNode } from "react";
import { Search, Bell } from "lucide-react";
import SidebarNav, { type NavItem } from "./SidebarNav";
import { useAuth } from "@/context/AuthContext";

interface SidebarLayoutProps {
  active: NavItem;
  children: ReactNode;
  onHome: () => void;
  onSpecIQ: () => void;
  onCompareIQ: () => void;
  onPitchIQ: () => void;
  onTrainingIQ: () => void;
  onAdmin: () => void;
  onLogout?: () => void;
  hideTopBar?: boolean;
  compactSidebar?: boolean;
}

export default function SidebarLayout({
  active, children,
  onHome, onSpecIQ, onCompareIQ, onPitchIQ, onTrainingIQ, onAdmin, onLogout,
  hideTopBar = false,
  compactSidebar = false,
}: SidebarLayoutProps) {
  const { user } = useAuth();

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

            {/* Mobile logo (shown when sidebar is hidden) */}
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
    </div>
  );
}
