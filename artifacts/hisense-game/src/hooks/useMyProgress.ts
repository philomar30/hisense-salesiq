import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export interface MyProgressData {
  quizzesTaken: number;
  totalPoints: number;
  bestAccuracy: string;
  lastProductStudied: string | null;
  loading: boolean;
}

export function useMyProgress(): MyProgressData {
  const { user } = useAuth();
  const [data, setData] = useState<MyProgressData>({
    quizzesTaken: 0,
    totalPoints: 0,
    bestAccuracy: "0%",
    lastProductStudied: null,
    loading: true,
  });

  useEffect(() => {
    if (!user) return;
    fetch("/api/scores")
      .then(r => r.ok ? r.json() : [])
      .then((rows: Record<string, unknown>[]) => {
        const mine = rows.filter(r =>
          String(r.playerName ?? "").toLowerCase() === (user.name ?? "").toLowerCase()
        );

        if (mine.length === 0) {
          setData(d => ({ ...d, loading: false }));
          return;
        }

        const totalPoints = mine.reduce((sum, r) => sum + Number(r.totalPoints ?? 0), 0);
        const sorted = [...mine].sort((a, b) => {
          const ta = new Date(String(a.createdAt ?? 0)).getTime();
          const tb = new Date(String(b.createdAt ?? 0)).getTime();
          return tb - ta;
        });
        const lastProduct = String(sorted[0]?.productName ?? "") || null;

        const bestRow = mine.reduce((best, r) => {
          const acc = parseInt(String(r.quizAccuracy ?? "0"));
          const bestAcc = parseInt(String((best as Record<string,unknown>).quizAccuracy ?? "0"));
          return acc > bestAcc ? r : best;
        }, mine[0] as Record<string,unknown>);

        setData({
          quizzesTaken: mine.length,
          totalPoints,
          bestAccuracy: String(bestRow?.quizAccuracy ?? "0%"),
          lastProductStudied: lastProduct,
          loading: false,
        });
      })
      .catch(() => setData(d => ({ ...d, loading: false })));
  }, [user?.name]);

  return data;
}
