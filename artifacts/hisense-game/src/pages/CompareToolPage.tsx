import { useState } from "react";
import { ArrowLeft, ExternalLink, BarChart2 } from "lucide-react";
import AppNav from "@/components/AppNav";

interface CompareToolPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

const COMPARE_URL = "https://fve-chatbot.replit.app/products";

export default function CompareToolPage({ onBack, onAdmin }: CompareToolPageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="wg-shell flex flex-col" style={{ minHeight: "100vh" }}>
      <AppNav variant="light" onAdminClick={onAdmin} onHomeClick={onBack} />

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0d2a4a 100%)" }} className="py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-5 hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.45)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #4F46E5)" }}>
                  <BarChart2 className="w-4 h-4 text-white" />
                </div>
                <h1 className="font-black text-3xl sm:text-4xl text-white">
                  Competitor <span style={{ color: "#00AEF0" }}>Compare</span>
                </h1>
              </div>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Compare Hisense products side-by-side against competitors
              </p>
            </div>
            <a href={COMPARE_URL} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-80"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <ExternalLink className="w-3.5 h-3.5" />
              Open full screen
            </a>
          </div>
        </div>
      </div>

      {/* Iframe */}
      <div className="flex-1 relative" style={{ backgroundColor: "#0B1F3A", minHeight: "calc(100vh - 200px)" }}>
        {!loaded && !failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin" style={{ borderColor: "rgba(0,174,240,0.3)", borderTopColor: "#00AEF0" }} />
            <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.4)" }}>Loading comparison tool…</p>
          </div>
        )}
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <div className="text-5xl">🔗</div>
            <div>
              <h3 className="font-black text-xl text-white mb-2">Open in a new tab</h3>
              <p className="text-sm max-w-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                The comparison tool works best when opened directly. Click below to launch it.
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
            style={{ height: "calc(100vh - 200px)", border: "none", display: loaded ? "block" : "none" }}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            allow="fullscreen"
          />
        )}
      </div>
    </div>
  );
}
