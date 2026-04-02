import { useState, useCallback } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import IntroPage from "@/pages/IntroPage";
import QuizPage from "@/pages/QuizPage";
import ExplorerPage from "@/pages/ExplorerPage";
import MatchingPage from "@/pages/MatchingPage";
import ResultsPage from "@/pages/ResultsPage";
import { AchievementToast } from "@/components/AchievementToast";

const queryClient = new QueryClient();

type Stage = "intro" | "quiz" | "explorer" | "matching" | "results";

interface AchievementNotif {
  id: string;
  name: string;
  icon: string;
}

function Game() {
  const [stage, setStage] = useState<Stage>("intro");
  const [playerName, setPlayerName] = useState("");
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [notification, setNotification] = useState<AchievementNotif | null>(null);

  const handleStart = useCallback((name: string) => {
    setPlayerName(name);
    setStage("quiz");
  }, []);

  const handleAchievement = useCallback((id: string, name: string, icon: string) => {
    setAchievements(prev => {
      if (prev.includes(id)) return prev;
      setNotification({ id, name, icon });
      return [...prev, id];
    });
  }, []);

  const handleQuizComplete = useCallback((score: number, total: number, points: number) => {
    setQuizScore(score);
    setQuizTotal(total);
    setTotalPoints(prev => prev + points);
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

  const handleRestart = useCallback(() => {
    setStage("intro");
    setPlayerName("");
    setQuizScore(0);
    setQuizTotal(0);
    setTotalPoints(0);
    setAchievements([]);
    setNotification(null);
  }, []);

  return (
    <div className="relative">
      {notification && (
        <AchievementToast
          name={notification.name}
          icon={notification.icon}
          onDone={() => setNotification(null)}
        />
      )}

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <IntroPage key="intro" onStart={handleStart} />
        )}
        {stage === "quiz" && (
          <QuizPage
            key="quiz"
            playerName={playerName}
            onComplete={handleQuizComplete}
            onAchievement={handleAchievement}
          />
        )}
        {stage === "explorer" && (
          <ExplorerPage
            key="explorer"
            playerName={playerName}
            onComplete={handleExplorerComplete}
          />
        )}
        {stage === "matching" && (
          <MatchingPage
            key="matching"
            playerName={playerName}
            onComplete={handleMatchingComplete}
            onAchievement={handleAchievement}
          />
        )}
        {stage === "results" && (
          <ResultsPage
            key="results"
            playerName={playerName}
            quizScore={quizScore}
            quizTotal={quizTotal}
            totalPoints={totalPoints}
            achievements={achievements}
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
      <Game />
    </QueryClientProvider>
  );
}

export default App;
