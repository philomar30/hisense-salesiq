import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, CheckCircle, Info, Star, Lightbulb, X, Trophy } from "lucide-react";
import type { ProductConfig } from "@/data/types";

interface ExplorerPageProps {
  playerName: string;
  product: ProductConfig;
  onComplete: () => void;
}

export default function ExplorerPage({ playerName, product, onComplete }: ExplorerPageProps) {
  const { features: FEATURES, categoryMeta: CATEGORIES, spec: PRODUCT_SPEC, specHighlights, competitorComparison } = product;

  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showSpec, setShowSpec] = useState(false);
  const [showCompetitors, setShowCompetitors] = useState(false);

  const handleSelect = (id: string) => {
    setSelectedFeature(id);
    setViewed(prev => new Set([...prev, id]));
    setShowSpec(false);
    setShowCompetitors(false);
  };

  const allViewed = viewed.size >= FEATURES.length;
  const feature = FEATURES.find(f => f.id === selectedFeature);

  const filteredFeatures = activeCategory === "all"
    ? FEATURES
    : FEATURES.filter(f => f.category === activeCategory);

  const handleFinish = () => {
    onComplete();
  };

  const handleFilterClick = (id: string) => {
    setActiveCategory(id);
    setShowSpec(false);
    setShowCompetitors(false);
    setSelectedFeature(null);
  };

  return (
    <div className="min-h-screen grid-bg p-4 pb-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-3 py-1 mb-2">
                <Star className="w-3 h-3 text-yellow-400" />
                <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Feature Explorer</span>
              </div>
              <h1 className="font-display text-2xl font-black text-white">{product.name} Deep-Dive</h1>
              <p className="text-muted-foreground text-sm mt-1">Tap each feature to learn everything about it, {playerName}</p>
            </div>
            <div className="text-right">
              <div className="font-display text-3xl font-black text-yellow-400">{viewed.size}<span className="text-muted-foreground text-lg">/{FEATURES.length}</span></div>
              <div className="text-xs text-muted-foreground">Explored</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${(viewed.size / FEATURES.length) * 100}%` }}
            />
          </div>
        </motion.div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          <button
            onClick={() => handleFilterClick("all")}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              activeCategory === "all" && !showSpec && !showCompetitors
                ? "bg-white/10 border-white/30 text-white"
                : "border-border text-muted-foreground hover:border-white/20"
            }`}
          >
            All Features ({FEATURES.length})
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleFilterClick(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                activeCategory === cat.id && !showSpec && !showCompetitors
                  ? `bg-white/10 border-white/30 ${cat.color}`
                  : "border-border text-muted-foreground hover:border-white/20"
              }`}
            >
              <span>{cat.icon}</span> {cat.label}
              <span className="opacity-60">({FEATURES.filter(f => f.category === cat.id).length})</span>
            </button>
          ))}
          <button
            onClick={() => { setShowSpec(v => !v); setShowCompetitors(false); setSelectedFeature(null); }}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              showSpec
                ? "bg-primary/20 border-primary/50 text-primary"
                : "border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            📐 Spec Sheet
          </button>
          {competitorComparison && (
            <button
              onClick={() => { setShowCompetitors(v => !v); setShowSpec(false); setSelectedFeature(null); }}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                showCompetitors
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
                  : "border-border text-muted-foreground hover:border-amber-500/30"
              }`}
            >
              ⚔️ vs Competitors
            </button>
          )}
        </div>

        {/* Spec Sheet */}
        <AnimatePresence>
          {showSpec && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="bg-card/80 border border-primary/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-primary font-bold text-sm uppercase tracking-wider">Model: {PRODUCT_SPEC.model}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {specHighlights.map(item => (
                    <div key={item.label} className="bg-secondary/50 rounded-xl p-3 text-center">
                      <div className="font-display text-xl font-black text-primary">{item.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
                    </div>
                  ))}
                </div>
                {PRODUCT_SPEC.dimensions && (
                  <div className="mt-3 text-center text-xs text-muted-foreground">
                    Dimensions: {PRODUCT_SPEC.dimensions}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Competitor Comparison */}
        <AnimatePresence>
          {showCompetitors && competitorComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="bg-card/80 border border-amber-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-400 font-bold text-sm uppercase tracking-wider">Head-to-Head Comparison</span>
                  <span className="text-xs text-muted-foreground ml-auto">Apple-to-Apple — same capacity segment</span>
                </div>

                {/* Competitor model badges */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {competitorComparison.competitors.map((comp, i) => (
                    <div key={i} className="bg-secondary/50 rounded-xl p-3 text-center border border-border">
                      <div className="font-bold text-white text-xs">{comp.name}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{comp.badge}</div>
                      <div className="text-muted-foreground text-xs mt-0.5 opacity-60">{comp.model}</div>
                    </div>
                  ))}
                </div>

                {/* Comparison table */}
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-2.5 text-muted-foreground font-bold uppercase tracking-wider w-32">Feature</th>
                        <th className="text-center p-2.5 text-primary font-bold uppercase tracking-wider bg-primary/5">Hisense 5i</th>
                        {competitorComparison.competitors.map((comp, i) => (
                          <th key={i} className="text-center p-2.5 text-muted-foreground font-bold">{comp.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {competitorComparison.rows.map((row, i) => (
                        <tr key={i} className={`border-b border-border/50 ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                          <td className="p-2.5 text-white font-medium">{row.feature}</td>
                          <td className={`p-2.5 text-center font-bold ${row.hisenseWins ? "text-green-400" : "text-primary"} bg-primary/5`}>
                            {row.hisense}
                          </td>
                          {row.competitors.map((val, j) => (
                            <td key={j} className="p-2.5 text-center text-muted-foreground">{val}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-muted-foreground mt-3 text-center">
                  ✅ = Hisense wins this category · Specifications based on published product data
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          <AnimatePresence>
            {filteredFeatures.map((feat, i) => {
              const isViewed = viewed.has(feat.id);
              const isSelected = selectedFeature === feat.id;
              return (
                <motion.button
                  key={feat.id}
                  data-testid={`feature-card-${feat.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleSelect(feat.id)}
                  className={`relative card-hover bg-gradient-to-br ${feat.color} border rounded-xl p-3 text-left transition-all ${
                    isSelected
                      ? "border-primary ring-2 ring-primary/50"
                      : isViewed
                      ? "border-green-500/50"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {isViewed && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    </div>
                  )}
                  <div className="text-2xl mb-1.5">{feat.icon}</div>
                  <div className="font-bold text-white text-xs leading-tight">{feat.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{feat.shortDesc}</div>
                  <div className={`mt-1.5 text-xs font-bold ${CATEGORIES.find(c => c.id === feat.category)?.color}`}>
                    {feat.category}
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Detail Panel */}
        <AnimatePresence>
          {feature && (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`bg-gradient-to-br ${feature.color} bg-card border border-border rounded-2xl p-6 backdrop-blur-sm mb-5`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{feature.icon}</div>
                  <div>
                    <h2 className="font-display text-xl font-black text-white mb-0.5">{feature.name}</h2>
                    <span className={`text-xs font-bold ${CATEGORIES.find(c => c.id === feature.category)?.color}`}>
                      {feature.category}
                    </span>
                  </div>
                </div>
                <button onClick={() => setSelectedFeature(null)} className="text-muted-foreground hover:text-white transition-colors shrink-0 p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-primary" />
                    <span className="text-primary text-xs font-bold uppercase tracking-wider">How It Works</span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">{feature.fullDesc}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Customer Benefit</span>
                  </div>
                  <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-3">
                    <p className="text-sm text-white leading-relaxed">{feature.benefit}</p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Promoter Tip</span>
                  </div>
                  <div className="bg-green-400/10 border border-green-400/30 rounded-xl p-3">
                    <p className="text-sm text-white/90 leading-relaxed italic">{feature.promoterTip}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion / progress */}
        {allViewed ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 mb-4">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <h3 className="font-display text-xl font-black text-white mb-1">All {FEATURES.length} Features Explored!</h3>
              <p className="text-muted-foreground text-sm">+500 bonus points unlocked. Ready for the final challenge!</p>
            </div>
            <button
              data-testid="button-continue-to-matching"
              onClick={handleFinish}
              className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-4 px-8 rounded-xl text-lg flex items-center gap-2 mx-auto hover:opacity-90 active:scale-95 transition-all"
            >
              Continue to Matching Challenge <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        ) : (
          <div className="text-center text-muted-foreground text-sm py-2">
            {FEATURES.length - viewed.size} feature{FEATURES.length - viewed.size !== 1 ? "s" : ""} remaining — explore them all to unlock the next stage
          </div>
        )}
      </div>
    </div>
  );
}
