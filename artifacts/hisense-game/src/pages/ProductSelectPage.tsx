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

const CARD_BG  = "rgba(255,255,255,0.05)";
const CARD_BDR = "1px solid rgba(255,255,255,0.09)";
const ACCENT   = "#00D4B8";

function ProductCard({ product, cat, onSelect }: { product: ProductConfig; cat: TrainingCategory; onSelect: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      data-testid={`product-card-${product.id}`}
      className="group w-full text-start rounded-2xl overflow-hidden transition-all"
      style={{ backgroundColor: CARD_BG, border: CARD_BDR }}
      whileHover={{ backgroundColor: "rgba(0,212,184,0.06)", borderColor: "rgba(0,212,184,0.3)" }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${cat.gradientStart}, ${cat.gradientEnd})` }} />
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
            style={{ backgroundColor: `${cat.gradientStart}22`, border: `1px solid ${cat.gradientStart}44` }}>
            {product.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className="font-bold text-sm" style={{ color: "#ffffff" }}>{product.name}</span>
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: `${cat.gradientStart}22`, color: cat.gradientEnd }}>
                {product.brand}
              </span>
            </div>
            <div className="text-xs font-semibold mb-1" style={{ color: cat.gradientEnd }}>{product.model}</div>
            <p className="text-xs leading-relaxed mb-2" style={{ color: "rgba(255,255,255,0.45)" }}>{product.tagline}</p>
            <div className="flex flex-wrap gap-1.5">
              {product.specHighlights.slice(0, 3).map(s => (
                <span key={s.label} className="text-xs rounded-full px-2 py-0.5 font-medium"
                  style={{ backgroundColor: `${cat.gradientStart}18`, color: cat.gradientEnd, border: `1px solid ${cat.gradientStart}33` }}>
                  {s.value} {s.label}
                </span>
              ))}
            </div>
          </div>
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: "rgba(0,212,184,0.12)" }}>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" style={{ color: ACCENT }} />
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
      <AppNav variant="dark" playerName={playerName} onAdminClick={onAdmin} onHomeClick={onBack} onCategorySelect={id => setActiveCategoryId(id)} />

      {/* Header */}
      <div className="border-b px-4 sm:px-6 py-6" style={{ borderColor: "rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(0,212,184,0.04) 0%, transparent 100%)" }}>
        <div className="max-w-4xl mx-auto">
          <button onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold mb-4 hover:opacity-70 transition-opacity"
            style={{ color: "rgba(255,255,255,0.45)" }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
          <h1 className="font-bold text-2xl mb-1" style={{ color: "#ffffff" }}>{t("chooseYourProduct")}</h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            {t("selectProduct")}, <strong style={{ color: ACCENT }}>{playerName}</strong>
          </p>
        </div>
      </div>

      {/* Division tabs */}
      <div className="sticky top-16 z-30 px-4 sm:px-6 py-3 border-b"
        style={{ backgroundColor: "#111720", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="max-w-4xl mx-auto flex gap-2 flex-wrap">
          {[
            { id: "all" as const, label: "All Products", icon: "📦" },
            { id: "HA"  as const, label: "Home Appliances (HA)", icon: "🏠" },
            { id: "TV"  as const, label: "TV & Audio",           icon: "📺" },
          ].map(d => {
            const isActive = activeDivision === d.id;
            return (
              <button
                key={d.id}
                onClick={() => { setActiveDivision(d.id); setActiveCategoryId("all"); }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
                style={{
                  backgroundColor: isActive ? ACCENT : "rgba(255,255,255,0.06)",
                  color: isActive ? "#000000" : "rgba(255,255,255,0.65)",
                  boxShadow: isActive ? `0 2px 10px rgba(0,212,184,0.35)` : "none",
                }}
              >
                {d.icon} {d.label}
              </button>
            );
          })}

          {activeDivision !== "all" && allCats.map(cat => {
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(isActive ? "all" : cat.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border"
                style={{
                  backgroundColor: isActive ? cat.gradientEnd : "rgba(255,255,255,0.04)",
                  color: isActive ? "#ffffff" : "rgba(255,255,255,0.55)",
                  borderColor: isActive ? cat.gradientEnd : "rgba(255,255,255,0.1)",
                }}
              >
                {cat.icon} {cat.label}
                {isActive && <span className="font-bold ml-0.5">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product grid */}
      <div className="px-4 sm:px-6 py-7">
        <div className="max-w-4xl mx-auto">
          {groupedByCategory ? (
            groupedByCategory.map(({ cat, products }) => (
              <div key={cat.id} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg shrink-0"
                    style={{ background: `linear-gradient(135deg, ${cat.gradientStart}, ${cat.gradientEnd})` }}>
                    {cat.icon}
                  </div>
                  <h2 className="font-bold text-base" style={{ color: "#ffffff" }}>{cat.label}</h2>
                  <span className="text-xs rounded-full px-2 py-0.5 font-semibold"
                    style={{ backgroundColor: `${cat.gradientStart}22`, color: cat.gradientEnd, border: `1px solid ${cat.gradientStart}44` }}>
                    {products.length}
                  </span>
                  <span className="text-xs ml-auto rounded-full px-2 py-0.5 font-bold"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
                    {cat.division === "HA" ? "🏠 Home Appliances" : "📺 TV & Audio"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products.map(p => (
                    <ProductCard key={p.id} product={p} cat={cat} onSelect={() => onSelect(p)} />
                  ))}
                </div>
              </div>
            ))
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} cat={getCatForProduct(p)} onSelect={() => onSelect(p)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#ffffff" }}>Coming Soon</h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>Products for this category will be added by your admin.</p>
            </div>
          )}
        </div>
      </div>

      <div className="text-center py-6 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="text-sm font-black tracking-widest" style={{ color: ACCENT }}>HISENSE</div>
        <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>Go Tech and Beyond</div>
      </div>
    </div>
  );
}
