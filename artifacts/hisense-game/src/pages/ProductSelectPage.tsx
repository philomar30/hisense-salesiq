import { motion } from "framer-motion";
import { ChevronRight, Refrigerator, WashingMachine } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";

interface ProductSelectPageProps {
  playerName: string;
  onSelect: (product: ProductConfig) => void;
  onBack: () => void;
}

const TYPE_CONFIG = {
  fridge: { label: "Refrigerators", icon: "❄️", color: "text-cyan-400", border: "border-cyan-400/30", bg: "from-cyan-500/10" },
  washer: { label: "Washing Machines", icon: "🫧", color: "text-blue-400", border: "border-blue-400/30", bg: "from-blue-500/10" },
  "washer-dryer": { label: "Washer Dryers", icon: "💨", color: "text-rose-400", border: "border-rose-400/30", bg: "from-rose-500/10" },
};

const FRIDGES = ALL_PRODUCTS.filter(p => p.type === "fridge");
const WASHERS = ALL_PRODUCTS.filter(p => p.type === "washer");
const WASHER_DRYERS = ALL_PRODUCTS.filter(p => p.type === "washer-dryer");

function ProductCard({ product, index, onSelect }: { product: ProductConfig; index: number; onSelect: () => void }) {
  const tc = TYPE_CONFIG[product.type];
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.07 }}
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

function ProductGroup({ products, type, startIndex, onSelect }: { products: ProductConfig[]; type: ProductConfig["type"]; startIndex: number; onSelect: (p: ProductConfig) => void }) {
  if (products.length === 0) return null;
  const tc = TYPE_CONFIG[type];
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{tc.icon}</span>
        <h2 className={`font-bold text-sm uppercase tracking-wider ${tc.color}`}>{tc.label}</h2>
        <span className={`text-xs bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-muted-foreground`}>{products.length}</span>
      </div>
      <div className="space-y-2">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={startIndex + i} onSelect={() => onSelect(p)} />
        ))}
      </div>
    </div>
  );
}

export default function ProductSelectPage({ playerName, onSelect, onBack }: ProductSelectPageProps) {
  return (
    <div className="min-h-screen grid-bg p-4 pb-10 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 pt-4"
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

        {/* Product groups */}
        <ProductGroup products={FRIDGES} type="fridge" startIndex={0} onSelect={onSelect} />
        <ProductGroup products={WASHERS} type="washer" startIndex={FRIDGES.length} onSelect={onSelect} />
        <ProductGroup products={WASHER_DRYERS} type="washer-dryer" startIndex={FRIDGES.length + WASHERS.length} onSelect={onSelect} />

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

        {/* Footer */}
        <div className="text-center mt-6">
          <div className="font-display text-sm font-black text-primary tracking-widest">HISENSE</div>
          <div className="text-xs text-muted-foreground mt-0.5">Go Tech and Beyond</div>
        </div>
      </div>
    </div>
  );
}
