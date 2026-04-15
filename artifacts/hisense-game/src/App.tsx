import { useState, useCallback, useRef, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import IntroPage from "@/pages/IntroPage";
import ProductSelectPage from "@/pages/ProductSelectPage";
import ProductLibraryPage from "@/pages/ProductLibraryPage";
import JoinPage from "@/pages/JoinPage";
import QuizPage from "@/pages/QuizPage";
import QuizReviewPage from "@/pages/QuizReviewPage";
import ExplorerPage from "@/pages/ExplorerPage";
import MatchingPage from "@/pages/MatchingPage";
import ResultsPage from "@/pages/ResultsPage";
import AdminPage from "@/pages/AdminPage";
import LoginPage from "@/pages/LoginPage";
import { AchievementToast } from "@/components/AchievementToast";
import { saveScore, buildScoreEntry } from "@/utils/scoreTracker";
import type { ProductConfig, QuizAnswerRecord } from "@/data/types";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";

const queryClient = new QueryClient();

type Stage = "login" | "intro" | "productLibrary" | "joinCode" | "productSelect" | "quiz" | "quizReview" | "explorer" | "matching" | "results" | "admin";

interface AchievementNotif {
  id: string;
  name: string;
  icon: string;
}

function Game() {
  const { isRTL } = useLanguage();
  const { user, loading: authLoading, logout } = useAuth();
  const [stage, setStage] = useState<Stage>("login");

  // Keep-alive: ping the API server every 4 minutes
  useEffect(() => {
    const ping = () => fetch("/api/healthz", { method: "GET" }).catch(() => {});
    ping();
    const id = setInterval(ping, 4 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // Auth-based stage routing
  useEffect(() => {
    if (authLoading) return;
    if (!user) { setStage("login"); return; }
    if (user.role === "developer_admin" || user.role === "trainer") {
      setStage(s => s === "login" ? "intro" : s);
    } else if (user.role === "promoter") {
      setStage(s => s === "login" ? "productSelect" : s);
    }
  }, [user, authLoading]);

  const [playerName, setPlayerName]         = useState("");
  const [promoterCountry, setPromoterCountry] = useState("");
  const [promoterStore, setPromoterStore]   = useState("");
  const [initialCategory, setInitialCategory] = useState<ProductConfig["type"] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductConfig | null>(null);
  const [quizScore, setQuizScore]           = useState(0);
  const [quizTotal, setQuizTotal]           = useState(0);
  const [totalPoints, setTotalPoints]       = useState(0);
  const [achievements, setAchievements]     = useState<string[]>([]);
  const [notification, setNotification]     = useState<AchievementNotif | null>(null);
  const [quizAnswers, setQuizAnswers]       = useState<QuizAnswerRecord[]>([]);
  const sessionStartRef = useRef<number>(Date.now());

  // Stable refs
  const playerNameRef    = useRef(playerName);
  const countryRef       = useRef(promoterCountry);
  const storeRef         = useRef(promoterStore);
  const productRef       = useRef(selectedProduct);
  const quizScoreRef     = useRef(quizScore);
  const quizTotalRef     = useRef(quizTotal);
  const totalPointsRef   = useRef(totalPoints);
  const achievementsRef  = useRef(achievements);

  const handleStart = useCallback((name: string, country: string, storeLocation: string, category?: ProductConfig["type"] | null) => {
    playerNameRef.current = name;
    countryRef.current    = country;
    storeRef.current      = storeLocation;
    setPlayerName(name);
    setPromoterCountry(country);
    setPromoterStore(storeLocation);
    setInitialCategory(category ?? null);
    sessionStartRef.current = Date.now();
    setStage("productSelect");
  }, []);

  const handleJoin = useCallback((name: string, country: string, store: string, _code: string, _division: string) => {
    // Join code session — treat as starting training with all products
    playerNameRef.current = name;
    countryRef.current    = country;
    storeRef.current      = store;
    setPlayerName(name);
    setPromoterCountry(country);
    setPromoterStore(store);
    setInitialCategory(null);
    sessionStartRef.current = Date.now();
    setStage("productSelect");
  }, []);

  const handleAdmin = useCallback(() => {
    if (user?.role === "developer_admin" || user?.role === "trainer") setStage("admin");
  }, [user]);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setInitialCategory(categoryId as ProductConfig["type"]);
  }, []);

  const handleProductSelect = useCallback((product: ProductConfig) => {
    productRef.current     = product;
    quizScoreRef.current   = 0;
    quizTotalRef.current   = 0;
    totalPointsRef.current = 0;
    achievementsRef.current = [];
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
      achievementsRef.current = [...prev, id];
      setNotification({ id, name, icon });
      return achievementsRef.current;
    });
  }, []);

  const handleQuizComplete = useCallback((score: number, total: number, points: number, answers: QuizAnswerRecord[]) => {
    quizScoreRef.current   = score;
    quizTotalRef.current   = total;
    totalPointsRef.current = points;
    setQuizScore(score);
    setQuizTotal(total);
    setTotalPoints(points);
    setQuizAnswers(answers);
    setStage("quizReview");
  }, []);

  const handleQuizReviewComplete = useCallback(() => {
    const product = productRef.current;
    if (product) {
      const sessionId = String(sessionStartRef.current);
      const entry = buildScoreEntry(
        playerNameRef.current, countryRef.current, storeRef.current,
        quizScoreRef.current, quizTotalRef.current, totalPointsRef.current,
        achievementsRef.current, sessionStartRef.current, product.name, sessionId, false,
      );
      saveScore(entry);
    }
    setStage("explorer");
  }, []);

  const handleExplorerComplete = useCallback(() => {
    setTotalPoints(prev => { totalPointsRef.current = prev + 500; return prev + 500; });
    setStage("matching");
  }, []);

  const handleMatchingComplete = useCallback((_score: number, points: number) => {
    setTotalPoints(prev => { totalPointsRef.current = prev + points; return prev + points; });
    setStage("results");
  }, []);

  const handleSaveScore = useCallback((finalPoints: number, finalAchievements: string[]) => {
    const product = productRef.current;
    if (!product) return;
    const sessionId = String(sessionStartRef.current);
    const entry = buildScoreEntry(
      playerNameRef.current, countryRef.current, storeRef.current,
      quizScoreRef.current, quizTotalRef.current, finalPoints,
      finalAchievements, sessionStartRef.current, product.name, sessionId, true,
    );
    saveScore(entry);
  }, []);

  const handleRestart = useCallback(() => {
    setStage("productSelect");
    setQuizScore(0); setQuizTotal(0); setTotalPoints(0); setAchievements([]); setQuizAnswers([]); setNotification(null);
    quizScoreRef.current = 0; quizTotalRef.current = 0; totalPointsRef.current = 0; achievementsRef.current = [];
  }, []);

  const handleBackToIntro = useCallback(() => { setStage("intro"); }, []);
  const handleLogout = useCallback(() => { logout(); setStage("login"); }, [logout]);

  const blockedStages: Stage[] = ["quiz", "quizReview", "explorer", "matching", "results"];
  if (!selectedProduct && blockedStages.includes(stage)) return null;

  if (authLoading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#0F172A" }}>
      <div className="text-sm font-semibold animate-pulse" style={{ color: "#00AEF0" }}>Loading…</div>
    </div>
  );

  return (
    <div className="relative" dir={isRTL ? "rtl" : "ltr"}>
      {notification && (
        <AchievementToast name={notification.name} icon={notification.icon} onDone={() => setNotification(null)} />
      )}

      <AnimatePresence mode="wait">
        {stage === "login" && (
          <LoginPage
            key="login"
            onLoginSuccess={() => {}}
            onGuestClick={() => setStage("joinCode")}
          />
        )}
        {stage === "intro" && (
          <IntroPage
            key="intro"
            onStart={handleStart}
            onAdmin={handleAdmin}
            onProductLibrary={() => setStage("productLibrary")}
            onJoinCode={() => setStage("joinCode")}
            onCategorySelect={handleCategorySelect}
          />
        )}
        {stage === "productLibrary" && (
          <ProductLibraryPage
            key="productLibrary"
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
          />
        )}
        {stage === "joinCode" && (
          <JoinPage
            key="joinCode"
            onJoin={handleJoin}
            onBack={handleBackToIntro}
          />
        )}
        {stage === "admin" && (
          <AdminPage key="admin" onLogout={handleLogout} />
        )}
        {stage === "productSelect" && (
          <ProductSelectPage
            key="productSelect"
            playerName={playerName}
            initialCategory={initialCategory}
            onSelect={handleProductSelect}
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
          />
        )}
        {stage === "quiz" && selectedProduct && (
          <QuizPage key={`quiz-${selectedProduct.id}`} playerName={playerName} product={selectedProduct} onComplete={handleQuizComplete} onAchievement={handleAchievement} />
        )}
        {stage === "quizReview" && selectedProduct && (
          <QuizReviewPage key={`quizReview-${selectedProduct.id}`} playerName={playerName} product={selectedProduct} answers={quizAnswers} totalPoints={totalPoints} onContinue={handleQuizReviewComplete} />
        )}
        {stage === "explorer" && selectedProduct && (
          <ExplorerPage key={`explorer-${selectedProduct.id}`} playerName={playerName} product={selectedProduct} onComplete={handleExplorerComplete} />
        )}
        {stage === "matching" && selectedProduct && (
          <MatchingPage key={`matching-${selectedProduct.id}`} playerName={playerName} product={selectedProduct} onComplete={handleMatchingComplete} onAchievement={handleAchievement} />
        )}
        {stage === "results" && selectedProduct && (
          <ResultsPage key={`results-${selectedProduct.id}`} playerName={playerName} product={selectedProduct} quizScore={quizScore} quizTotal={quizTotal} totalPoints={totalPoints} achievements={achievements} onSaveScore={handleSaveScore} onRestart={handleRestart} />
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <Game />
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
