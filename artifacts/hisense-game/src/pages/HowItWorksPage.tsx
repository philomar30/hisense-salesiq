import { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, FileText, Upload, Cpu, Wind, Thermometer, Tv, Droplets, Zap } from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface HowItWorksPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onCompare?: () => void;
  onSpecIQ?: () => void;
  onTrainingIQ?: () => void;
}

const TECH_CATEGORIES = [
  {
    id: "cooling",
    label: "Cooling Technology",
    icon: Thermometer,
    color: "#00AEF0",
    bg: "linear-gradient(135deg, #003A5C, #005C8A)",
    docs: [
      { title: "Multi Air Flow System", desc: "How cold air circulates evenly on every shelf", tag: "PDF" },
      { title: "HiFresh Zone Explained", desc: "The science behind the -2°C preservation drawer", tag: "PDF" },
      { title: "Inverter Compressor Guide", desc: "Why inverter saves 40% energy vs fixed compressor", tag: "PDF" },
    ],
  },
  {
    id: "display",
    label: "Display Technology",
    icon: Tv,
    color: "#8B5CF6",
    bg: "linear-gradient(135deg, #1E0A3C, #2D1260)",
    docs: [
      { title: "ULED vs OLED vs QLED", desc: "A clear, honest side-by-side comparison for promoters", tag: "PDF" },
      { title: "MiniLED Explained Simply", desc: "Local dimming zones in everyday language", tag: "PDF" },
      { title: "Hi-View Engine Deep Dive", desc: "Hisense's AI picture processing — what it does", tag: "PDF" },
    ],
  },
  {
    id: "washing",
    label: "Washing Machine Tech",
    icon: Droplets,
    color: "#10B981",
    bg: "linear-gradient(135deg, #022C1E, #064E3B)",
    docs: [
      { title: "Direct Motion Motor", desc: "Why fewer moving parts means longer life", tag: "PDF" },
      { title: "Steam Wash Technology", desc: "Hygiene benefits customers actually care about", tag: "PDF" },
      { title: "AI Smart Sense Program", desc: "How the machine auto-detects load and soil level", tag: "PDF" },
    ],
  },
  {
    id: "air",
    label: "Air Conditioning",
    icon: Wind,
    color: "#F59E0B",
    bg: "linear-gradient(135deg, #2D1600, #4A2800)",
    docs: [
      { title: "Hi-Nano Technology", desc: "How nano-particles eliminate 99.9% of bacteria", tag: "PDF" },
      { title: "I Feel Function", desc: "Temperature sensing at the remote — not the unit", tag: "PDF" },
      { title: "Energy Rating Calculator", desc: "Help customers calculate annual running cost", tag: "PDF" },
    ],
  },
  {
    id: "smart",
    label: "Smart Home & IoT",
    icon: Cpu,
    color: "#EC4899",
    bg: "linear-gradient(135deg, #2D0A2A, #4A1545)",
    docs: [
      { title: "HiSmart App Setup Guide", desc: "Step-by-step: connecting products to the app", tag: "PDF" },
      { title: "Matter Protocol Overview", desc: "Why Hisense works with Google, Alexa & Apple", tag: "PDF" },
      { title: "Voice Control Feature Sheet", desc: "Quick reference card for smart home demos", tag: "PDF" },
    ],
  },
  {
    id: "energy",
    label: "Energy Efficiency",
    icon: Zap,
    color: "#00D4B8",
    bg: "linear-gradient(135deg, #002E29, #004A42)",
    docs: [
      { title: "Reading Energy Labels", desc: "Explain kWh ratings to customers in 30 seconds", tag: "PDF" },
      { title: "Annual Savings Calculator", desc: "Show real dirham savings vs competitor products", tag: "PDF" },
      { title: "Eco Mode Explained", desc: "What eco mode does and when to recommend it", tag: "PDF" },
    ],
  },
];

const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

export default function HowItWorksPage({ onBack, onAdmin, onCompare, onSpecIQ, onTrainingIQ }: HowItWorksPageProps) {
  const { user, logout } = useAuth();
  const [expanded, setExpanded] = useState<string | null>("cooling");
  const isAdmin = user?.role === "developer_admin" || user?.role === "trainer";

  return (
    <SidebarLayout
      active="howItWorks"
      onHome={onBack}
      onSpecIQ={onSpecIQ ?? (() => {})}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={onBack}
      onTrainingIQ={onTrainingIQ ?? (() => {})}
      onHowItWorks={() => {}}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
    >
      <div className="px-6 py-6 space-y-6" style={{ backgroundColor: "#111720", minHeight: "100%" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-7"
          style={{ background: "linear-gradient(130deg, #1A0E00 0%, #2D1800 50%, #F59E0B12 100%)", border: CARD_BDR }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.18), transparent 70%)", pointerEvents: "none" }} />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}>
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-xs font-black mb-1 tracking-widest" style={{ color: "rgba(245,158,11,0.9)" }}>
                TECHNOLOGY HANDOUTS
              </p>
              <h1 className="font-black text-2xl mb-1" style={{ color: "#ffffff" }}>
                How it <span style={{ color: "#F59E0B" }}>Works</span>
              </h1>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Printable technology explainers — one page, every feature, zero jargon.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Admin upload banner ── */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex items-center justify-between p-4 rounded-xl"
            style={{ background: "rgba(245,158,11,0.07)", border: "1px dashed rgba(245,158,11,0.35)" }}>
            <div className="flex items-center gap-3">
              <Upload className="w-5 h-5" style={{ color: "#F59E0B" }} />
              <div>
                <p className="text-sm font-bold" style={{ color: "#ffffff" }}>Upload Handouts</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>Add PDFs per technology category — promoters can download them instantly.</p>
              </div>
            </div>
            <button
              className="px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)", color: "#000000" }}>
              Upload PDF
            </button>
          </motion.div>
        )}

        {/* ── Technology categories ── */}
        <div className="space-y-3">
          {TECH_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const isOpen = expanded === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 + 0.15 }}
                className="rounded-2xl overflow-hidden"
                style={{ border: isOpen ? `1px solid ${cat.color}30` : CARD_BDR }}>

                {/* Category header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : cat.id)}
                  className="w-full flex items-center gap-4 p-4 text-left transition-all"
                  style={{ background: isOpen ? cat.bg : "rgba(255,255,255,0.03)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: isOpen ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)" }}>
                    <Icon className="w-5 h-5" style={{ color: isOpen ? cat.color : "rgba(255,255,255,0.45)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm" style={{ color: isOpen ? "#ffffff" : "rgba(255,255,255,0.75)" }}>
                      {cat.label}
                    </p>
                    <p className="text-xs" style={{ color: isOpen ? cat.color : "rgba(255,255,255,0.35)" }}>
                      {cat.docs.length} handout{cat.docs.length !== 1 ? "s" : ""} available
                    </p>
                  </div>
                  <div className="text-xs font-bold px-2 py-1 rounded-lg"
                    style={{
                      background: isOpen ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)",
                      color: isOpen ? cat.color : "rgba(255,255,255,0.35)"
                    }}>
                    {isOpen ? "▲" : "▼"}
                  </div>
                </button>

                {/* Documents list */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="divide-y"
                    style={{ borderTop: `1px solid rgba(255,255,255,0.06)`, divideColor: "rgba(255,255,255,0.04)" }}>
                    {cat.docs.map((doc, j) => (
                      <div key={j}
                        className="flex items-center gap-3 px-4 py-3.5"
                        style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${cat.color}18`, border: `1px solid ${cat.color}30` }}>
                          <FileText className="w-4 h-4" style={{ color: cat.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold" style={{ color: "#ffffff" }}>{doc.title}</p>
                          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.42)" }}>{doc.desc}</p>
                        </div>
                        <span className="text-xs font-black px-2 py-0.5 rounded-md shrink-0"
                          style={{ background: `${cat.color}18`, color: cat.color }}>
                          {doc.tag}
                        </span>
                        <button
                          className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80 active:scale-95 shrink-0"
                          style={{ background: `${cat.color}22`, color: cat.color, border: `1px solid ${cat.color}30` }}>
                          Download
                        </button>
                      </div>
                    ))}

                    {/* Upload row for admins */}
                    {isAdmin && (
                      <div className="flex items-center gap-3 px-4 py-3"
                        style={{ backgroundColor: "rgba(0,0,0,0.15)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.18)" }}>
                          <Upload className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
                        </div>
                        <p className="text-xs flex-1" style={{ color: "rgba(255,255,255,0.32)" }}>
                          Add a handout to this category…
                        </p>
                        <button
                          className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                          style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.10)" }}>
                          + Upload
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="pb-4 text-center">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.22)" }}>
            Handouts are designed to be printed A4 and left at the display — or shared digitally with customers.
          </p>
        </div>

      </div>
    </SidebarLayout>
  );
}
