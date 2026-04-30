import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowLeft, Search, Zap, Thermometer, Wind, Check, X, Package, Wifi, Droplets, Tv } from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";
import { ALL_COOLING_PRODUCTS, COOLING_CATEGORIES, type CoolingSpec } from "@/data/coolingSpecData";
import { ALL_WM_PRODUCTS, WM_CATEGORIES, type WmSpec } from "@/data/wmSpecData";
import { ALL_GORENJE_PRODUCTS, GORENJE_CATEGORIES, type GorenjeSpec } from "@/data/gorenjeSpecData";
import { ALL_TV_PRODUCTS, TV_CATEGORIES, type TvSpec } from "@/data/tvSpecData";
import { fuzzyFilter, fuzzyScore } from "@/utils/fuzzySearch";

interface ProductLibraryPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onCompare?: () => void;
  initialSearch?: string;
  onSearch?: (q: string) => void;
}

// ─── Brand / Category config ───────────────────────────────────────────────────

const BRANDS = [
  { id: "hisense", name: "Hisense", abbr: "H", accent: "#00AEF0", bg: "#0B1F3A", tagline: "Go Tech and Beyond" },
  { id: "gorenje",  name: "Gorenje",  abbr: "G", accent: "#E63329", bg: "#1A0A0A", tagline: "A Way of Life" },
] as const;
type BrandId = typeof BRANDS[number]["id"];

interface ProductCategory { id: string; label: string; icon: string; available: boolean; }

const BRAND_CATEGORIES: Record<BrandId, ProductCategory[]> = {
  hisense: [
    { id: "refrigerators",    label: "Refrigerators",    icon: "❄️",  available: true  },
    { id: "washing-machines", label: "Washing Machines", icon: "🫧",  available: true  },
    { id: "air-conditioners", label: "Air Conditioners", icon: "🌬️",  available: false },
    { id: "televisions",      label: "TVs & Displays",   icon: "📺",  available: true  },
    { id: "dishwashers",      label: "Dishwashers",      icon: "🍽️",  available: false },
  ],
  gorenje: [
    { id: "washing-machines", label: "Washing Machines",      icon: "🫧",  available: true  },
    { id: "washer-dryers",    label: "Washer-Dryers",          icon: "🌀",  available: true  },
    { id: "dryers",           label: "Heat Pump Dryers",       icon: "💨",  available: true  },
    { id: "top-load-washers", label: "Top Load Washers",       icon: "🫧",  available: true  },
    { id: "twin-tubs",        label: "Twin Tub Washers",       icon: "🫧",  available: true  },
    { id: "refrigerators",   label: "Refrigerators",           icon: "🧊",  available: true  },
    { id: "chest-freezers",  label: "Chest Freezers",          icon: "❄️",  available: true  },
    { id: "dishwashers",     label: "Dishwashers",             icon: "🍽️",  available: true  },
    { id: "hobs",            label: "Hobs",                    icon: "🔥",  available: true  },
    { id: "hoods",           label: "Hoods",                   icon: "💨",  available: true  },
    { id: "cookers",         label: "Free-standing Cookers",   icon: "🍳",  available: true  },
    { id: "ovens",           label: "Built-in Ovens",          icon: "🫕",  available: true  },
    { id: "microwaves",      label: "Microwaves",              icon: "📡",  available: true  },
    { id: "coffee-machines", label: "Coffee Machines",         icon: "☕",  available: true  },
    { id: "warming-drawers", label: "Warming Drawers",         icon: "🌡️",  available: true  },
  ],
};

// ─── Shared helpers ────────────────────────────────────────────────────────────

function FeatureBadge({ on, label }: { on?: boolean; label: string }) {
  return (
    <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full font-semibold"
      style={{ backgroundColor: on ? "rgba(0,174,240,0.15)" : "rgba(255,255,255,0.06)", color: on ? "#00AEF0" : "rgba(255,255,255,0.35)" }}>
      {on ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
      {label}
    </span>
  );
}

function SpecRow({ label, value }: { label: string; value?: string | number }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex items-start gap-3 py-2 border-b last:border-0" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
      <span className="text-xs font-semibold min-w-[150px] shrink-0 pt-0.5" style={{ color: "rgba(255,255,255,0.42)" }}>{label}</span>
      <span className="text-xs font-bold flex-1" style={{ color: "rgba(255,255,255,0.82)" }}>{value}</span>
    </div>
  );
}

function ComingSoonPanel({ category, brand }: { category: ProductCategory; brand: typeof BRANDS[number] }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center rounded-2xl border-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
      <div className="text-5xl mb-4">{category.icon}</div>
      <h3 className="font-black text-xl mb-2" style={{ color: "rgba(255,255,255,0.9)" }}>{brand.name} {category.label}</h3>
      <p className="text-sm max-w-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
        Share the {brand.name} {category.label.toLowerCase()} spec file and we'll import it right away.
      </p>
      <div className="flex items-center gap-2 mt-5 px-4 py-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.07)" }}>
        <Package className="w-4 h-4" style={{ color: "rgba(255,255,255,0.38)" }} />
        <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.38)" }}>Awaiting spec sheet</span>
      </div>
    </div>
  );
}

// ─── Cooling product card ──────────────────────────────────────────────────────

function CoolingCard({ product }: { product: CoolingSpec }) {
  const [open, setOpen] = useState(false);
  const cat = COOLING_CATEGORIES.find(c => c.type === product.type)!;
  const [gs, ge] = cat.gradient;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 2px 16px rgba(0,0,0,0.35)" }}>
      <div className="h-1" style={{ background: `linear-gradient(90deg,${gs},${ge})` }} />
      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 hover:bg-white/5 transition-colors">
        <div className="w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>{product.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start gap-2 mb-0.5">
            <span className="font-bold text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: gs+"18", color: ge }}>{cat.icon} {cat.label}</span>
          </div>
          <div className="text-xs font-mono font-bold mb-1.5" style={{ color: ge }}>{product.model}</div>
          <div className="flex flex-wrap gap-1.5">
            {product.specs.netCapacity && <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "rgba(0,174,240,0.14)", color: "#00AEF0" }}><Thermometer className="w-3 h-3" />Net: {product.specs.netCapacity}</span>}
            {product.specs.annualEnergy && <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "rgba(16,185,129,0.14)", color: "#10B981" }}><Zap className="w-3 h-3" />{product.specs.annualEnergy}</span>}
            {product.colors.map(c => <span key={c} className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}>{c}</span>)}
          </div>
        </div>
        <div className="shrink-0 mt-1">{open ? <ChevronUp className="w-4 h-4" style={{ color: ge }} /> : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}</div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="px-4 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Specifications</p>
                <div className="rounded-xl border px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <SpecRow label="Customer Model" value={product.model} />
                  <SpecRow label="Factory Model" value={product.factoryModel} />
                  <SpecRow label="Gross Capacity" value={product.specs.grossCapacity} />
                  <SpecRow label="Net Capacity" value={product.specs.netCapacity} />
                  <SpecRow label="Fridge Capacity" value={product.specs.fridgeCapacity} />
                  <SpecRow label="Freezer Capacity" value={product.specs.freezerCapacity} />
                  {product.specs.flexZone && <SpecRow label="Flex Zone" value={product.specs.flexZone} />}
                  <SpecRow label="Energy Class" value={product.specs.energyClass} />
                  <SpecRow label="Annual Energy" value={product.specs.annualEnergy} />
                  <SpecRow label="Dimensions (W×D×H)" value={product.specs.dimensions} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Features</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.features.inverter !== undefined && <FeatureBadge on={product.features.inverter} label="Inverter" />}
                  {product.features.frostFree !== undefined && <FeatureBadge on={product.features.frostFree} label="Frost Free" />}
                  {product.features.waterDispenser !== undefined && <FeatureBadge on={product.features.waterDispenser} label="Water Dispenser" />}
                  {product.features.iceDispenser !== undefined && <FeatureBadge on={product.features.iceDispenser} label="Ice Dispenser" />}
                  {product.features.multiAirflow !== undefined && <FeatureBadge on={product.features.multiAirflow} label="Multi Airflow" />}
                  {product.features.metalCooling !== undefined && <FeatureBadge on={product.features.metalCooling} label="Metal Cooling" />}
                </div>
                {product.features.display && <div className="mb-3 text-xs font-semibold px-3 py-2 rounded-xl" style={{ backgroundColor: gs+"18", color: ge }}>📱 {product.features.display}</div>}
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Highlights</p>
                <div className="space-y-1">
                  {product.highlights.map(h => <div key={h} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}><span style={{ color: ge }}>✓</span>{h}</div>)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── WM product card ───────────────────────────────────────────────────────────

function WmCard({ product }: { product: WmSpec }) {
  const [open, setOpen] = useState(false);
  const cat = WM_CATEGORIES.find(c => c.type === product.type)!;
  const [gs, ge] = cat.gradient;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 2px 16px rgba(0,0,0,0.35)" }}>
      <div className="h-1" style={{ background: `linear-gradient(90deg,${gs},${ge})` }} />
      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 hover:bg-white/5 transition-colors">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>{product.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start gap-2 mb-0.5">
            <span className="font-bold text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: gs+"22", color: ge }}>{cat.icon} {cat.label}</span>
            {product.features.wifi && <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(0,174,240,0.14)", color: "#00AEF0" }}><Wifi className="w-3 h-3" />WiFi</span>}
            {product.features.heatPump && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(249,115,22,0.14)", color: "#F97316" }}>Heat Pump</span>}
          </div>
          <div className="text-xs font-mono font-bold mb-1.5" style={{ color: ge }}>{product.model}</div>
          <div className="flex flex-wrap gap-1.5">
            {product.specs.washCapacity && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "rgba(0,174,240,0.14)", color: "#00AEF0" }}>
                <Droplets className="w-3 h-3" />Wash: {product.specs.washCapacity}
              </span>
            )}
            {product.specs.dryCapacity && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "rgba(249,115,22,0.14)", color: "#F97316" }}>
                <Wind className="w-3 h-3" />Dry: {product.specs.dryCapacity}
              </span>
            )}
            {product.specs.spinCapacity && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(16,185,129,0.14)", color: "#10B981" }}>
                Spin: {product.specs.spinCapacity}
              </span>
            )}
            {product.colors.map(c => <span key={c} className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}>{c}</span>)}
          </div>
        </div>
        <div className="shrink-0 mt-1">{open ? <ChevronUp className="w-4 h-4" style={{ color: ge }} /> : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}</div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="px-4 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Specifications</p>
                <div className="rounded-xl border px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <SpecRow label="Model" value={product.model} />
                  <SpecRow label="Wash Capacity" value={product.specs.washCapacity} />
                  <SpecRow label="Dry Capacity" value={product.specs.dryCapacity} />
                  <SpecRow label="Spin Capacity" value={product.specs.spinCapacity} />
                  <SpecRow label="Max Spin Speed" value={product.specs.spinSpeed} />
                  <SpecRow label="Programs" value={product.specs.programs} />
                  <SpecRow label="Motor" value={product.specs.motor} />
                  <SpecRow label="Display" value={product.specs.display} />
                  <SpecRow label="Dimensions (W×D×H)" value={product.specs.dimensions} />
                  <SpecRow label="Wash Noise" value={product.specs.noiseWash} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Features</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.features.inverterMotor !== undefined && <FeatureBadge on={product.features.inverterMotor} label="Inverter Motor" />}
                  {product.features.wifi !== undefined && <FeatureBadge on={product.features.wifi} label="WiFi (ConnectLife)" />}
                  {product.features.steam !== undefined && <FeatureBadge on={product.features.steam} label="Steam" />}
                  {product.features.allergycare !== undefined && <FeatureBadge on={product.features.allergycare} label="Allergy Care" />}
                  {product.features.jetWash !== undefined && <FeatureBadge on={product.features.jetWash} label="Jet Wash" />}
                  {product.features.quickWash !== undefined && <FeatureBadge on={product.features.quickWash} label="Quick 15' Wash" />}
                  {product.features.childLock !== undefined && <FeatureBadge on={product.features.childLock} label="Child Lock" />}
                  {product.features.delayEnd !== undefined && <FeatureBadge on={product.features.delayEnd} label="Delay End" />}
                  {product.features.pauseAndAdd !== undefined && <FeatureBadge on={product.features.pauseAndAdd} label="Pause & Add" />}
                  {product.features.heatPump !== undefined && <FeatureBadge on={product.features.heatPump} label="Heat Pump" />}
                  {product.features.autoDoser !== undefined && <FeatureBadge on={product.features.autoDoser} label="Auto Doser" />}
                  {product.features.drainPump !== undefined && <FeatureBadge on={product.features.drainPump} label="Drain Pump" />}
                  {product.features.airDry !== undefined && <FeatureBadge on={product.features.airDry} label="Air Dry" />}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Highlights</p>
                <div className="space-y-1">
                  {product.highlights.map(h => <div key={h} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}><span style={{ color: ge }}>✓</span>{h}</div>)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Gorenje product card ──────────────────────────────────────────────────────

const GORENJE_ACCENT = "#E63329";

const STATUS_LABEL: Record<string, string> = {
  live: "Live",
  "phase-in": "Phase In",
  "phase-out": "Phase Out",
};
const STATUS_COLOR: Record<string, string> = {
  live: "#10B981",
  "phase-in": "#00AEF0",
  "phase-out": "rgba(255,255,255,0.4)",
};
const STATUS_BG: Record<string, string> = {
  live: "rgba(16,185,129,0.14)",
  "phase-in": "rgba(0,174,240,0.14)",
  "phase-out": "rgba(255,255,255,0.07)",
};

function GorenjeCard({ product }: { product: GorenjeSpec }) {
  const [open, setOpen] = useState(false);
  const cat = GORENJE_CATEGORIES.find(c => c.type === product.category)!;
  const [gs, ge] = cat ? cat.gradient : ["#E63329", "#991B1B"];
  const accent = GORENJE_ACCENT;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 2px 16px rgba(0,0,0,0.35)" }}>
      <div className="h-1" style={{ background: `linear-gradient(90deg,${gs},${ge})` }} />
      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 hover:bg-white/5 transition-colors">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>{product.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className="font-bold text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>{product.model}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: gs+"22", color: ge }}>{product.line}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: STATUS_BG[product.status], color: STATUS_COLOR[product.status] }}>
              {STATUS_LABEL[product.status]}
            </span>
            {product.features.wifi && <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(0,174,240,0.14)", color: "#00AEF0" }}><Wifi className="w-3 h-3" />WiFi</span>}
            {product.features.heatPump && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(249,115,22,0.14)", color: "#F97316" }}>Heat Pump</span>}
            {product.features.tftDisplay && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(139,92,246,0.14)", color: "#A78BFA" }}>TFT</span>}
            {product.features.induction && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(96,165,250,0.14)", color: "#60A5FA" }}>Induction</span>}
            {product.features.airFry && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(249,115,22,0.14)", color: "#FB923C" }}>AirFry</span>}
            {product.features.pyrolysis && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(248,113,113,0.14)", color: "#F87171" }}>Pyrolysis</span>}
            {product.features.fullSteam && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(16,185,129,0.14)", color: "#34D399" }}>FullSteam</span>}
            {product.features.touchControl && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)" }}>Touch</span>}
          </div>
          <p className="text-xs mb-1.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{product.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {product.colors.map(c => <span key={c} className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}>{c}</span>)}
          </div>
        </div>
        <div className="shrink-0 mt-1">{open ? <ChevronUp className="w-4 h-4" style={{ color: ge }} /> : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}</div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="px-4 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Specifications</p>
                <div className="rounded-xl border px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  {Object.entries(product.specs).map(([k, v]) =>
                    v !== undefined ? <SpecRow key={k} label={k} value={String(v)} /> : null
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Features</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.features.inverter !== undefined && <FeatureBadge on={product.features.inverter} label="Inverter" />}
                  {product.features.wifi !== undefined && <FeatureBadge on={product.features.wifi} label="WiFi" />}
                  {product.features.steam !== undefined && <FeatureBadge on={product.features.steam} label="Steam" />}
                  {product.features.heatPump !== undefined && <FeatureBadge on={product.features.heatPump} label="Heat Pump" />}
                  {product.features.noFrost !== undefined && <FeatureBadge on={product.features.noFrost} label="NoFrost" />}
                  {product.features.tftDisplay !== undefined && <FeatureBadge on={product.features.tftDisplay} label="TFT Display" />}
                  {product.features.iceWaterDispenser !== undefined && <FeatureBadge on={product.features.iceWaterDispenser} label="Ice & Water" />}
                  {product.features.waterDispenser !== undefined && <FeatureBadge on={product.features.waterDispenser} label="Water Dispenser" />}
                  {product.features.convertActive !== undefined && <FeatureBadge on={product.features.convertActive} label="ConvertActive" />}
                  {product.features.airDry !== undefined && <FeatureBadge on={product.features.airDry} label="AirDry" />}
                  {product.features.airFry !== undefined && <FeatureBadge on={product.features.airFry} label="AirFry" />}
                  {product.features.pyrolysis !== undefined && <FeatureBadge on={product.features.pyrolysis} label="Pyrolysis" />}
                  {product.features.selfClean !== undefined && <FeatureBadge on={product.features.selfClean} label="Self-Clean" />}
                  {product.features.pizzaMode !== undefined && <FeatureBadge on={product.features.pizzaMode} label="Pizza Mode" />}
                  {product.features.touchControl !== undefined && <FeatureBadge on={product.features.touchControl} label="Touch Control" />}
                  {product.features.induction !== undefined && <FeatureBadge on={product.features.induction} label="Induction" />}
                  {product.features.fullSteam !== undefined && <FeatureBadge on={product.features.fullSteam} label="FullSteam" />}
                  {product.features.softClose !== undefined && <FeatureBadge on={product.features.softClose} label="SoftClose Door" />}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Highlights</p>
                <div className="space-y-1">
                  {product.highlights.map(h => <div key={h} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}><span style={{ color: accent }}>✓</span>{h}</div>)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── TV product card ───────────────────────────────────────────────────────────

function TvCard({ product }: { product: TvSpec }) {
  const [open, setOpen] = useState(false);
  const cat = TV_CATEGORIES.find(c => c.type === product.tier)!;
  const [gs, ge] = cat.gradient;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 2px 16px rgba(0,0,0,0.35)" }}>
      <div className="h-1" style={{ background: `linear-gradient(90deg,${gs},${ge})` }} />
      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 hover:bg-white/5 transition-colors">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>
          <Tv className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start gap-2 mb-0.5">
            <span className="font-bold text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: gs+"22", color: ge }}>{cat.icon} {cat.label}</span>
            {product.audio.devialet && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(245,158,11,0.14)", color: "#F59E0B" }}>Devialet</span>}
            {product.picture.pantoneValidated && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(16,185,129,0.14)", color: "#10B981" }}>Pantone ✓</span>}
          </div>
          <div className="text-xs font-semibold mb-1.5" style={{ color: ge }}>{product.sizes}</div>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(0,174,240,0.14)", color: "#00AEF0" }}>{product.display.panel}</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(249,115,22,0.14)", color: "#F97316" }}>{product.display.refreshRate}</span>
            {product.display.brightness !== "N/A" && <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "rgba(245,158,11,0.14)", color: "#F59E0B" }}><Zap className="w-3 h-3" />{product.display.brightness}</span>}
          </div>
        </div>
        <div className="shrink-0 mt-1">{open ? <ChevronUp className="w-4 h-4" style={{ color: ge }} /> : <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />}</div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="px-4 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Display & Picture</p>
                <div className="rounded-xl border px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <SpecRow label="Panel" value={product.display.panel} />
                  <SpecRow label="Peak Brightness" value={product.display.brightness !== "N/A" ? product.display.brightness : undefined} />
                  <SpecRow label="Refresh Rate" value={product.display.refreshRate} />
                  <SpecRow label="High Refresh Rate" value={product.display.highRefreshRate} />
                  <SpecRow label="Resolution" value={product.display.resolution} />
                  <SpecRow label="AI Engine" value={product.picture.engine !== "N/A" ? product.picture.engine : undefined} />
                  <SpecRow label="HDR Formats" value={product.picture.hdr.join(" · ")} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider mt-4 mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Connectivity</p>
                <div className="rounded-xl border px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <SpecRow label="HDMI" value={product.connectivity.hdmi} />
                  <SpecRow label="USB" value={product.connectivity.usb} />
                  <SpecRow label="Wi-Fi" value={product.connectivity.wifi} />
                  <SpecRow label="Bluetooth" value={product.connectivity.bluetooth !== "N/A" ? product.connectivity.bluetooth : undefined} />
                  <SpecRow label="Smart OS" value={product.smart.os} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Audio & Gaming</p>
                <div className="rounded-xl border px-4 mb-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <SpecRow label="Audio System" value={product.audio.system} />
                  {product.audio.watts !== "N/A" && <SpecRow label="Total Output" value={product.audio.watts} />}
                  <SpecRow label="Game Mode" value={product.gaming.gameMode} />
                  {product.gaming.amdFreesync && <SpecRow label="AMD FreeSync" value={product.gaming.amdFreesync} />}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Features</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <FeatureBadge on={product.audio.dolbyAtmos} label="Dolby Atmos" />
                  <FeatureBadge on={product.audio.dtsVirtualX} label="DTS Virtual:X" />
                  <FeatureBadge on={product.audio.wisaSoundSend} label="WiSA SoundSend" />
                  <FeatureBadge on={product.audio.eARC} label="eARC" />
                  <FeatureBadge on={product.gaming.gamingInDolby} label="Gaming in Dolby" />
                  <FeatureBadge on={product.gaming.gameBar} label="Game Bar" />
                  <FeatureBadge on={product.smart.handsFreVoice} label="Hands-Free Voice" />
                  <FeatureBadge on={product.smart.alexa} label="Alexa Built-in" />
                  <FeatureBadge on={product.picture.antiReflection} label="Anti-Reflection PRO" />
                  <FeatureBadge on={product.connectivity.usbC} label="USB-C" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Highlights</p>
                <div className="space-y-1">
                  {product.highlights.map(h => <div key={h} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}><span style={{ color: ge }}>✓</span>{h}</div>)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Product list view (generic) ───────────────────────────────────────────────

function ProductListView<T extends { type: string }>({
  allProducts, categories, renderCard, accent, source, initialSearch = "",
}: {
  allProducts: T[];
  categories: readonly { type: string; label: string; icon: string; count: number; gradient: readonly [string, string] }[];
  renderCard: (p: T) => React.ReactNode;
  accent: string;
  source?: string;
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [subCat, setSubCat] = useState("all");

  // Fuzzy-filter across the full JSON representation of each product
  const fuzzyFiltered = fuzzyFilter(
    allProducts,
    search,
    p => JSON.stringify(p),
  );
  const filtered = fuzzyFiltered.filter(p => subCat === "all" || p.type === subCat);

  return (
    <div>
      {/* Sub-category chip bar */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        <button
          onClick={() => setSubCat("all")}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0"
          style={{
            backgroundColor: subCat === "all" ? accent : "rgba(255,255,255,0.06)",
            color: subCat === "all" ? "#fff" : "rgba(255,255,255,0.55)",
            border: subCat === "all" ? "none" : "1px solid rgba(255,255,255,0.08)",
            boxShadow: subCat === "all" ? `0 2px 12px ${accent}44` : "none",
          }}>
          All
          <span className="text-xs font-black px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>{allProducts.length}</span>
        </button>
        {categories.map(cat => {
          const active = subCat === cat.type;
          const [gs, ge] = cat.gradient;
          return (
            <button key={cat.type} onClick={() => setSubCat(active ? "all" : cat.type)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0"
              style={{
                background: active ? `linear-gradient(135deg,${gs},${ge})` : "rgba(255,255,255,0.06)",
                color: active ? "#fff" : "rgba(255,255,255,0.55)",
                border: active ? "none" : "1px solid rgba(255,255,255,0.08)",
                boxShadow: active ? `0 2px 12px ${gs}44` : "none",
              }}>
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span className="text-xs font-black px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: "rgba(0,0,0,0.22)" }}>{cat.count}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search model, capacity, feature…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none"
          style={{ borderColor: "rgba(255,255,255,0.09)", backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.82)" }}
          onFocus={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${accent}22`; }}
          onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.boxShadow = "none"; }} />
      </div>

      {/* Groups */}
      {categories.map(cat => {
        const items = filtered.filter(p => p.type === cat.type);
        if (!items.length) return null;
        const [gs, ge] = cat.gradient;
        return (
          <div key={cat.type} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>{cat.icon}</div>
              <h3 className="font-black text-base" style={{ color: "rgba(255,255,255,0.9)" }}>{cat.label}</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: gs+"22", color: ge }}>{items.length}</span>
            </div>
            <div className="space-y-2">{items.map(p => renderCard(p))}</div>
          </div>
        );
      })}

      {!filtered.length && (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p className="font-bold" style={{ color: "rgba(255,255,255,0.9)" }}>No products match</p>
          <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>Try a different search term</p>
        </div>
      )}
      {source && <p className="text-center text-xs mt-8" style={{ color: "rgba(255,255,255,0.28)" }}>Source: {source}</p>}
    </div>
  );
}

// ─── Smart deep-link: resolve a seed search to the best brand + category ────────

const GORENJE_CAT_PAGE_MAP: Record<string, string> = {
  "washing-machine":  "washing-machines",
  "washer-dryer":     "washer-dryers",
  "dryer":            "dryers",
  "top-load-washer":  "top-load-washers",
  "twin-tub":         "twin-tubs",
  "refrigerator":     "refrigerators",
  "chest-freezer":    "chest-freezers",
  "dishwasher":       "dishwashers",
  "hob":              "hobs",
  "hood":             "hoods",
  "cooker":           "cookers",
  "oven":             "ovens",
  "microwave":        "microwaves",
  "coffee-machine":   "coffee-machines",
  "warming-drawer":   "warming-drawers",
};

interface ProductEntry { text: string; brand: BrandId; category: string }

function buildProductIndex(): ProductEntry[] {
  const entries: ProductEntry[] = [];
  for (const p of ALL_TV_PRODUCTS)
    entries.push({ text: JSON.stringify(p), brand: "hisense", category: "televisions" });
  for (const p of ALL_COOLING_PRODUCTS)
    entries.push({ text: JSON.stringify(p), brand: "hisense", category: "refrigerators" });
  for (const p of ALL_WM_PRODUCTS)
    entries.push({ text: JSON.stringify(p), brand: "hisense", category: "washing-machines" });
  for (const p of ALL_GORENJE_PRODUCTS)
    entries.push({ text: JSON.stringify(p), brand: "gorenje", category: GORENJE_CAT_PAGE_MAP[p.category] ?? p.category });
  return entries;
}

function findBestProductMatch(search: string): { brand: BrandId; category: string } | null {
  if (!search.trim()) return null;
  const catBest = new Map<string, { brand: BrandId; category: string; score: number }>();
  for (const entry of buildProductIndex()) {
    const score = fuzzyScore(search, entry.text);
    const key = `${entry.brand}:${entry.category}`;
    const prev = catBest.get(key);
    if (!prev || score > prev.score) catBest.set(key, { ...entry, score });
  }
  if (!catBest.size) return null;
  const best = [...catBest.values()].sort((a, b) => b.score - a.score)[0];
  return best.score > 0 ? best : null;
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function ProductLibraryPage({ onBack, onAdmin, onCompare, initialSearch = "", onSearch }: ProductLibraryPageProps) {
  const { logout } = useAuth();

  const [brandId, setBrandId] = useState<BrandId>(() => {
    if (!initialSearch) return "hisense";
    return findBestProductMatch(initialSearch)?.brand ?? "hisense";
  });
  const [catId, setCatId] = useState<string>(() => {
    if (!initialSearch) return "refrigerators";
    return findBestProductMatch(initialSearch)?.category ?? "refrigerators";
  });

  // libSearch is driven either by the top-bar global search or the initialSearch seed
  const [libSearch, setLibSearch] = useState(initialSearch);

  // Sync brand, category and search whenever parent updates the seed (e.g. user types in global search)
  useEffect(() => {
    setLibSearch(initialSearch);
    if (initialSearch) {
      const match = findBestProductMatch(initialSearch);
      if (match) { setBrandId(match.brand); setCatId(match.category); }
    }
  }, [initialSearch]);

  const brand      = BRANDS.find(b => b.id === brandId)!;
  const categories = BRAND_CATEGORIES[brandId];
  const category   = categories.find(c => c.id === catId) ?? categories[0];

  function handleBrandSwitch(id: BrandId) {
    setBrandId(id);
    const cats = BRAND_CATEGORIES[id];
    setCatId((cats.find(c => c.available) ?? cats[0]).id);
  }

  const totalAvailable = categories.filter(c => c.available).length;

  return (
    <SidebarLayout
      active="specIQ"
      onHome={onBack}
      onSpecIQ={() => {}}
      onCompareIQ={onCompare ?? (() => {})}
      onPitchIQ={onBack}
      onTrainingIQ={onBack}
      onHowItWorks={onBack}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      onSearch={q => { setLibSearch(q); if (onSearch) onSearch(q); }}
    >
    <div>

      {/* ── Hero & brand switcher ──────────────────────────────────────── */}
      <div style={{ background: `linear-gradient(135deg, ${brand.bg} 0%, #0F2D4A 100%)` }} className="py-10 px-4 sm:px-6 transition-all duration-500">
        <div className="max-w-5xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-5 hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.45)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <h1 className="font-black text-3xl sm:text-4xl text-white mb-1">
            Product <span style={{ color: brand.accent }}>Library</span>
          </h1>
          <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,0.5)" }}>
            Full GCC product lineup — select a brand and category
          </p>

          <div className="flex gap-3 flex-wrap">
            {BRANDS.map(b => {
              const active = b.id === brandId;
              return (
                <button key={b.id} onClick={() => handleBrandSwitch(b.id)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 transition-all"
                  style={{ borderColor: active ? b.accent : "rgba(255,255,255,0.12)", backgroundColor: active ? b.accent+"22" : "rgba(255,255,255,0.05)", boxShadow: active ? `0 4px 20px ${b.accent}44` : "none" }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{ backgroundColor: active ? b.accent : "rgba(255,255,255,0.1)", color: active ? "#fff" : "rgba(255,255,255,0.6)" }}>
                    {b.abbr}
                  </div>
                  <div className="text-left">
                    <div className="font-black text-sm" style={{ color: active ? "#fff" : "rgba(255,255,255,0.7)" }}>{b.name}</div>
                    <div className="text-xs" style={{ color: active ? b.accent : "rgba(255,255,255,0.35)" }}>{b.tagline}</div>
                  </div>
                  {active && <div className="w-2 h-2 rounded-full ml-1" style={{ backgroundColor: b.accent }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Category tab bar ────────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 border-b overflow-x-auto" style={{ backgroundColor: "#091729", borderColor: "rgba(255,255,255,0.07)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex gap-1 py-2 min-w-max">
          {categories.map(cat => {
            const active = cat.id === catId;
            return (
              <button key={cat.id} onClick={() => setCatId(cat.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap relative"
                style={{ backgroundColor: active ? brand.accent+"22" : "transparent", color: active ? brand.accent : cat.available ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)" }}>
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                {!cat.available && (
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.38)" }}>Soon</span>
                )}
                {active && (
                  <motion.div layoutId="cat-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="px-4 sm:px-6 py-8" style={{ backgroundColor: "#0E1F33" }}>
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={`${brandId}-${catId}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>

              {brandId === "hisense" && catId === "refrigerators" && (
                <ProductListView
                  key={libSearch}
                  allProducts={ALL_COOLING_PRODUCTS}
                  categories={COOLING_CATEGORIES}
                  renderCard={p => <CoolingCard key={p.id} product={p} />}
                  accent={brand.accent}
                  source="2026 Hisense Dubai Cooling Spec Sheet"
                  initialSearch={libSearch}
                />
              )}

              {brandId === "hisense" && catId === "washing-machines" && (
                <ProductListView
                  key={libSearch}
                  allProducts={ALL_WM_PRODUCTS}
                  categories={WM_CATEGORIES}
                  renderCard={p => <WmCard key={p.id} product={p} />}
                  accent={brand.accent}
                  source="2024 Hisense Dubai Washing Machine Spec Sheet"
                  initialSearch={libSearch}
                />
              )}

              {/* ── Gorenje categories ─── */}
              {brandId === "gorenje" && category.available && (() => {
                // Map page catId → Gorenje product category type
                const catMap: Record<string, string> = {
                  "washing-machines": "washing-machine",
                  "washer-dryers":    "washer-dryer",
                  "dryers":           "dryer",
                  "top-load-washers": "top-load-washer",
                  "twin-tubs":        "twin-tub",
                  "refrigerators":    "refrigerator",
                  "chest-freezers":   "chest-freezer",
                  "dishwashers":      "dishwasher",
                  "hobs":             "hob",
                  "hoods":            "hood",
                  "cookers":          "cooker",
                  "ovens":            "oven",
                  "microwaves":       "microwave",
                  "coffee-machines":  "coffee-machine",
                  "warming-drawers":  "warming-drawer",
                };
                const gorType = catMap[catId];
                const filtered = gorType
                  ? ALL_GORENJE_PRODUCTS.filter(p => p.category === gorType)
                  : ALL_GORENJE_PRODUCTS;
                // ProductListView groups by p.type — map category → type so grouping works
                const mapped = filtered.map(p => ({ ...p, type: p.category }));
                const cats = gorType
                  ? GORENJE_CATEGORIES.filter(c => c.type === gorType)
                  : GORENJE_CATEGORIES;
                return (
                  <ProductListView
                    key={libSearch}
                    allProducts={mapped}
                    categories={cats.map(c => ({ ...c, count: filtered.filter(p => p.category === c.type).length }))}
                    renderCard={p => <GorenjeCard key={p.id} product={p} />}
                    accent={brand.accent}
                    source="Gorenje GCC Listing 2026"
                    initialSearch={libSearch}
                  />
                );
              })()}

              {brandId === "hisense" && catId === "televisions" && (
                <ProductListView
                  key={libSearch}
                  allProducts={ALL_TV_PRODUCTS.map(p => ({ ...p, type: p.tier }))}
                  categories={TV_CATEGORIES.map(c => ({ ...c, count: ALL_TV_PRODUCTS.filter(p => p.tier === c.type).length }))}
                  renderCard={p => <TvCard key={p.id} product={p} />}
                  accent={brand.accent}
                  source="2025 Hisense GCC TV Spec Sheet"
                  initialSearch={libSearch}
                />
              )}

              {/* ── Hisense coming soon ─── */}
              {brandId === "hisense" && !["refrigerators", "washing-machines", "televisions"].includes(catId) && (
                <ComingSoonPanel category={category} brand={brand} />
              )}

              {/* ── Gorenje coming soon ─── */}
              {brandId === "gorenje" && !category.available && (
                <ComingSoonPanel category={category} brand={brand} />
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="text-center py-6 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="flex items-center justify-center gap-4">
          <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>HISENSE</div>
          <div className="w-px h-4" style={{ backgroundColor: "rgba(255,255,255,0.15)" }} />
          <div className="font-display text-sm font-black tracking-widest" style={{ color: "#E63329" }}>GORENJE</div>
        </div>
        <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
          {totalAvailable} of {categories.length} {brandId} categories loaded
        </div>
      </div>
    </div>
    </SidebarLayout>
  );
}
