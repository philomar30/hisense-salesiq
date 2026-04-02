import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, CheckCircle, Info, Star } from "lucide-react";
import { FEATURES } from "@/data/gameData";

interface ExplorerPageProps {
  playerName: string;
  onComplete: () => void;
}

export default function ExplorerPage({ playerName, onComplete }: ExplorerPageProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  const [showComplete, setShowComplete] = useState(false);

  const handleSelect = (id: string) => {
    setSelectedFeature(id);
    setViewed(prev => new Set([...prev, id]));
  };

  const handleClose = () => {
    setSelectedFeature(null);
  };

  const allViewed = viewed.size >= FEATURES.length;

  const feature = FEATURES.find(f => f.id === selectedFeature);

  const handleFinish = () => {
    setShowComplete(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <div className="min-h-screen grid-bg p-4 pb-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-3 py-1 mb-2">
                <Star className="w-3 h-3 text-yellow-400" />
                <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Feature Explorer</span>
              </div>
              <h1 className="font-display text-2xl font-black text-white">Explore PureView Features</h1>
              <p className="text-muted-foreground text-sm mt-1">Tap each feature card to learn everything about it, {playerName}</p>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl font-black text-yellow-400">{viewed.size}/{FEATURES.length}</div>
              <div className="text-xs text-muted-foreground">Explored</div>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${(viewed.size / FEATURES.length) * 100}%` }}
            />
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {FEATURES.map((feat, i) => {
            const isViewed = viewed.has(feat.id);
            const isSelected = selectedFeature === feat.id;
            return (
              <motion.button
                key={feat.id}
                data-testid={`feature-card-${feat.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleSelect(feat.id)}
                className={`relative card-hover bg-gradient-to-br ${feat.color} border rounded-xl p-4 text-left transition-all ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/50"
                    : isViewed
                    ? "border-green-500/50"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {isViewed && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                )}
                <div className="text-3xl mb-2">{feat.icon}</div>
                <div className="font-bold text-white text-sm leading-tight">{feat.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{feat.shortDesc}</div>
              </motion.button>
            );
          })}
        </div>

        {/* Detail Panel */}
        <AnimatePresence>
          {feature && (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`bg-gradient-to-br ${feature.color} bg-card border border-border rounded-2xl p-6 backdrop-blur-sm mb-6`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{feature.icon}</div>
                  <div>
                    <h2 className="font-display text-xl font-black text-white mb-1">{feature.name}</h2>
                    <p className="text-sm text-muted-foreground">{feature.shortDesc}</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="text-muted-foreground hover:text-white transition-colors shrink-0"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div>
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
              </div>

              <div className="mt-4 bg-primary/10 border border-primary/30 rounded-xl p-3">
                <p className="text-xs text-primary font-semibold">
                  💡 <strong>Promoter Tip:</strong> When customers ask about this feature, lead with the benefit to them, not just the technology name.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Complete button */}
        <AnimatePresence>
          {allViewed && !showComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 mb-4">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-display text-xl font-black text-white mb-2">All Features Explored!</h3>
                <p className="text-muted-foreground text-sm">You've unlocked +500 bonus points. Time for the final challenge!</p>
              </div>
              <button
                data-testid="button-continue-to-matching"
                onClick={handleFinish}
                className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-4 px-8 rounded-xl text-lg flex items-center gap-2 mx-auto hover:opacity-90 active:scale-95 transition-all"
              >
                Continue to Matching Challenge <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {!allViewed && (
          <div className="text-center text-muted-foreground text-sm py-4">
            Explore all {FEATURES.length} features to unlock the next stage
          </div>
        )}

        {showComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <div className="font-display text-2xl text-yellow-400 font-black">Loading Matching Challenge...</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
