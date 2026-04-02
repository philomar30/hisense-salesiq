import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Timer } from "lucide-react";
import type { ProductConfig } from "@/data/types";

interface MatchingPageProps {
  playerName: string;
  product: ProductConfig;
  onComplete: (score: number, points: number) => void;
  onAchievement: (id: string, name: string, icon: string) => void;
}

interface Card {
  id: string;
  text: string;
  type: "feature" | "benefit";
  pairId: number;
  matched: boolean;
  selected: boolean;
}

const PAIRS_TO_USE = 8;

export default function MatchingPage({ playerName, product, onComplete, onAchievement }: MatchingPageProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [selected, setSelected] = useState<Card[]>([]);
  const [matches, setMatches] = useState(0);
  const [errors, setErrors] = useState(0);
  const [shakeCards, setShakeCards] = useState<string[]>([]);
  const [startTime] = useState(Date.now());
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [flashCards, setFlashCards] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    const shuffled = [...product.matchPairs].sort(() => Math.random() - 0.5).slice(0, PAIRS_TO_USE);
    const featureCards: Card[] = shuffled.map(p => ({
      id: `f-${p.id}`,
      text: p.feature,
      type: "feature",
      pairId: p.id,
      matched: false,
      selected: false,
    }));
    const benefitCards: Card[] = shuffled.map(p => ({
      id: `b-${p.id}`,
      text: p.benefit,
      type: "benefit",
      pairId: p.id,
      matched: false,
      selected: false,
    }));
    setCards([...featureCards, ...benefitCards]);
  }, []);

  useEffect(() => {
    if (completed) return;
    const interval = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, completed]);

  const handleCardClick = (card: Card) => {
    if (card.matched || card.selected || isLocked) return;
    if (selected.length >= 2) return;

    const newSelected = [...selected, card];
    setCards(prev => prev.map(c => c.id === card.id ? { ...c, selected: true } : c));
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setIsLocked(true);
      const [first, second] = newSelected;
      if (first.pairId === second.pairId && first.type !== second.type) {
        setFlashCards([first.id, second.id]);
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === first.id || c.id === second.id
              ? { ...c, matched: true, selected: false }
              : c
          ));
          setSelected([]);
          setFlashCards([]);
          setIsLocked(false);
          const newMatches = matches + 1;
          setMatches(newMatches);

          if (newMatches >= PAIRS_TO_USE) {
            setCompleted(true);
            const timeTaken = Math.floor((Date.now() - startTime) / 1000);
            const basePoints = PAIRS_TO_USE * 100;
            const timeBonus = Math.max(0, 400 - timeTaken * 2);
            const errorPenalty = errors * 25;
            const finalPoints = Math.max(basePoints - errorPenalty + timeBonus, 100);
            if (errors === 0) {
              onAchievement("perfect", "Perfect Match!", "⭐");
            }
            onAchievement("master", `${product.seriesName} Master`, "👑");
            setTimeout(() => onComplete(PAIRS_TO_USE - errors, finalPoints), 2000);
          }
        }, 500);
      } else {
        setErrors(e => e + 1);
        setShakeCards([first.id, second.id]);
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === first.id || c.id === second.id
              ? { ...c, selected: false }
              : c
          ));
          setSelected([]);
          setShakeCards([]);
          setIsLocked(false);
        }, 800);
      }
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const featureCards = cards.filter(c => c.type === "feature");
  const benefitCards = cards.filter(c => c.type === "benefit");

  return (
    <div className="min-h-screen grid-bg p-4 pb-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-400/10 border border-purple-400/30 rounded-full px-3 py-1 mb-2">
                <span className="text-purple-400 text-xs font-bold uppercase tracking-wider">Final Challenge</span>
              </div>
              <h1 className="font-display text-2xl font-black text-white">Matching Challenge</h1>
              <p className="text-muted-foreground text-sm mt-1">Match each feature to its customer benefit, {playerName}</p>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2 justify-end">
                <Timer className="w-4 h-4 text-purple-400" />
                <span className="font-display font-bold text-purple-400">{formatTime(timeElapsed)}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                {matches}/{PAIRS_TO_USE} matched · {errors} error{errors !== 1 ? "s" : ""}
              </div>
            </div>
          </div>

          {/* Match progress dots */}
          <div className="mt-3 flex gap-1.5">
            {Array.from({ length: PAIRS_TO_USE }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-2 rounded-full transition-all duration-500 ${i < matches ? "bg-green-500" : "bg-secondary"}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Column headers */}
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div className="text-center">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 border border-primary/30 rounded-full px-3 py-1">
              {product.seriesName} Feature
            </span>
          </div>
          <div className="text-center">
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider bg-yellow-400/10 border border-yellow-400/30 rounded-full px-3 py-1">
              Customer Benefit
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {featureCards.map((card, i) => {
              const isShaking = shakeCards.includes(card.id);
              const isFlashing = flashCards.includes(card.id);
              return (
                <motion.button
                  key={card.id}
                  data-testid={`match-card-${card.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: isShaking ? [1, 1.04, 0.96, 1] : 1,
                  }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleCardClick(card)}
                  disabled={card.matched || isLocked}
                  className={`w-full rounded-xl p-3 text-left text-xs font-semibold transition-all leading-snug ${
                    card.matched
                      ? "bg-green-500/20 border-2 border-green-500/50 text-green-300 cursor-default"
                      : isFlashing
                      ? "bg-green-500/40 border-2 border-green-500 text-white"
                      : card.selected
                      ? "bg-primary/20 border-2 border-primary text-white glow-primary"
                      : isShaking
                      ? "bg-red-500/20 border-2 border-red-500 text-white"
                      : "bg-card/60 border border-border text-white hover:border-primary/50 hover:bg-primary/10"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {card.matched && <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />}
                    <span>{card.text}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="space-y-2">
            {benefitCards.map((card, i) => {
              const isShaking = shakeCards.includes(card.id);
              const isFlashing = flashCards.includes(card.id);
              return (
                <motion.button
                  key={card.id}
                  data-testid={`match-card-${card.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: isShaking ? [1, 1.04, 0.96, 1] : 1,
                  }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleCardClick(card)}
                  disabled={card.matched || isLocked}
                  className={`w-full rounded-xl p-3 text-left text-xs font-semibold transition-all leading-snug ${
                    card.matched
                      ? "bg-green-500/20 border-2 border-green-500/50 text-green-300 cursor-default"
                      : isFlashing
                      ? "bg-green-500/40 border-2 border-green-500 text-white"
                      : card.selected
                      ? "bg-yellow-400/20 border-2 border-yellow-400 text-white"
                      : isShaking
                      ? "bg-red-500/20 border-2 border-red-500 text-white"
                      : "bg-card/60 border border-border text-white hover:border-yellow-400/50 hover:bg-yellow-400/10"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {card.matched && <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />}
                    <span>{card.text}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {!completed && (
          <div className="mt-5 text-center text-muted-foreground text-sm">
            Select one feature from the left, then its matching benefit on the right
          </div>
        )}

        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 text-center bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-6"
            >
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="font-display text-2xl font-black text-white mb-1">All Matched!</h2>
              <p className={`font-bold text-lg ${errors === 0 ? "text-green-400" : "text-yellow-400"}`}>
                {errors === 0 ? "Perfect — no mistakes!" : `Completed with ${errors} error${errors === 1 ? "" : "s"}`}
              </p>
              <p className="text-muted-foreground text-sm mt-1">Calculating your final results...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
