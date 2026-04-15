import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageContext";
import AppNav from "@/components/AppNav";

interface ProductSelectPageProps {
  playerName: string;
  initialCategory?: ProductConfig["type"] | null;
  onSelect: (product: ProductConfig) => void;
  onBack: () => void;
  onAdmin: () => void;
}

type FilterType = ProductConfig["type"] | "all";

const CATEGORY_CONFIG: Record<string, {
  label: string;
  icon: string;
  gradient: string;
  accentColor: string;
  lightBg: string;
  lightBorder: string;
}> = {
  fridge: {
    label: "Refrigerators",
    icon: "❄️",
    gradient: "linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)",
    accentColor: "#0288D1",
    lightBg: "#EFF8FF",
    lightBorder: "#BAE0FD",
  },
  washer: {
    label: "Washing Machines",
    icon: "🫧",
    gradient: "linear-gradient(135deg, #4DD0E1 0%, #00838F 100%)",
    accentColor: "#00838F",
    lightBg: "#ECFDF5",
    lightBorder: "#A7F3D0",
  },
  "washer-dryer": {
    label: "Washer Dryers",
    icon: "💨",
    gradient: "linear-gradient(135deg, #F48FB1 0%, #C2185B 100%)",
    accentColor: "#C2185B",
    lightBg: "#FFF0F6",
    lightBorder: "#FBCFE8",
  },
  "full-range": {
    label: "Gorenje Range",
    icon: "🏠",
    gradient: "linear-gradient(135deg, #FFB74D 0%, #E65100 100%)",
    accentColor: "#E65100",
    lightBg: "#FFF7ED",
    lightBorder: "#FED7AA",
  },
};

const FILTER_TABS: { value: FilterType; label: string; icon: string }[] = [
  { value: "all", label: "All Products", icon: "📦" },
  { value: "fridge", label: "Refrigerators", icon: "❄️" },
  { value: "washer", label: "Washing Machines", icon: "🫧" },
  { value: "washer-dryer", label: "Washer Dryers", icon: "💨" },
  { value: "full-range", label: "Gorenje", icon: "🏠" },
];

function ProductCard({ product, onSelect }: { product: ProductConfig; onSelect: () => void }) {
  const cat = CATEGORY_CONFIG[product.type];
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      data-testid={`product-card-${product.id}`}
      className="group w-full text-start rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5"
      style={{
        backgroundColor: "#ffffff",
        border: `1px solid ${cat.lightBorder}`,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 24px rgba(0,0,0,0.1)`;
        (e.currentTarget as HTMLElement).style.borderColor = cat.accentColor;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
        (e.currentTarget as HTMLElement).style.borderColor = cat.lightBorder;
      }}
    >
      {/* Colorful top strip */}
      <div
        className="h-2 w-full"
        style={{ background: cat.gradient }}
      />

      <div className="p-4">
        <div className="flex items-start gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-sm"
            style={{ background: cat.lightBg, border: `1px solid ${cat.lightBorder}` }}
          >
            {product.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm mb-0.5" style={{ color: "#0F172A" }}>
              {product.name}
            </div>
            <div className="text-xs font-semibold mb-1.5" style={{ color: cat.accentColor }}>
              {product.model}
            </div>
            <p className="text-xs leading-relaxed mb-2" style={{ color: "#64748B" }}>
              {product.tagline}
            </p>
            {/* Spec pills */}
            <div className="flex flex-wrap gap-1.5">
              {product.specHighlights.slice(0, 3).map(s => (
                <span
                  key={s.label}
                  className="text-xs rounded-full px-2 py-0.5 font-medium"
                  style={{
                    backgroundColor: cat.lightBg,
                    color: cat.accentColor,
                    border: `1px solid ${cat.lightBorder}`,
                  }}
                >
                  {s.value} {s.label}
                </span>
              ))}
            </div>
          </div>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors"
            style={{ backgroundColor: cat.lightBg }}
          >
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" style={{ color: cat.accentColor }} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function ProductSelectPage({ playerName, initialCategory, onSelect, onBack, onAdmin }: ProductSelectPageProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterType>(initialCategory ?? "all");

  const filteredProducts = activeFilter === "all"
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter(p => p.type === activeFilter);

  const groupedProducts = activeFilter === "all"
    ? (["fridge", "washer", "washer-dryer", "full-range"] as ProductConfig["type"][]).map(type => ({
        type,
        products: ALL_PRODUCTS.filter(p => p.type === type),
      })).filter(g => g.products.length > 0)
    : null;

  return (
    <div className="wg-shell">
      {/* Top Navigation */}
      <AppNav
        variant="light"
        playerName={playerName}
        onAdminClick={onAdmin}
        onHomeClick={onBack}
      />

      {/* Page Header */}
      <div
        className="border-b py-8 px-4 sm:px-6"
        style={{
          background: "linear-gradient(180deg, #F0F9FF 0%, #F8FAFC 100%)",
          borderColor: "#E2E8F0",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold mb-4 transition-colors hover:opacity-70"
            style={{ color: "#64748B" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <h1 className="font-bold text-2xl mb-1" style={{ color: "#0F172A" }}>
            {t("chooseYourProduct")}
          </h1>
          <p className="text-sm" style={{ color: "#64748B" }}>
            {t("selectProduct")}, <strong style={{ color: "#00AEF0" }}>{playerName}</strong>
          </p>
        </div>
      </div>

      {/* Filter Tabs (Wayground-style pills) */}
      <div
        className="sticky top-16 z-30 px-4 sm:px-6 py-3 border-b"
        style={{ backgroundColor: "#ffffff", borderColor: "#E2E8F0" }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {FILTER_TABS.map(tab => {
              const count = tab.value === "all"
                ? ALL_PRODUCTS.length
                : ALL_PRODUCTS.filter(p => p.type === tab.value).length;
              const isActive = activeFilter === tab.value;
              const cat = tab.value !== "all" ? CATEGORY_CONFIG[tab.value] : null;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveFilter(tab.value)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all shrink-0"
                  style={{
                    backgroundColor: isActive ? (cat?.accentColor ?? "#00AEF0") : "#F1F5F9",
                    color: isActive ? "#ffffff" : "#374151",
                    boxShadow: isActive ? `0 2px 8px ${cat?.accentColor ?? "#00AEF0"}44` : "none",
                  }}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  <span
                    className="text-xs rounded-full px-1.5 py-0.5 font-bold"
                    style={{
                      backgroundColor: isActive ? "rgba(255,255,255,0.25)" : "#E2E8F0",
                      color: isActive ? "#ffffff" : "#64748B",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 sm:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {groupedProducts ? (
            groupedProducts.map((group) => {
              const cat = CATEGORY_CONFIG[group.type];
              return (
                <div key={group.type} className="mb-8">
                  {/* Section header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                      style={{ background: cat.gradient }}
                    >
                      <span style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))" }}>
                        {cat.icon}
                      </span>
                    </div>
                    <h2 className="font-bold text-base" style={{ color: "#0F172A" }}>
                      {cat.label}
                    </h2>
                    <span
                      className="text-xs rounded-full px-2 py-0.5 font-semibold"
                      style={{ backgroundColor: cat.lightBg, color: cat.accentColor, border: `1px solid ${cat.lightBorder}` }}
                    >
                      {group.products.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {group.products.map((p) => (
                      <ProductCard key={p.id} product={p} onSelect={() => onSelect(p)} />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} onSelect={() => onSelect(p)} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 px-4 border-t" style={{ borderColor: "#E2E8F0" }}>
        <div className="font-display text-sm font-black tracking-widest" style={{ color: "#00AEF0" }}>
          HISENSE
        </div>
        <div className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Go Tech and Beyond</div>
      </div>
    </div>
  );
}
