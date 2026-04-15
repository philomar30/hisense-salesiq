import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import AppNav from "@/components/AppNav";
import { useCategories, type TrainingCategory } from "@/hooks/useCategories";

interface ProductSelectPageProps {
  playerName: string;
  initialCategory?: ProductConfig["type"] | null;
  onSelect: (product: ProductConfig) => void;
  onBack: () => void;
  onAdmin: () => void;
}

const DIVISION_CONFIG = {
  HA: { label: "Home Appliances", icon: "🏠", gradient: "linear-gradient(135deg, #0077B6, #023E8A)", lightBg: "#EFF8FF", border: "#BAE0FD" },
  TV: { label: "TV & Audio",       icon: "📺", gradient: "linear-gradient(135deg, #3D405B, #1a1a2e)", lightBg: "#F5F3FF", border: "#DDD6FE" },
};

function ProductCard({ product, cat, onSelect }: { product: ProductConfig; cat: TrainingCategory; onSelect: () => void }) {
  const lightBg   = cat.gradientStart + "22";
  const accentColor = cat.gradientEnd;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      data-testid={`product-card-${product.id}`}
      className="group w-full text-start rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
      style={{ backgroundColor: "#ffffff", border: "1px solid #E2E8F0", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = cat.gradientStart;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 24px rgba(0,0,0,0.1)`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "#E2E8F0";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
      }}
    >
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${cat.gradientStart}, ${cat.gradientEnd})` }} />
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-sm" style={{ backgroundColor: lightBg, border: `1px solid ${cat.gradientStart}33` }}>
            {product.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <div className="font-bold text-sm" style={{ color: "#0F172A" }}>{product.name}</div>
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: lightBg, color: accentColor }}>{product.brand}</span>
            </div>
            <div className="text-xs font-semibold mb-1.5" style={{ color: accentColor }}>{product.model}</div>
            <p className="text-xs leading-relaxed mb-2" style={{ color: "#64748B" }}>{product.tagline}</p>
            <div className="flex flex-wrap gap-1.5">
              {product.specHighlights.slice(0, 3).map(s => (
                <span key={s.label} className="text-xs rounded-full px-2 py-0.5 font-medium" style={{ backgroundColor: lightBg, color: accentColor, border: `1px solid ${cat.gradientStart}44` }}>
                  {s.value} {s.label}
                </span>
              ))}
            </div>
          </div>
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: lightBg }}>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" style={{ color: accentColor }} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function ProductSelectPage({ playerName, initialCategory, onSelect, onBack, onAdmin }: ProductSelectPageProps) {
  const { t } = useLanguage();
  const { categories, haCategories, tvCategories } = useCategories();
  const [activeDivision, setActiveDivision] = useState<"HA" | "TV" | "all">(
    initialCategory
      ? (haCategories.some(c => c.id === initialCategory) ? "HA" : "TV")
      : "all"
  );
  const [activeCategoryId, setActiveCategoryId] = useState<string | "all">(initialCategory ?? "all");

  const allCats: TrainingCategory[] = activeDivision === "all"
    ? categories
    : activeDivision === "HA" ? haCategories : tvCategories;

  const filteredProducts = activeCategoryId === "all"
    ? ALL_PRODUCTS.filter(p => activeDivision === "all" || (activeDivision === "HA" ? haCategories : tvCategories).some(c => c.id === p.type))
    : ALL_PRODUCTS.filter(p => p.type === activeCategoryId);

  const groupedByCategory = activeCategoryId === "all"
    ? allCats.map(cat => ({
        cat,
        products: ALL_PRODUCTS.filter(p => p.type === cat.id),
      })).filter(g => g.products.length > 0)
    : null;

  const getCatForProduct = (p: ProductConfig) =>
    categories.find(c => c.id === p.type) ?? categories[0];

  return (
    <div className="wg-shell">
      <AppNav variant="light" playerName={playerName} onAdminClick={onAdmin} onHomeClick={onBack} onCategorySelect={id => setActiveCategoryId(id)} />

      {/* Header */}
      <div className="border-b py-8 px-4 sm:px-6" style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #F8FAFC 100%)", borderColor: "#E2E8F0" }}>
        <div className="max-w-4xl mx-auto">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold mb-4 hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
          <h1 className="font-bold text-2xl mb-1" style={{ color: "#0F172A" }}>{t("chooseYourProduct")}</h1>
          <p className="text-sm" style={{ color: "#64748B" }}>
            {t("selectProduct")}, <strong style={{ color: "#00AEF0" }}>{playerName}</strong>
          </p>
        </div>
      </div>

      {/* Division tabs */}
      <div className="sticky top-16 z-30 px-4 sm:px-6 py-3 border-b" style={{ backgroundColor: "#ffffff", borderColor: "#E2E8F0" }}>
        <div className="max-w-4xl mx-auto flex gap-2 flex-wrap">
          {/* Division pills */}
          {[
            { id: "all" as const, label: "All Products", icon: "📦" },
            { id: "HA" as const,  label: "Home Appliances (HA)", icon: "🏠" },
            { id: "TV" as const,  label: "TV & Audio",          icon: "📺" },
          ].map(d => {
            const isActive = activeDivision === d.id;
            return (
              <button
                key={d.id}
                onClick={() => { setActiveDivision(d.id); setActiveCategoryId("all"); }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
                style={{
                  backgroundColor: isActive ? "#00AEF0" : "#F1F5F9",
                  color: isActive ? "#ffffff" : "#374151",
                  boxShadow: isActive ? "0 2px 8px rgba(0,174,240,0.35)" : "none",
                }}
              >
                {d.icon} {d.label}
              </button>
            );
          })}

          {/* Category sub-pills */}
          {activeDivision !== "all" && allCats.map(cat => {
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(isActive ? "all" : cat.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border"
                style={{
                  backgroundColor: isActive ? cat.gradientEnd : "#ffffff",
                  color: isActive ? "#ffffff" : "#374151",
                  borderColor: isActive ? cat.gradientEnd : "#E2E8F0",
                }}
              >
                {cat.icon} {cat.label}
                {isActive && <span className="text-xs font-bold ml-0.5">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product grid */}
      <div className="px-4 sm:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {groupedByCategory ? (
            groupedByCategory.map(({ cat, products }) => {
              const divCfg = DIVISION_CONFIG[cat.division as "HA" | "TV"];
              return (
                <div key={cat.id} className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg shrink-0" style={{ background: `linear-gradient(135deg, ${cat.gradientStart}, ${cat.gradientEnd})` }}>
                      {cat.icon}
                    </div>
                    <h2 className="font-bold text-base" style={{ color: "#0F172A" }}>{cat.label}</h2>
                    <span className="text-xs rounded-full px-2 py-0.5 font-semibold border" style={{ backgroundColor: divCfg.lightBg, color: cat.gradientEnd, borderColor: divCfg.border }}>
                      {products.length}
                    </span>
                    <span className="text-xs ml-auto rounded-full px-2 py-0.5 font-bold" style={{ backgroundColor: divCfg.lightBg, color: "#374151" }}>
                      {divCfg.icon} {divCfg.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {products.map(p => (
                      <ProductCard key={p.id} product={p} cat={cat} onSelect={() => onSelect(p)} />
                    ))}
                  </div>
                </div>
              );
            })
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} cat={getCatForProduct(p)} onSelect={() => onSelect(p)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#0F172A" }}>Coming Soon</h3>
              <p className="text-sm" style={{ color: "#64748B" }}>Products for this category will be added by your admin.</p>
            </div>
          )}
        </div>
      </div>

      <div className="text-center py-6 border-t" style={{ borderColor: "#E2E8F0" }}>
        <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>HISENSE</div>
        <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
      </div>
    </div>
  );
}
