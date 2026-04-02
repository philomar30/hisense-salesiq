import { useState, useCallback } from "react";

export interface GameState {
  playerName: string;
  currentStage: "intro" | "quiz" | "explorer" | "matching" | "results";
  quizScore: number;
  quizTotal: number;
  matchingScore: number;
  achievements: string[];
  streak: number;
  totalPoints: number;
  quizCompleted: boolean;
  explorerCompleted: boolean;
  matchingCompleted: boolean;
}

const initialState: GameState = {
  playerName: "",
  currentStage: "intro",
  quizScore: 0,
  quizTotal: 0,
  matchingScore: 0,
  achievements: [],
  streak: 0,
  totalPoints: 0,
  quizCompleted: false,
  explorerCompleted: false,
  matchingCompleted: false,
};

export function useGameStore() {
  const [state, setState] = useState<GameState>(initialState);

  const setPlayerName = useCallback((name: string) => {
    setState(prev => ({ ...prev, playerName: name }));
  }, []);

  const setStage = useCallback((stage: GameState["currentStage"]) => {
    setState(prev => ({ ...prev, currentStage: stage }));
  }, []);

  const addPoints = useCallback((points: number) => {
    setState(prev => ({ ...prev, totalPoints: prev.totalPoints + points }));
  }, []);

  const incrementStreak = useCallback(() => {
    setState(prev => ({ ...prev, streak: prev.streak + 1 }));
  }, []);

  const resetStreak = useCallback(() => {
    setState(prev => ({ ...prev, streak: 0 }));
  }, []);

  const addAchievement = useCallback((achievementId: string) => {
    setState(prev => {
      if (prev.achievements.includes(achievementId)) return prev;
      return { ...prev, achievements: [...prev.achievements, achievementId] };
    });
  }, []);

  const completeQuiz = useCallback((score: number, total: number, points: number) => {
    setState(prev => ({
      ...prev,
      quizScore: score,
      quizTotal: total,
      totalPoints: prev.totalPoints + points,
      quizCompleted: true,
    }));
  }, []);

  const completeExplorer = useCallback(() => {
    setState(prev => ({
      ...prev,
      explorerCompleted: true,
      totalPoints: prev.totalPoints + 500,
    }));
  }, []);

  const completeMatching = useCallback((score: number, points: number) => {
    setState(prev => ({
      ...prev,
      matchingScore: score,
      matchingCompleted: true,
      totalPoints: prev.totalPoints + points,
    }));
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    setPlayerName,
    setStage,
    addPoints,
    incrementStreak,
    resetStreak,
    addAchievement,
    completeQuiz,
    completeExplorer,
    completeMatching,
    resetGame,
  };
}
