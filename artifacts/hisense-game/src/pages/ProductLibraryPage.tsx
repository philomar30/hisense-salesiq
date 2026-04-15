import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowLeft, Search } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import AppNav from "@/components/AppNav";
import { useCategories } from "@/hooks/useCategories";

interface ProductLibraryPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onStartTraining?: (productId: string) => void;
}

const DIVISION_CONFIG = {
  HA: { label: "Home Appliances", icon: "🏠", gradient: "linear-gradient(135deg, #0077B6, #023E8A)", bg: "#EFF8FF", border: "#BAE0FD" },
  TV: { label: "TV & Audio",      icon: "📺", gradient: "linear-gradient(135deg, #3D405B, #1a1a2e)", bg: "#F5F3FF", border: "#DDD6FE" },
};

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "#F1F5F9" }}>
      <span className="text-xs font-semibold min-w-[140px] shrink-0" style={{ color: "#94A3B8" }}>{label}</span>
      <span className="text-xs font-bold text-right flex-1" style={{ color: "#1E293B" }}>{value}</span>
    </div>
  );
}

function ProductCard({ product, cat, defaultOpen = false }: {
  product: ProductConfig;
  cat: ReturnType<typeof useCategories>["categories"][number];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const lightBg = cat.gradientStart + "18";
  const accentColor = cat.gradientEnd;

  // Build spec rows from product.spec object + specHighlights
  const specEntries: { label: string; value: string }[] = [];
  const specObj = product.spec as Record<string, string | undefined> | undefined;
  if (specObj) {
    const labelMap: Record<string, string> = {
      model: "Model Number", totalCapacity: "Total Capacity", fridgeCapacity: "Fridge Capacity",
      freezerCapacity: "Freezer Capacity", freshChoiceCapacity: "My Fresh Choice Zone",
      dimensions: "Dimensions (H×W×D)", energyRating: "Energy Rating",
      washCapacity: "Wash Capacity", spinSpeed: "Spin Speed (Max)",
      energyClass: "Energy Class", noiseLevel: "Noise Level",
      programs: "Wash Programs", steamFunction: "Steam Function",
      dryCap: "Dry Capacity", condenserType: "Condenser Type",
      range: "Product Range", origin: "Origin",
    };
    for (const [key, val] of Object.entries(specObj)) {
      if (val) specEntries.push({ label: labelMap[key] ?? key, value: String(val) });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "#ffffff", border: "1px solid #E2E8F0", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      {/* Header stripe */}
      <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${cat.gradientStart}, ${cat.gradientEnd})` }} />

      <button
        onClick={() => setOpen(p => !p)}
        className="w-full text-start p-4 flex items-center gap-4 group"
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shrink-0"
          style={{ backgroundColor: lightBg, border: `1px solid ${cat.gradientStart}33` }}
        >
          {product.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className="font-bold text-base" style={{ color: "#0F172A" }}>{product.name}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: lightBg, color: accentColor }}>
              {product.brand}
            </span>
            {product.division && (
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full border" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                {product.division}
              </span>
            )}
          </div>
          <div className="text-xs font-bold mb-1" style={{ color: accentColor }}>{product.model}</div>
          <p className="text-xs" style={{ color: "#64748B" }}>{product.tagline}</p>
          {/* Spec highlights pills */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {product.specHighlights.slice(0, 4).map(s => (
              <span key={s.label} className="text-xs rounded-full px-2 py-0.5 font-semibold" style={{ backgroundColor: lightBg, color: accentColor, border: `1px solid ${cat.gradientStart}33` }}>
                {s.value} {s.label}
              </span>
            ))}
          </div>
        </div>
        <div className="shrink-0 ml-2">
          {open ? <ChevronUp className="w-5 h-5" style={{ color: accentColor }} /> : <ChevronDown className="w-5 h-5" style={{ color: "#94A3B8" }} />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              {/* Categories / Feature Tags */}
              {product.categories && product.categories.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Feature Categories</div>
                  <div className="flex flex-wrap gap-2">
                    {product.categories.map(c => (
                      <div key={c.label} className="flex items-center gap-1.5 text-xs rounded-xl px-2.5 py-1.5 border" style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }}>
                        <span>{c.icon}</span>
                        <span className="font-semibold" style={{ color: "#374151" }}>{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Specs Table */}
              {specEntries.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Technical Specifications</div>
                  <div className="rounded-xl overflow-hidden border" style={{ borderColor: "#E2E8F0" }}>
                    <div className="px-4 divide-y" style={{ borderColor: "#F1F5F9" }}>
                      {specEntries.map(s => <SpecRow key={s.label} label={s.label} value={s.value} />)}
                    </div>
                  </div>
                </div>
              )}

              {/* Key Features */}
              {product.features && product.features.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#94A3B8" }}>Key Features</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.slice(0, 6).map(f => (
                      <div key={f.id} className="flex items-start gap-2.5 p-3 rounded-xl" style={{ backgroundColor: lightBg, border: `1px solid ${cat.gradientStart}22` }}>
                        <span className="text-xl shrink-0 mt-0.5">{f.icon}</span>
                        <div>
                          <div className="font-bold text-xs mb-0.5" style={{ color: accentColor }}>{f.name}</div>
                          <div className="text-xs leading-relaxed" style={{ color: "#64748B" }}>{f.shortDesc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProductLibraryPage({ onBack, onAdmin }: ProductLibraryPageProps) {
  const { categories } = useCategories();
  const [search, setSearch]               = useState("");
  const [activeDivision, setActiveDivision] = useState<"all" | "HA" | "TV">("all");

  const getCat = (p: ProductConfig) => categories.find(c => c.id === p.type) ?? {
    id: p.type, division: "HA", label: p.type, icon: "📦",
    gradientStart: "#00AEF0", gradientEnd: "#0077B6", isBuiltIn: true, sortOrder: 0,
  };

  const filtered = ALL_PRODUCTS.filter(p => {
    const matchDivision = activeDivision === "all" || p.division === activeDivision;
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.model.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    return matchDivision && matchSearch;
  });

  const haProducts = filtered.filter(p => p.division === "HA");
  const tvProducts = filtered.filter(p => p.division === "TV");

  const UPCOMING_TECH = [
    { icon: "🧠", title: "AI Home Intelligence", desc: "Smart home ecosystem connecting all Hisense appliances", tag: "Coming 2025", color: "#00AEF0" },
    { icon: "🌱", title: "EcoSmart Zero",         desc: "Industry-leading energy efficiency across the full range", tag: "Coming Soon", color: "#22C55E" },
    { icon: "📡", title: "ConnectLife 3.0",        desc: "Next-gen IoT platform with voice & AI integration",    tag: "In Development", color: "#8B5CF6" },
    { icon: "🌡️", title: "VitaFresh Pro",          desc: "Precision freshness control for every food type",     tag: "Launching Q3", color: "#F59E0B" },
  ];

  return (
    <div className="wg-shell">
      <AppNav variant="light" onAdminClick={onAdmin} onHomeClick={onBack} />

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0F2D4A 60%, #0a1e38 100%)" }} className="py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-5 hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.5)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <h1 className="font-black text-3xl sm:text-4xl text-white mb-2">
            Product <span style={{ color: "#00AEF0" }}>Library</span>
          </h1>
          <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
            Full specs and features for the complete Hisense & Gorenje GCC lineup — {ALL_PRODUCTS.length} products
          </p>

          {/* Division pills */}
          <div className="flex gap-2 flex-wrap">
            {[
              { id: "all", label: "All Products", count: ALL_PRODUCTS.length },
              { id: "HA",  label: "🏠 Home Appliances", count: ALL_PRODUCTS.filter(p => p.division === "HA").length },
              { id: "TV",  label: "📺 TV & Audio",      count: ALL_PRODUCTS.filter(p => p.division === "TV").length },
            ].map(d => {
              const isActive = activeDivision === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveDivision(d.id as "all" | "HA" | "TV")}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  style={{
                    backgroundColor: isActive ? "#00AEF0" : "rgba(255,255,255,0.08)",
                    color: isActive ? "#000" : "rgba(255,255,255,0.65)",
                  }}
                >
                  {d.label}
                  <span className="text-xs rounded-full px-1.5 py-0.5 font-bold" style={{ backgroundColor: isActive ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.1)" }}>
                    {d.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="sticky top-16 z-30 px-4 sm:px-6 py-3 border-b" style={{ backgroundColor: "#ffffff", borderColor: "#E2E8F0" }}>
        <div className="max-w-5xl mx-auto">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94A3B8" }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products, models, brands…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all"
              style={{ borderColor: "#E2E8F0", backgroundColor: "#F8FAFC", color: "#0F172A" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
            />
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="px-4 sm:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {(activeDivision === "all" || activeDivision === "HA") && haProducts.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl" style={{ background: DIVISION_CONFIG.HA.gradient }}>🏠</div>
                <h2 className="font-black text-xl" style={{ color: "#0F172A" }}>Home Appliances</h2>
                <span className="text-sm text-white font-bold rounded-full px-2.5 py-0.5" style={{ backgroundColor: "#0077B6" }}>{haProducts.length}</span>
              </div>
              <div className="space-y-3">
                {haProducts.map((p, i) => <ProductCard key={p.id} product={p} cat={getCat(p)} defaultOpen={i === 0 && !search} />)}
              </div>
            </div>
          )}

          {(activeDivision === "all" || activeDivision === "TV") && tvProducts.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl" style={{ background: DIVISION_CONFIG.TV.gradient }}>📺</div>
                <h2 className="font-black text-xl" style={{ color: "#0F172A" }}>TV & Audio</h2>
                <span className="text-sm text-white font-bold rounded-full px-2.5 py-0.5" style={{ backgroundColor: "#3D405B" }}>{tvProducts.length}</span>
              </div>
              <div className="space-y-3">
                {tvProducts.map(p => <ProductCard key={p.id} product={p} cat={getCat(p)} />)}
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#0F172A" }}>No products found</h3>
              <p className="text-sm" style={{ color: "#64748B" }}>Try a different search term</p>
            </div>
          )}

          {/* Upcoming Technologies */}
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
                <motion.div
                  key={tech.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-2xl p-4 border"
                  style={{ backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: tech.color + "18", border: `1px solid ${tech.color}33` }}>
                      {tech.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm" style={{ color: "#0F172A" }}>{tech.title}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: tech.color + "18", color: tech.color }}>
                          {tech.tag}
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "#64748B" }}>{tech.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs mt-6" style={{ color: "#94A3B8" }}>
              Product specs will be updated as new models are added by your admin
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
