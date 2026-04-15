import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowLeft, Search, Zap, Thermometer, Wind, Check, X } from "lucide-react";
import AppNav from "@/components/AppNav";
import { ALL_COOLING_PRODUCTS, COOLING_CATEGORIES, type CoolingSpec } from "@/data/coolingSpecData";

interface ProductLibraryPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

// ─── Feature icon badge ───────────────────────────────────────────────────────
function FeatureBadge({ on, label }: { on?: boolean; label: string }) {
  return (
    <span
      className="flex items-center gap-1 text-xs px-2 py-1 rounded-full font-semibold"
      style={{
        backgroundColor: on ? "rgba(0,174,240,0.12)" : "rgba(0,0,0,0.04)",
        color: on ? "#0077B6" : "#94A3B8",
        textDecoration: on ? "none" : "none",
      }}
    >
      {on ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
      {label}
    </span>
  );
}

// ─── Spec row in the table ────────────────────────────────────────────────────
function SpecRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-2 border-b last:border-0" style={{ borderColor: "#F1F5F9" }}>
      <span className="text-xs font-semibold min-w-[160px] shrink-0 pt-0.5" style={{ color: "#94A3B8" }}>{label}</span>
      <span className="text-xs font-bold flex-1" style={{ color: "#1E293B" }}>{value}</span>
    </div>
  );
}

// ─── Product card ─────────────────────────────────────────────────────────────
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
      {/* Color stripe */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${gs}, ${ge})` }} />

      {/* Header */}
      <button onClick={() => setOpen(p => !p)} className="w-full text-start p-4 flex items-start gap-3 group hover:bg-gray-50/50 transition-colors">
        {/* Icon badge */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 group-hover:scale-105 transition-transform"
          style={{ background: `linear-gradient(135deg, ${gs}, ${ge})` }}
        >
          {product.icon}
        </div>

        <div className="flex-1 min-w-0">
          {/* Name & type */}
          <div className="flex items-start gap-2 mb-0.5 flex-wrap">
            <span className="font-bold text-sm" style={{ color: "#0F172A" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: lightBg, color: ge }}>
              {cat.icon} {cat.label}
            </span>
          </div>

          {/* Model */}
          <div className="text-xs font-mono font-bold mb-1.5" style={{ color: ge }}>{product.model}</div>

          {/* Capacity + Energy pills */}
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
              <span key={c} className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="shrink-0 mt-1">
          {open
            ? <ChevronUp className="w-4 h-4" style={{ color: ge }} />
            : <ChevronDown className="w-4 h-4" style={{ color: "#94A3B8" }} />
          }
        </div>
      </button>

      {/* Expanded detail */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Specs table */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Technical Specifications</p>
                  <div className="rounded-xl border overflow-hidden" style={{ borderColor: "#E2E8F0" }}>
                    <div className="px-4 divide-y" style={{ divideColor: "#F1F5F9" }}>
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

                {/* Features + Highlights */}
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

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductLibraryPage({ onBack, onAdmin }: ProductLibraryPageProps) {
  const [search, setSearch]               = useState("");
  const [activeType, setActiveType]       = useState<string>("all");

  const q = search.toLowerCase().trim();
  const filtered = ALL_COOLING_PRODUCTS.filter(p => {
    const matchType = activeType === "all" || p.type === activeType;
    const matchSearch = !q
      || p.name.toLowerCase().includes(q)
      || p.model.toLowerCase().includes(q)
      || p.type.toLowerCase().includes(q)
      || p.highlights.some(h => h.toLowerCase().includes(q))
      || (p.specs.totalCapacity ?? "").toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  const UPCOMING_TECH = [
    { icon: "🧠", title: "AI Home Intelligence",  desc: "Smart home ecosystem connecting all Hisense appliances",     tag: "Coming 2025",    color: "#00AEF0" },
    { icon: "🌱", title: "EcoSmart Zero",          desc: "Industry-leading energy efficiency across the full range",   tag: "Coming Soon",    color: "#22C55E" },
    { icon: "📡", title: "ConnectLife 3.0",         desc: "Next-gen IoT platform with voice & AI integration",          tag: "In Development", color: "#8B5CF6" },
    { icon: "🌡️", title: "VitaFresh Pro",           desc: "Precision freshness control for every food type",            tag: "Launching Q3",   color: "#F59E0B" },
  ];

  return (
    <div className="wg-shell">
      <AppNav variant="light" onAdminClick={onAdmin} onHomeClick={onBack} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <div style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0F2D4A 60%, #0a1e38 100%)" }} className="py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-5 hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.5)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <h1 className="font-black text-3xl sm:text-4xl text-white mb-2">
            Product <span style={{ color: "#00AEF0" }}>Library</span>
          </h1>
          <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
            Complete 2026 Hisense GCC cooling lineup — {ALL_COOLING_PRODUCTS.length} products across {COOLING_CATEGORIES.length} categories
          </p>

          {/* Category filter row */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveType("all")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all"
              style={{ backgroundColor: activeType === "all" ? "#00AEF0" : "rgba(255,255,255,0.08)", color: activeType === "all" ? "#000" : "rgba(255,255,255,0.7)" }}
            >
              All Products
              <span className="text-xs rounded-full px-1.5 py-0.5 font-bold" style={{ backgroundColor: activeType === "all" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.1)" }}>
                {ALL_COOLING_PRODUCTS.length}
              </span>
            </button>
            {COOLING_CATEGORIES.map(cat => {
              const isActive = activeType === cat.type;
              return (
                <button
                  key={cat.type}
                  onClick={() => setActiveType(isActive ? "all" : cat.type)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: isActive ? `linear-gradient(135deg, ${cat.gradient[0]}, ${cat.gradient[1]})` : "rgba(255,255,255,0.06)",
                    color: isActive ? "#ffffff" : "rgba(255,255,255,0.65)",
                    boxShadow: isActive ? `0 4px 12px ${cat.gradient[1]}55` : "none",
                  }}
                >
                  {cat.icon} {cat.label}
                  <span className="text-xs rounded-full px-1.5 py-0.5 font-bold ml-0.5" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Search ──────────────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 px-4 sm:px-6 py-3 border-b" style={{ backgroundColor: "#ffffff", borderColor: "#E2E8F0" }}>
        <div className="max-w-5xl mx-auto">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94A3B8" }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by model, capacity, feature…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all"
              style={{ borderColor: "#E2E8F0", backgroundColor: "#F8FAFC", color: "#0F172A" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
            />
          </div>
          {filtered.length > 0 && (
            <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>{filtered.length} product{filtered.length !== 1 ? "s" : ""} shown</p>
          )}
        </div>
      </div>

      {/* ── Products (grouped by category) ────────────────────────── */}
      <div className="px-4 sm:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {COOLING_CATEGORIES.map(cat => {
            const catProducts = filtered.filter(p => p.type === cat.type);
            if (!catProducts.length && activeType !== "all") return null;
            if (!catProducts.length) return null;
            const [gs, ge] = cat.gradient;
            return (
              <div key={cat.type} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${gs}, ${ge})` }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h2 className="font-black text-lg" style={{ color: "#0F172A" }}>{cat.label}</h2>
                    <p className="text-xs" style={{ color: "#64748B" }}>{catProducts.length} model{catProducts.length !== 1 ? "s" : ""}</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {catProducts.map((p, i) => (
                    <CoolingProductCard key={p.id} product={p} defaultOpen={i === 0 && !search && activeType !== "all"} />
                  ))}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#0F172A" }}>No products found</h3>
              <p className="text-sm" style={{ color: "#64748B" }}>Try searching for a model number, capacity, or feature like "water dispenser"</p>
            </div>
          )}

          {/* ── Upcoming Technologies ────────────────────────────────── */}
          <div className="mt-12 pt-8 border-t" style={{ borderColor: "#E2E8F0" }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🚀</span>
              <div>
                <h2 className="font-black text-xl" style={{ color: "#0F172A" }}>Upcoming Technologies</h2>
                <p className="text-sm" style={{ color: "#64748B" }}>What's coming next from Hisense</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {UPCOMING_TECH.map((tech, i) => (
                <motion.div key={tech.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                  className="rounded-2xl p-4 border" style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }}>
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: tech.color + "18", border: `1px solid ${tech.color}33` }}>
                      {tech.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm" style={{ color: "#0F172A" }}>{tech.title}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: tech.color + "18", color: tech.color }}>{tech.tag}</span>
                      </div>
                      <p className="text-xs" style={{ color: "#64748B" }}>{tech.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs mt-6" style={{ color: "#94A3B8" }}>
              Specs source: 2026 Hisense Dubai Cooling Spec Sheet
            </p>
          </div>
        </div>
      </div>

      <div className="text-center py-6 border-t" style={{ borderColor: "#E2E8F0" }}>
        <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>HISENSE</div>
        <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
      </div>
    </div>
  );
}
