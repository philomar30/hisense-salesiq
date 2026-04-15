import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowLeft, Search, Zap, Thermometer, Wind, Check, X, Package } from "lucide-react";
import AppNav from "@/components/AppNav";
import { ALL_COOLING_PRODUCTS, COOLING_CATEGORIES, type CoolingSpec } from "@/data/coolingSpecData";

interface ProductLibraryPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

// ─── Data: Brands + Categories ────────────────────────────────────────────────

const BRANDS = [
  { id: "hisense", name: "Hisense", abbr: "H", accent: "#00AEF0", bg: "#0B1F3A", tagline: "Go Tech and Beyond" },
  { id: "gorenje",  name: "Gorenje",  abbr: "G", accent: "#E63329", bg: "#1A0A0A", tagline: "A Way of Life" },
] as const;

type BrandId = typeof BRANDS[number]["id"];

interface ProductCategory {
  id: string;
  label: string;
  icon: string;
  available: boolean;   // true = data exists, false = coming soon
}

const BRAND_CATEGORIES: Record<BrandId, ProductCategory[]> = {
  hisense: [
    { id: "refrigerators",    label: "Refrigerators",     icon: "❄️",  available: true  },
    { id: "washing-machines", label: "Washing Machines",  icon: "🫧",  available: false },
    { id: "air-conditioners", label: "Air Conditioners",  icon: "🌬️",  available: false },
    { id: "televisions",      label: "TVs & Displays",    icon: "📺",  available: false },
    { id: "dishwashers",      label: "Dishwashers",       icon: "🍽️",  available: false },
  ],
  gorenje: [
    { id: "refrigerators",    label: "Refrigerators",     icon: "❄️",  available: false },
    { id: "washing-machines", label: "Washing Machines",  icon: "🫧",  available: false },
    { id: "dishwashers",      label: "Dishwashers",       icon: "🍽️",  available: false },
    { id: "cooking",          label: "Cooking",           icon: "🍳",  available: false },
  ],
};

// ─── Sub-helpers ──────────────────────────────────────────────────────────────

function FeatureBadge({ on, label }: { on?: boolean; label: string }) {
  return (
    <span
      className="flex items-center gap-1 text-xs px-2 py-1 rounded-full font-semibold"
      style={{
        backgroundColor: on ? "rgba(0,174,240,0.12)" : "rgba(0,0,0,0.04)",
        color: on ? "#0077B6" : "#94A3B8",
      }}
    >
      {on ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
      {label}
    </span>
  );
}

function SpecRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-2 border-b last:border-0" style={{ borderColor: "#F1F5F9" }}>
      <span className="text-xs font-semibold min-w-[160px] shrink-0 pt-0.5" style={{ color: "#94A3B8" }}>{label}</span>
      <span className="text-xs font-bold flex-1" style={{ color: "#1E293B" }}>{value}</span>
    </div>
  );
}

// ─── Product card (cooling) ────────────────────────────────────────────────────
function CoolingProductCard({ product, defaultOpen = false }: { product: CoolingSpec; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const cat = COOLING_CATEGORIES.find(c => c.type === product.type)!;
  const [gs, ge] = cat.gradient;
  const lightBg = gs + "18";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "#ffffff", border: "1px solid #E2E8F0", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${gs}, ${ge})` }} />

      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 group hover:bg-gray-50/50 transition-colors">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 group-hover:scale-105 transition-transform" style={{ background: `linear-gradient(135deg, ${gs}, ${ge})` }}>
          {product.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-0.5 flex-wrap">
            <span className="font-bold text-sm" style={{ color: "#0F172A" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: lightBg, color: ge }}>
              {cat.icon} {cat.label}
            </span>
          </div>
          <div className="text-xs font-mono font-bold mb-1.5" style={{ color: ge }}>{product.model}</div>
          <div className="flex flex-wrap gap-1.5">
            {product.specs.totalCapacity && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "#EFF8FF", color: "#0077B6" }}>
                <Thermometer className="w-3 h-3" /> {product.specs.totalCapacity}
              </span>
            )}
            {product.specs.annualEnergy && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "#F0FDF4", color: "#166534" }}>
                <Zap className="w-3 h-3" /> {product.specs.annualEnergy}
              </span>
            )}
            {product.specs.temperatureRange && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: "#FFF7ED", color: "#C2410C" }}>
                <Wind className="w-3 h-3" /> {product.specs.temperatureRange}
              </span>
            )}
            {product.colors.map(c => (
              <span key={c} className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>{c}</span>
            ))}
          </div>
        </div>
        <div className="shrink-0 mt-1">
          {open ? <ChevronUp className="w-4 h-4" style={{ color: ge }} /> : <ChevronDown className="w-4 h-4" style={{ color: "#94A3B8" }} />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="px-4 pb-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Technical Specifications</p>
                  <div className="rounded-xl border overflow-hidden" style={{ borderColor: "#E2E8F0" }}>
                    <div className="px-4 divide-y">
                      <SpecRow label="Factory Model" value={product.factoryModel} />
                      <SpecRow label="Customer Model" value={product.model} />
                      <SpecRow label="Total Capacity" value={product.specs.totalCapacity} />
                      <SpecRow label="Fridge Capacity" value={product.specs.fridgeCapacity} />
                      <SpecRow label="Freezer Capacity" value={product.specs.freezerCapacity} />
                      {product.specs.flexZone && <SpecRow label="Flex / Convertible Zone" value={product.specs.flexZone} />}
                      <SpecRow label="Energy Class" value={product.specs.energyClass} />
                      <SpecRow label="Annual Energy" value={product.specs.annualEnergy} />
                      <SpecRow label="Climate Class" value={product.specs.climateClass} />
                      <SpecRow label="Dimensions (W×D×H)" value={product.specs.dimensions} />
                      <SpecRow label="Temperature Range" value={product.specs.temperatureRange} />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Key Features</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.features.inverter !== undefined && <FeatureBadge on={product.features.inverter} label="Inverter" />}
                    {product.features.frostFree !== undefined && <FeatureBadge on={product.features.frostFree} label="Frost Free" />}
                    {product.features.waterDispenser !== undefined && <FeatureBadge on={product.features.waterDispenser} label="Water Dispenser" />}
                    {product.features.iceDispenser !== undefined && <FeatureBadge on={product.features.iceDispenser} label="Ice Dispenser" />}
                    {product.features.multiAirflow !== undefined && <FeatureBadge on={product.features.multiAirflow} label="Multi Airflow" />}
                    {product.features.metalCooling !== undefined && <FeatureBadge on={product.features.metalCooling} label="Metal Cooling" />}
                    {product.features.superCooling !== undefined && <FeatureBadge on={product.features.superCooling} label="Super Cooling" />}
                    {product.features.superFreezing !== undefined && <FeatureBadge on={product.features.superFreezing} label="Super Freezing" />}
                  </div>
                  {product.features.display && (
                    <div className="mb-4">
                      <p className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#94A3B8" }}>Display / Control</p>
                      <div className="text-xs font-semibold px-3 py-2 rounded-xl" style={{ backgroundColor: lightBg, color: ge }}>
                        📱 {product.features.display}
                      </div>
                    </div>
                  )}
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Selling Highlights</p>
                  <div className="space-y-1.5">
                    {product.highlights.map(h => (
                      <div key={h} className="flex items-start gap-2 text-xs" style={{ color: "#374151" }}>
                        <span className="shrink-0 mt-0.5" style={{ color: ge }}>✓</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Coming Soon placeholder ───────────────────────────────────────────────────
function ComingSoonPanel({ category, brand }: { category: ProductCategory; brand: typeof BRANDS[number] }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center rounded-2xl border-2 border-dashed" style={{ borderColor: "#E2E8F0" }}>
      <div className="text-5xl mb-4">{category.icon}</div>
      <h3 className="font-black text-xl mb-2" style={{ color: "#0F172A" }}>
        {brand.name} {category.label}
      </h3>
      <p className="text-sm mb-1 max-w-sm" style={{ color: "#64748B" }}>
        Spec sheet not yet loaded. Share the {brand.name} {category.label.toLowerCase()} spec file and we'll import it instantly.
      </p>
      <div className="flex items-center gap-2 mt-5 px-4 py-2 rounded-full" style={{ backgroundColor: "#F1F5F9" }}>
        <Package className="w-4 h-4" style={{ color: "#94A3B8" }} />
        <span className="text-xs font-semibold" style={{ color: "#94A3B8" }}>Awaiting spec sheet</span>
      </div>
    </div>
  );
}

// ─── Refrigerators view ────────────────────────────────────────────────────────
function RefrigeratorsView({ accent }: { accent: string }) {
  const [search, setSearch]       = useState("");
  const [subCat, setSubCat]       = useState("all");

  const q = search.toLowerCase().trim();
  const filtered = ALL_COOLING_PRODUCTS.filter(p => {
    const matchSub = subCat === "all" || p.type === subCat;
    const matchQ   = !q
      || p.name.toLowerCase().includes(q)
      || p.model.toLowerCase().includes(q)
      || p.highlights.some(h => h.toLowerCase().includes(q));
    return matchSub && matchQ;
  });

  return (
    <div>
      {/* Sub-category filter */}
      <div className="flex gap-2 flex-wrap mb-5">
        <button onClick={() => setSubCat("all")}
          className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
          style={{ backgroundColor: subCat === "all" ? accent : "#F1F5F9", color: subCat === "all" ? "#fff" : "#64748B" }}>
          All ({ALL_COOLING_PRODUCTS.length})
        </button>
        {COOLING_CATEGORIES.map(cat => {
          const active = subCat === cat.type;
          const [gs, ge] = cat.gradient;
          return (
            <button key={cat.type} onClick={() => setSubCat(active ? "all" : cat.type)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
              style={{ background: active ? `linear-gradient(135deg,${gs},${ge})` : "#F1F5F9", color: active ? "#fff" : "#64748B" }}>
              {cat.icon} {cat.label}
              <span className="rounded-full px-1.5 py-0.5 text-xs" style={{ backgroundColor: "rgba(0,0,0,0.15)" }}>{cat.count}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94A3B8" }} />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search model, capacity, feature…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none"
          style={{ borderColor: "#E2E8F0", backgroundColor: "#F8FAFC", color: "#0F172A" }}
          onFocus={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${accent}22`; }}
          onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
        />
      </div>

      {/* Product groups */}
      {COOLING_CATEGORIES.map(cat => {
        const items = filtered.filter(p => p.type === cat.type);
        if (!items.length) return null;
        const [gs, ge] = cat.gradient;
        return (
          <div key={cat.type} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ background: `linear-gradient(135deg,${gs},${ge})` }}>
                {cat.icon}
              </div>
              <h3 className="font-black text-base" style={{ color: "#0F172A" }}>{cat.label}</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: gs + "22", color: ge }}>{items.length}</span>
            </div>
            <div className="space-y-2">
              {items.map(p => <CoolingProductCard key={p.id} product={p} />)}
            </div>
          </div>
        );
      })}

      {!filtered.length && (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p className="font-bold" style={{ color: "#0F172A" }}>No products match</p>
          <p className="text-sm mt-1" style={{ color: "#64748B" }}>Try a different search term</p>
        </div>
      )}

      <p className="text-center text-xs mt-8" style={{ color: "#CBD5E1" }}>Source: 2026 Hisense Dubai Cooling Spec Sheet</p>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function ProductLibraryPage({ onBack, onAdmin }: ProductLibraryPageProps) {
  const [brandId, setBrandId]   = useState<BrandId>("hisense");
  const [catId,   setCatId]     = useState("refrigerators");

  const brand      = BRANDS.find(b => b.id === brandId)!;
  const categories = BRAND_CATEGORIES[brandId];
  const category   = categories.find(c => c.id === catId) ?? categories[0];

  // When switching brand, reset to first available category or first category
  function handleBrandSwitch(id: BrandId) {
    setBrandId(id);
    const cats = BRAND_CATEGORIES[id];
    const first = cats.find(c => c.available) ?? cats[0];
    setCatId(first.id);
  }

  return (
    <div className="wg-shell">
      <AppNav variant="light" onAdminClick={onAdmin} onHomeClick={onBack} />

      {/* ── Hero / Brand switcher ───────────────────────────────────────── */}
      <div style={{ background: `linear-gradient(135deg, ${brand.bg} 0%, #0F2D4A 100%)` }} className="py-10 px-4 sm:px-6 transition-all duration-500">
        <div className="max-w-5xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-5 hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.45)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>

          <h1 className="font-black text-3xl sm:text-4xl text-white mb-1">
            Product <span style={{ color: brand.accent }}>Library</span>
          </h1>
          <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,0.5)" }}>
            Browse the full GCC product lineup — select a brand and category
          </p>

          {/* Brand pills */}
          <div className="flex gap-3 flex-wrap">
            {BRANDS.map(b => {
              const active = b.id === brandId;
              return (
                <button key={b.id} onClick={() => handleBrandSwitch(b.id)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 transition-all"
                  style={{
                    borderColor: active ? b.accent : "rgba(255,255,255,0.12)",
                    backgroundColor: active ? b.accent + "22" : "rgba(255,255,255,0.05)",
                    boxShadow: active ? `0 4px 20px ${b.accent}44` : "none",
                  }}>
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
      <div className="sticky top-16 z-30 border-b overflow-x-auto" style={{ backgroundColor: "#ffffff", borderColor: "#E2E8F0" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex gap-1 py-2 min-w-max">
          {categories.map(cat => {
            const active = cat.id === catId;
            return (
              <button key={cat.id} onClick={() => setCatId(cat.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap relative"
                style={{
                  backgroundColor: active ? brand.accent + "15" : "transparent",
                  color: active ? brand.accent : cat.available ? "#374151" : "#CBD5E1",
                }}>
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                {!cat.available && (
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: "#F1F5F9", color: "#94A3B8" }}>Soon</span>
                )}
                {active && (
                  <motion.div layoutId="cat-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Content area ────────────────────────────────────────────────── */}
      <div className="px-4 sm:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={`${brandId}-${catId}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
              {brandId === "hisense" && catId === "refrigerators" ? (
                <RefrigeratorsView accent={brand.accent} />
              ) : (
                <ComingSoonPanel category={category} brand={brand} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 border-t" style={{ borderColor: "#E2E8F0" }}>
        <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>HISENSE</div>
        <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
      </div>
    </div>
  );
}
