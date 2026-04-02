import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";

interface ProductSelectPageProps {
  playerName: string;
  initialCategory?: ProductConfig["type"] | null;
  onSelect: (product: ProductConfig) => void;
  onBack: () => void;
}

const TYPE_CONFIG = {
  fridge: { label: "Refrigerators", icon: "❄️", color: "text-cyan-400", border: "border-cyan-400/30", bg: "from-cyan-500/10", active: "bg-cyan-500/20 border-cyan-400/60" },
  washer: { label: "Washing Machines", icon: "🫧", color: "text-blue-400", border: "border-blue-400/30", bg: "from-blue-500/10", active: "bg-blue-500/20 border-blue-400/60" },
  "washer-dryer": { label: "Washer Dryers", icon: "💨", color: "text-rose-400", border: "border-rose-400/30", bg: "from-rose-500/10", active: "bg-rose-500/20 border-rose-400/60" },
};

type FilterType = ProductConfig["type"] | "all";

const FILTER_TABS: { value: FilterType; label: string; icon: string }[] = [
  { value: "all", label: "All Products", icon: "🏠" },
  { value: "fridge", label: "Fridges", icon: "❄️" },
  { value: "washer", label: "Washers", icon: "🫧" },
  { value: "washer-dryer", label: "Dryers", icon: "💨" },
];

function ProductCard({ product, index, onSelect }: { product: ProductConfig; index: number; onSelect: () => void }) {
  const tc = TYPE_CONFIG[product.type];
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 + index * 0.06 }}
      onClick={onSelect}
      data-testid={`product-card-${product.id}`}
      className={`w-full text-left bg-gradient-to-br ${tc.bg} to-transparent border ${tc.border} hover:border-white/30 rounded-2xl p-4 transition-all hover:scale-[1.02] active:scale-[0.98] group`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center text-xl shrink-0 shadow-lg`}>
          {product.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-bold text-white text-sm leading-tight">{product.name}</h3>
          </div>
          <div className={`text-xs font-bold ${tc.color} mb-1`}>{product.model}</div>
          <p className="text-xs text-muted-foreground leading-relaxed italic">{product.tagline}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {product.specHighlights.slice(0, 3).map(s => (
              <span key={s.label} className="text-xs bg-white/5 border border-white/10 rounded-md px-1.5 py-0.5">
                <span className={`font-bold ${tc.color}`}>{s.value}</span>
                <span className="text-muted-foreground ml-1">{s.label}</span>
              </span>
            ))}
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
      </div>
    </motion.button>
  );
}

export default function ProductSelectPage({ playerName, initialCategory, onSelect, onBack }: ProductSelectPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>(initialCategory ?? "all");

  const filteredProducts = activeFilter === "all"
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter(p => p.type === activeFilter);

  const groupedProducts = activeFilter === "all"
    ? (["fridge", "washer", "washer-dryer"] as ProductConfig["type"][]).map(type => ({
        type,
        products: ALL_PRODUCTS.filter(p => p.type === type),
      })).filter(g => g.products.length > 0)
    : null;

  return (
    <div className="min-h-screen grid-bg p-4 pb-10 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5 pt-4"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-3 py-1.5 mb-4">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-xs font-semibold tracking-wider uppercase">Promoter Training Program</span>
          </div>
          <h1 className="font-display text-2xl font-black text-white mb-1">
            Welcome, <span className="text-primary">{playerName}</span>
          </h1>
          <p className="text-muted-foreground text-sm">Choose the product you want to train on today</p>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-4 gap-2 mb-5"
        >
          {FILTER_TABS.map(tab => {
            const count = tab.value === "all" ? ALL_PRODUCTS.length : ALL_PRODUCTS.filter(p => p.type === tab.value).length;
            const isActive = activeFilter === tab.value;
            const tc = tab.value !== "all" ? TYPE_CONFIG[tab.value] : null;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`rounded-xl p-3 border text-center transition-all hover:scale-[1.03] active:scale-[0.97] ${
                  isActive
                    ? tc ? tc.active : "bg-primary/20 border-primary/60"
                    : "bg-card/40 border-border hover:border-white/20"
                }`}
              >
                <div className="text-lg mb-1">{tab.icon}</div>
                <div className={`font-bold text-xs leading-tight ${isActive && tc ? tc.color : isActive ? "text-primary" : "text-white"}`}>
                  {tab.label}
                </div>
                <div className="text-muted-foreground text-xs mt-0.5">{count}</div>
              </button>
            );
          })}
        </motion.div>

        {/* Product list — grouped when showing all, flat when filtered */}
        {groupedProducts ? (
          groupedProducts.map((group, gi) => {
            const tc = TYPE_CONFIG[group.type];
            return (
              <div key={group.type} className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{tc.icon}</span>
                  <h2 className={`font-bold text-sm uppercase tracking-wider ${tc.color}`}>{tc.label}</h2>
                  <span className="text-xs bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-muted-foreground">{group.products.length}</span>
                </div>
                <div className="space-y-2">
                  {group.products.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={gi * 3 + i} onSelect={() => onSelect(p)} />
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div className="space-y-2 mb-5">
            {filteredProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onSelect={() => onSelect(p)} />
            ))}
          </div>
        )}

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onBack}
          className="w-full text-center text-sm text-muted-foreground hover:text-white transition-colors mt-2 py-2"
        >
          ← Back to intro
        </motion.button>

        <div className="text-center mt-6">
          <div className="font-display text-sm font-black text-primary tracking-widest">HISENSE</div>
          <div className="text-xs text-muted-foreground mt-0.5">Go Tech and Beyond</div>
        </div>
      </div>
    </div>
  );
}
