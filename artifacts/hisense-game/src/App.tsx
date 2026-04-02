import { useState, useCallback, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import IntroPage from "@/pages/IntroPage";
import ProductSelectPage from "@/pages/ProductSelectPage";
import QuizPage from "@/pages/QuizPage";
import QuizReviewPage from "@/pages/QuizReviewPage";
import ExplorerPage from "@/pages/ExplorerPage";
import MatchingPage from "@/pages/MatchingPage";
import ResultsPage from "@/pages/ResultsPage";
import AdminPage from "@/pages/AdminPage";
import { AchievementToast } from "@/components/AchievementToast";
import { saveScore, buildScoreEntry } from "@/utils/scoreTracker";
import type { ProductConfig, QuizAnswerRecord } from "@/data/types";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";

const queryClient = new QueryClient();

type Stage = "intro" | "productSelect" | "quiz" | "quizReview" | "explorer" | "matching" | "results" | "admin";

interface AchievementNotif {
  id: string;
  name: string;
  icon: string;
}

function LanguageToggle() {
  const { lang, setLang, isRTL } = useLanguage();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      className="fixed top-3 right-3 z-50 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm border border-white/20 hover:border-primary/60 rounded-full px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-black/80 active:scale-95"
      style={isRTL ? { left: "0.75rem", right: "auto" } : {}}
      title={lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
    >
      <span className="text-base">{lang === "en" ? "🇦🇪" : "🇬🇧"}</span>
      <span className="tracking-wider">{lang === "en" ? "عربي" : "EN"}</span>
    </button>
  );
}

function Game() {
  const { isRTL } = useLanguage();
  const [stage, setStage] = useState<Stage>("intro");
  const [playerName, setPlayerName] = useState("");
  const [promoterCountry, setPromoterCountry] = useState("");
  const [promoterStore, setPromoterStore] = useState("");
  const [initialCategory, setInitialCategory] = useState<ProductConfig["type"] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductConfig | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [notification, setNotification] = useState<AchievementNotif | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswerRecord[]>([]);
  const sessionStartRef = useRef<number>(Date.now());

  const handleStart = useCallback((name: string, country: string, storeLocation: string, category?: ProductConfig["type"] | null) => {
    setPlayerName(name);
    setPromoterCountry(country);
    setPromoterStore(storeLocation);
    setInitialCategory(category ?? null);
    sessionStartRef.current = Date.now();
    setStage("productSelect");
  }, []);

  const handleAdmin = useCallback(() => {
    setStage("admin");
  }, []);

  const handleProductSelect = useCallback((product: ProductConfig) => {
    setSelectedProduct(product);
    setQuizScore(0);
    setQuizTotal(0);
    setTotalPoints(0);
    setAchievements([]);
    setQuizAnswers([]);
    setStage("quiz");
  }, []);

  const handleAchievement = useCallback((id: string, name: string, icon: string) => {
    setAchievements(prev => {
      if (prev.includes(id)) return prev;
      setNotification({ id, name, icon });
      return [...prev, id];
    });
  }, []);

  const handleQuizComplete = useCallback((score: number, total: number, points: number, answers: QuizAnswerRecord[]) => {
    setQuizScore(score);
    setQuizTotal(total);
    setTotalPoints(prev => prev + points);
    setQuizAnswers(answers);
    setStage("quizReview");
  }, []);

  const handleQuizReviewComplete = useCallback(() => {
    setStage("explorer");
  }, []);

  const handleExplorerComplete = useCallback(() => {
    setTotalPoints(prev => prev + 500);
    setStage("matching");
  }, []);

  const handleMatchingComplete = useCallback((_score: number, points: number) => {
    setTotalPoints(prev => prev + points);
    setStage("results");
  }, []);

  const handleSaveScore = useCallback((finalPoints: number, finalAchievements: string[]) => {
    if (!selectedProduct) return;
    const entry = buildScoreEntry(
      playerName,
      promoterCountry,
      promoterStore,
      quizScore,
      quizTotal,
      finalPoints,
      finalAchievements,
      sessionStartRef.current,
      selectedProduct.name
    );
    saveScore(entry);
  }, [playerName, promoterCountry, promoterStore, quizScore, quizTotal, selectedProduct]);

  const handleRestart = useCallback(() => {
    setStage("productSelect");
    setQuizScore(0);
    setQuizTotal(0);
    setTotalPoints(0);
    setAchievements([]);
    setQuizAnswers([]);
    setNotification(null);
  }, []);

  const handleBackToIntro = useCallback(() => {
    setStage("intro");
  }, []);

  const blockedStages: Stage[] = ["quiz", "quizReview", "explorer", "matching", "results"];
  if (!selectedProduct && blockedStages.includes(stage)) {
    return null;
  }

  return (
    <div className="relative" dir={isRTL ? "rtl" : "ltr"}>
      <LanguageToggle />
      {notification && (
        <AchievementToast
          name={notification.name}
          icon={notification.icon}
          onDone={() => setNotification(null)}
        />
      )}

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <IntroPage key="intro" onStart={handleStart} onAdmin={handleAdmin} />
        )}
        {stage === "admin" && (
          <AdminPage key="admin" onLogout={() => setStage("intro")} />
        )}
        {stage === "productSelect" && (
          <ProductSelectPage
            key="productSelect"
            playerName={playerName}
            initialCategory={initialCategory}
            onSelect={handleProductSelect}
            onBack={handleBackToIntro}
          />
        )}
        {stage === "quiz" && selectedProduct && (
          <QuizPage
            key={`quiz-${selectedProduct.id}`}
            playerName={playerName}
            product={selectedProduct}
            onComplete={handleQuizComplete}
            onAchievement={handleAchievement}
          />
        )}
        {stage === "quizReview" && selectedProduct && (
          <QuizReviewPage
            key={`quizReview-${selectedProduct.id}`}
            playerName={playerName}
            product={selectedProduct}
            answers={quizAnswers}
            totalPoints={totalPoints}
            onContinue={handleQuizReviewComplete}
          />
        )}
        {stage === "explorer" && selectedProduct && (
          <ExplorerPage
            key={`explorer-${selectedProduct.id}`}
            playerName={playerName}
            product={selectedProduct}
            onComplete={handleExplorerComplete}
          />
        )}
        {stage === "matching" && selectedProduct && (
          <MatchingPage
            key={`matching-${selectedProduct.id}`}
            playerName={playerName}
            product={selectedProduct}
            onComplete={handleMatchingComplete}
            onAchievement={handleAchievement}
          />
        )}
        {stage === "results" && selectedProduct && (
          <ResultsPage
            key={`results-${selectedProduct.id}`}
            playerName={playerName}
            product={selectedProduct}
            quizScore={quizScore}
            quizTotal={quizTotal}
            totalPoints={totalPoints}
            achievements={achievements}
            onSaveScore={handleSaveScore}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Game />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
