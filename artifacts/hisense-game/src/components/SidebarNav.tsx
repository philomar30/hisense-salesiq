import { useState } from "react";
import { Home, Package, BarChart2, Megaphone, Shield, Zap, Heart, BookOpen, User, LogOut, GraduationCap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export type NavItem =
  | "home" | "specIQ" | "compareIQ" | "pitchIQ" | "trainingIQ"
  | "objectionIQ" | "quickIQ" | "favorites" | "resources" | "profile";

interface SidebarNavProps {
  active: NavItem;
  onHome: () => void;
  onSpecIQ: () => void;
  onCompareIQ: () => void;
  onPitchIQ: () => void;
  onTrainingIQ: () => void;
  onAdmin: () => void;
  onLogout?: () => void;
  compact?: boolean;
}

const TIPS = [
  "Focus on customer needs, not just features.",
  "Lead with benefits, back up with specs.",
  "A confident demo wins more than a price drop.",
  "Compare honestly — customers trust honest sellers.",
  "Ask questions first. Recommend second.",
  "The right feature for the right customer wins every time.",
  "Know your products better than your competitors know theirs.",
];

const SIDEBAR_BG   = "#0C1015";
const ACTIVE_BG    = "rgba(0,212,184,0.12)";
const HOVER_BG     = "rgba(255,255,255,0.04)";
const ACTIVE_CLR   = "#00D4B8";
const INACTIVE_CLR = "rgba(255,255,255,0.52)";
const DIVIDER      = "rgba(255,255,255,0.07)";

function NavBtn({ id, active, label, icon: Icon, action, soon, compact }: {
  id: NavItem; active: NavItem; label: string; icon: React.ElementType;
  action: () => void; soon?: boolean; compact?: boolean;
}) {
  const [hov, setHov] = useState(false);
  const isActive = active === id;
  return (
    <button
      onClick={action}
      disabled={soon}
      title={compact ? label : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className={`w-full flex items-center rounded-xl text-sm font-semibold transition-all ${compact ? "justify-center py-2.5 px-0" : "gap-3 px-4 py-2.5 text-left"}`}
      style={{
        color: isActive ? ACTIVE_CLR : hov && !soon ? "rgba(255,255,255,0.85)" : INACTIVE_CLR,
        backgroundColor: isActive ? ACTIVE_BG : hov && !soon ? HOVER_BG : "transparent",
        borderLeft: compact ? "none" : `2px solid ${isActive ? ACTIVE_CLR : "transparent"}`,
        cursor: soon ? "default" : "pointer",
        opacity: soon ? 0.45 : 1,
      }}
    >
      <Icon className="w-4.5 h-4.5 shrink-0" style={{ width: 18, height: 18 }} />
      {!compact && (
        <>
          <span className="flex-1 truncate">{label}</span>
          {soon && (
            <span className="text-xs font-bold px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.28)", fontSize: "9px", letterSpacing: "0.05em" }}>
              SOON
            </span>
          )}
        </>
      )}
    </button>
  );
}

export default function SidebarNav({
  active, onHome, onSpecIQ, onCompareIQ, onPitchIQ, onTrainingIQ, onAdmin, onLogout,
  compact = false,
}: SidebarNavProps) {
  const { user } = useAuth();
  const tip = TIPS[new Date().getDay() % TIPS.length];

  const primary = [
    { id: "home"        as NavItem, label: "Home",          icon: Home,           action: onHome },
    { id: "specIQ"      as NavItem, label: "Spec IQ",       icon: Package,        action: onSpecIQ },
    { id: "compareIQ"   as NavItem, label: "Compare IQ",    icon: BarChart2,      action: onCompareIQ },
    { id: "pitchIQ"     as NavItem, label: "Quiz IQ",       icon: Megaphone,      action: onPitchIQ },
    { id: "trainingIQ"  as NavItem, label: "Training IQ",   icon: GraduationCap,  action: onTrainingIQ },
    { id: "objectionIQ" as NavItem, label: "Objection IQ",  icon: Shield,         action: () => {}, soon: true },
    { id: "quickIQ"     as NavItem, label: "Quick IQ",      icon: Zap,            action: () => {}, soon: true },
  ];

  const secondary = [
    { id: "favorites" as NavItem, label: "Favorites",  icon: Heart,    action: () => {}, soon: true },
    { id: "resources" as NavItem, label: "Resources",  icon: BookOpen, action: () => {}, soon: true },
    { id: "profile"   as NavItem, label: "My Profile", icon: User,     action: onAdmin },
  ];

  return (
    <div className="flex flex-col h-screen sticky top-0 shrink-0 overflow-hidden"
      style={{ width: compact ? 60 : 252, backgroundColor: SIDEBAR_BG, borderRight: `1px solid ${DIVIDER}`, transition: "width 0.2s ease" }}>

      {/* Logo */}
      <div className={`${compact ? "px-0 pt-5 pb-4 flex justify-center" : "px-5 pt-6 pb-5"}`}>
        {compact ? (
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: "linear-gradient(135deg, #00D4B8 0%, #009E8A 100%)" }}>
            <BarChart2 className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shrink-0"
                style={{ background: "linear-gradient(135deg, #00D4B8 0%, #009E8A 100%)" }}>
                <BarChart2 className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none">
                <div className="font-black text-sm tracking-tight" style={{ color: "#ffffff" }}>Hisense</div>
                <div className="font-black text-xl tracking-tight" style={{ color: "#00D4B8" }}>SalesIQ</div>
              </div>
            </div>
            <p className="text-xs mt-2.5 pl-0.5" style={{ color: "rgba(255,255,255,0.28)", letterSpacing: "0.03em" }}>
              Know More. Sell Better.
            </p>
          </>
        )}
      </div>

      <div className={`${compact ? "mx-2" : "mx-4"} h-px`} style={{ backgroundColor: DIVIDER }} />

      {/* Nav items */}
      <nav className={`flex-1 overflow-y-auto py-3 space-y-0.5 ${compact ? "px-1" : "px-2"}`}>
        {primary.map(item => <NavBtn key={item.id} active={active} {...item} compact={compact} />)}

        <div className={`${compact ? "mx-1" : "mx-2"} my-3 h-px`} style={{ backgroundColor: DIVIDER }} />

        {secondary.map(item => <NavBtn key={item.id} active={active} {...item} compact={compact} />)}
      </nav>

      {/* Sales tip — only in full mode */}
      {!compact && (
        <div className="mx-3 mb-3 p-3 rounded-xl"
          style={{ backgroundColor: "rgba(0,212,184,0.07)", border: "1px solid rgba(0,212,184,0.14)" }}>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-sm">💡</span>
            <span className="text-xs font-bold" style={{ color: "#00D4B8" }}>Sales Tip of the Day</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>{tip}</p>
        </div>
      )}

      {/* Logged-in user strip */}
      {user && (
        <div className={`mb-4 ${compact ? "mx-1 flex justify-center" : "mx-3"}`}>
          {compact ? (
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white"
              style={{ backgroundColor: "#00D4B8" }} title={user.name}>
              {user.name[0]?.toUpperCase()}
            </div>
          ) : (
            <div className="p-2.5 rounded-xl flex items-center gap-2"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${DIVIDER}` }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                style={{ backgroundColor: "#00D4B8" }}>
                {user.name[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate" style={{ color: "#ffffff" }}>{user.name}</p>
                <p className="text-xs truncate capitalize" style={{ color: "#00D4B8" }}>
                  {user.role === "developer_admin" ? "Dev Admin" : user.role}
                </p>
              </div>
              {onLogout && (
                <button onClick={onLogout} title="Sign out"
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors shrink-0">
                  <LogOut className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.35)" }} />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Logout icon in compact mode */}
      {compact && onLogout && (
        <div className="mb-4 flex justify-center">
          <button onClick={onLogout} title="Sign out"
            className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <LogOut className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
          </button>
        </div>
      )}
    </div>
  );
}
