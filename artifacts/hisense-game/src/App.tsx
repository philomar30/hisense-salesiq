import { useState, useCallback, useRef, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import IntroPage from "@/pages/IntroPage";
import ProductSelectPage from "@/pages/ProductSelectPage";
import ProductLibraryPage from "@/pages/ProductLibraryPage";
import CompareToolPage from "@/pages/CompareToolPage";
import TrainingIQPage from "@/pages/TrainingIQPage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import JoinPage from "@/pages/JoinPage";
import QuizPage from "@/pages/QuizPage";
import QuizReviewPage from "@/pages/QuizReviewPage";
import ExplorerPage from "@/pages/ExplorerPage";
import MatchingPage from "@/pages/MatchingPage";
import ResultsPage from "@/pages/ResultsPage";
import AdminPage from "@/pages/AdminPage";
import LoginPage from "@/pages/LoginPage";
import AuthGatePage from "@/pages/AuthGatePage";
import DivisionPickerModal from "@/pages/DivisionPickerModal";
import { AchievementToast } from "@/components/AchievementToast";
import { saveScore, buildScoreEntry } from "@/utils/scoreTracker";
import type { ProductConfig, QuizAnswerRecord } from "@/data/types";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";

const queryClient = new QueryClient();

// Detect if the current URL ends with /admin or has #admin
function isAdminUrl() {
  return (
    window.location.hash === "#admin" ||
    window.location.pathname.endsWith("/admin")
  );
}

type Stage =
  | "intro" | "productLibrary" | "compare" | "trainingIQ" | "howItWorks" | "joinCode" | "productSelect"
  | "quiz" | "quizReview" | "explorer" | "matching" | "results"
  | "admin" | "admin-login";

interface AchievementNotif { id: string; name: string; icon: string; }

function Game() {
  const { isRTL } = useLanguage();
  const { user, loading: authLoading, logout } = useAuth();

  // Determine initial stage from URL
  const [stage, setStage] = useState<Stage>(() =>
    isAdminUrl() ? (localStorage.getItem("hq_auth_token") ? "admin" : "admin-login") : "intro"
  );

  // ── In-app navigation history (prevents browser back from exiting the app) ──
  const navStackRef = useRef<Stage[]>([]);
  const stageRef    = useRef<Stage>(stage);
  stageRef.current  = stage;

  // Forward navigation — records current stage in stack and pushes a browser history entry
  const navigate = useCallback((newStage: Stage) => {
    navStackRef.current = [...navStackRef.current, stageRef.current];
    window.history.pushState({ salesiq: true }, "");
    setStage(newStage);
  }, []);

  // Go back one step within the app
  const goBack = useCallback(() => {
    const stack = navStackRef.current;
    const prev  = stack.length > 0 ? stack[stack.length - 1] : "intro";
    navStackRef.current = stack.length > 0 ? stack.slice(0, -1) : [];
    setStage(prev);
    // Re-push an entry so the next back press is also intercepted
    window.history.pushState({ salesiq: true }, "");
  }, []);

  // Intercept the browser back button — never let it exit the app
  useEffect(() => {
    // Seed an extra history entry on mount so the very first back press is caught
    window.history.pushState({ salesiq: true }, "");
    const onPop = () => goBack();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [goBack]);

  // Global search — set when user searches from any top bar and navigates to Spec IQ
  const [globalSearch, setGlobalSearch] = useState("");

  // Keep-alive: ping the API server every 4 minutes
  useEffect(() => {
    const ping = () => fetch("/api/healthz", { method: "GET" }).catch(() => {});
    ping();
    const id = setInterval(ping, 4 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // Sync URL hash with admin stage
  useEffect(() => {
    if (stage === "admin" || stage === "admin-login") {
      window.location.hash = "admin";
    } else {
      // Clear the hash without adding to browser history
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [stage]);

  // Listen for hashchange (e.g. user manually types /#admin)
  useEffect(() => {
    const onHash = () => {
      if (isAdminUrl()) {
        if (user) setStage("admin");
        else setStage("admin-login");
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [user]);

  // When auth resolves from a stored token while on admin-login, go straight to admin
  useEffect(() => {
    if (!authLoading && user && stage === "admin-login") {
      setStage("admin");
    }
  }, [authLoading, user, stage]);

  // If auth finishes loading and there's no user, reset to intro
  // (AuthGatePage will be shown by the render logic below)
  useEffect(() => {
    if (!authLoading && !user && stage !== "admin-login" && stage !== "intro") {
      setStage("intro");
    }
  }, [authLoading, user, stage]);

  const [playerName, setPlayerName]           = useState("");
  const [promoterCountry, setPromoterCountry] = useState("");
  const [promoterStore, setPromoterStore]     = useState("");
  const [initialCategory, setInitialCategory] = useState<ProductConfig["type"] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductConfig | null>(null);
  const [quizScore, setQuizScore]             = useState(0);
  const [quizTotal, setQuizTotal]             = useState(0);
  const [totalPoints, setTotalPoints]         = useState(0);
  const [achievements, setAchievements]       = useState<string[]>([]);
  const [notification, setNotification]       = useState<AchievementNotif | null>(null);
  const [quizAnswers, setQuizAnswers]         = useState<QuizAnswerRecord[]>([]);
  const sessionStartRef = useRef<number>(Date.now());

  const playerNameRef   = useRef(playerName);
  const countryRef      = useRef(promoterCountry);
  const storeRef        = useRef(promoterStore);
  const productRef      = useRef(selectedProduct);
  const quizScoreRef    = useRef(quizScore);
  const quizTotalRef    = useRef(quizTotal);
  const totalPointsRef  = useRef(totalPoints);
  const achievementsRef = useRef(achievements);

  const handleStart = useCallback((name: string, country: string, storeLocation: string, category?: ProductConfig["type"] | null) => {
    playerNameRef.current = name; countryRef.current = country; storeRef.current = storeLocation;
    setPlayerName(name); setPromoterCountry(country); setPromoterStore(storeLocation);
    setInitialCategory(category ?? null);
    sessionStartRef.current = Date.now();
    navigate("productSelect");
  }, [navigate]);

  const handleJoin = useCallback((name: string, country: string, store: string, _code: string, _division: string) => {
    playerNameRef.current = name; countryRef.current = country; storeRef.current = store;
    setPlayerName(name); setPromoterCountry(country); setPromoterStore(store);
    setInitialCategory(null);
    sessionStartRef.current = Date.now();
    navigate("productSelect");
  }, [navigate]);

  // Admin is only accessible via /#admin URL
  const handleAdmin = useCallback(() => {
    navStackRef.current = [...navStackRef.current, stageRef.current];
    window.location.hash = "admin";
    if (user) setStage("admin");
    else setStage("admin-login");
  }, [user]);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setInitialCategory(categoryId as ProductConfig["type"]);
  }, []);

  const handleProductSelect = useCallback((product: ProductConfig) => {
    productRef.current = product;
    quizScoreRef.current = 0; quizTotalRef.current = 0; totalPointsRef.current = 0; achievementsRef.current = [];
    setSelectedProduct(product); setQuizScore(0); setQuizTotal(0); setTotalPoints(0);
    setAchievements([]); setQuizAnswers([]);
    navigate("quiz");
  }, [navigate]);

  const handleAchievement = useCallback((id: string, name: string, icon: string) => {
    setAchievements(prev => {
      if (prev.includes(id)) return prev;
      achievementsRef.current = [...prev, id];
      setNotification({ id, name, icon });
      return achievementsRef.current;
    });
  }, []);

  const handleQuizComplete = useCallback((score: number, total: number, points: number, answers: QuizAnswerRecord[]) => {
    quizScoreRef.current = score; quizTotalRef.current = total; totalPointsRef.current = points;
    setQuizScore(score); setQuizTotal(total); setTotalPoints(points); setQuizAnswers(answers);
    navigate("quizReview");
  }, [navigate]);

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
    navigate("explorer");
  }, [navigate]);

  const handleExplorerComplete = useCallback(() => {
    setTotalPoints(prev => { totalPointsRef.current = prev + 500; return prev + 500; });
    navigate("matching");
  }, [navigate]);

  const handleMatchingComplete = useCallback((_score: number, points: number) => {
    setTotalPoints(prev => { totalPointsRef.current = prev + points; return prev + points; });
    navigate("results");
  }, [navigate]);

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
    navStackRef.current = ["intro"];
    window.history.pushState({ salesiq: true }, "");
    setStage("productSelect");
    setQuizScore(0); setQuizTotal(0); setTotalPoints(0); setAchievements([]); setQuizAnswers([]); setNotification(null);
    quizScoreRef.current = 0; quizTotalRef.current = 0; totalPointsRef.current = 0; achievementsRef.current = [];
  }, []);

  const handleBackToIntro = useCallback(() => {
    navStackRef.current = [];
    setStage("intro");
  }, []);

  const handleAdminLogout = useCallback(() => {
    navStackRef.current = [];
    logout();
    setStage("intro");
  }, [logout]);

  const blockedStages: Stage[] = ["quiz", "quizReview", "explorer", "matching", "results"];
  if (!selectedProduct && blockedStages.includes(stage)) return null;

  // Show loading spinner while auth is being restored
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#091729" }}>
        <div className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin"
          style={{ borderColor: "rgba(0,212,184,0.25)", borderTopColor: "#00D4B8" }} />
      </div>
    );
  }

  // Gate: show login/signup page for all unauthenticated users (except admin-login flow)
  if (!user && stage !== "admin-login") {
    return <AuthGatePage onLoginSuccess={() => setStage("intro")} />;
  }

  // Gate: promoters must pick their division before entering the app
  if (user?.role === "promoter" && !user.division) {
    return <DivisionPickerModal />;
  }

  return (
    <div className="relative" dir={isRTL ? "rtl" : "ltr"}>
      {notification && (
        <AchievementToast name={notification.name} icon={notification.icon} onDone={() => setNotification(null)} />
      )}

      <AnimatePresence mode="wait">
        {/* Admin login — only shown when navigating to /#admin without a session */}
        {stage === "admin-login" && (
          <LoginPage
            key="admin-login"
            onLoginSuccess={() => setStage("admin")}
            onGuestClick={() => setStage("intro")}
          />
        )}

        {stage === "intro" && (
          <IntroPage
            key="intro"
            onStart={handleStart}
            onAdmin={handleAdmin}
            onProductLibrary={(search) => { setGlobalSearch(search ?? ""); navigate("productLibrary"); }}
            onCompare={() => navigate("compare")}
            onJoinCode={() => navigate("joinCode")}
            onCategorySelect={handleCategorySelect}
            onTrainingIQ={() => navigate("trainingIQ")}
            onHowItWorks={() => navigate("howItWorks")}
            onSearch={q => { setGlobalSearch(q); navigate("productLibrary"); }}
          />
        )}

        {stage === "productLibrary" && (
          <ProductLibraryPage
            key="productLibrary"
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
            onCompare={() => navigate("compare")}
            initialSearch={globalSearch}
            onSearch={q => setGlobalSearch(q)}
          />
        )}

        {stage === "compare" && (
          <CompareToolPage
            key="compare"
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
            onSpecIQ={() => { setGlobalSearch(""); navigate("productLibrary"); }}
            onSearch={q => { setGlobalSearch(q); navigate("productLibrary"); }}
          />
        )}

        {stage === "trainingIQ" && (
          <TrainingIQPage
            key="trainingIQ"
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
            onCompare={() => navigate("compare")}
            onSpecIQ={() => { setGlobalSearch(""); navigate("productLibrary"); }}
            onSearch={q => { setGlobalSearch(q); navigate("productLibrary"); }}
          />
        )}

        {stage === "howItWorks" && (
          <HowItWorksPage
            key="howItWorks"
            onBack={handleBackToIntro}
            onAdmin={handleAdmin}
            onCompare={() => navigate("compare")}
            onSpecIQ={() => { setGlobalSearch(""); navigate("productLibrary"); }}
            onTrainingIQ={() => navigate("trainingIQ")}
            onSearch={q => { setGlobalSearch(q); navigate("productLibrary"); }}
          />
        )}

        {stage === "joinCode" && (
          <JoinPage key="joinCode" onJoin={handleJoin} onBack={handleBackToIntro} />
        )}

        {stage === "admin" && (
          <AdminPage key="admin" onLogout={handleAdminLogout} onHome={handleBackToIntro} />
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
