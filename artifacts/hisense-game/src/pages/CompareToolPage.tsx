import { useState } from "react";
import { ExternalLink, BarChart2 } from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface CompareToolPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

const COMPARE_URL = "https://fve-chatbot.replit.app/products";

export default function CompareToolPage({ onBack, onAdmin }: CompareToolPageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const { logout } = useAuth();

  return (
    <SidebarLayout
      active="compareIQ"
      onHome={onBack}
      onProductIQ={() => {}}
      onCompareIQ={() => {}}
      onPitchIQ={onBack}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      hideTopBar={false}
    >
      <div style={{ display: "flex", flexDirection: "column", minHeight: "calc(100vh - 56px)" }}>

        {/* Page header */}
        <div className="px-6 py-5" style={{ background: "linear-gradient(135deg, #06111F 0%, #0B1E38 100%)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}>
                <BarChart2 className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
              </div>
              <div>
                <h1 className="font-black text-xl" style={{ color: "#ffffff" }}>
                  Compare <span style={{ color: "#00AEF0" }}>IQ</span>
                </h1>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>
                  Side-by-side Hisense vs competitor comparison
                </p>
              </div>
            </div>
            <a href={COMPARE_URL} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-80"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <ExternalLink className="w-3.5 h-3.5" />
              Open full screen
            </a>
          </div>
        </div>

        {/* Iframe area */}
        <div className="relative flex-1" style={{ backgroundColor: "#06111F", minHeight: 500 }}>
          {!loaded && !failed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin"
                style={{ borderColor: "rgba(0,174,240,0.25)", borderTopColor: "#00AEF0" }} />
              <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.35)" }}>Loading comparison tool…</p>
            </div>
          )}
          {failed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
              <div className="text-5xl">🔗</div>
              <div>
                <h3 className="font-black text-xl text-white mb-2">Open in a new tab</h3>
                <p className="text-sm max-w-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                  The comparison tool works best when opened directly.
                </p>
              </div>
              <a href={COMPARE_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#00AEF0" }}>
                <ExternalLink className="w-4 h-4" />
                Open Competitor Compare
              </a>
            </div>
          )}
          {!failed && (
            <iframe
              src={COMPARE_URL}
              title="Competitor Comparison Tool"
              className="w-full"
              style={{ height: "calc(100vh - 160px)", border: "none", display: loaded ? "block" : "none" }}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              allow="fullscreen"
            />
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
