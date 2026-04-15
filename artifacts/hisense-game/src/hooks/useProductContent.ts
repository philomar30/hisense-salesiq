import { useState, useEffect, useCallback } from "react";
import type { ProductConfig, Question, Feature, MatchPair } from "@/data/types";

interface DBQuestion {
  id: number;
  productId: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
  position: number;
}

interface DBFeature {
  id: number;
  productId: string;
  featureKey: string;
  name: string;
  category: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  benefit: string;
  promoterTip: string;
  color: string;
  position: number;
}

interface DBMatch {
  id: number;
  productId: string;
  term: string;
  definition: string;
  position: number;
}

export interface ProductContent {
  questions: Question[];
  features: Feature[];
  matchPairs: MatchPair[];
  loading: boolean;
  usingDB: boolean;
  reload: () => void;
}

function mapDBQuestion(q: DBQuestion): Question {
  return {
    id: q.id,
    category: q.category,
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    points: q.points,
  };
}

function mapDBFeature(f: DBFeature): Feature {
  return {
    id: f.featureKey || String(f.id),
    name: f.name,
    category: f.category,
    icon: f.icon,
    shortDesc: f.shortDesc,
    fullDesc: f.fullDesc,
    benefit: f.benefit,
    promoterTip: f.promoterTip,
    color: f.color,
  };
}

function mapDBMatch(m: DBMatch): MatchPair {
  return {
    id: m.id,
    feature: m.term,
    benefit: m.definition,
  };
}

export function useProductContent(product: ProductConfig): ProductContent {
  const [questions, setQuestions] = useState<Question[]>(product.quizQuestions);
  const [features, setFeatures] = useState<Feature[]>(product.features);
  const [matchPairs, setMatchPairs] = useState<MatchPair[]>(product.matchPairs);
  const [loading, setLoading] = useState(true);
  const [usingDB, setUsingDB] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/content/${product.id}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json() as { questions: DBQuestion[]; features: DBFeature[]; matches: DBMatch[] };

      if (data.questions.length > 0) {
        setQuestions(data.questions.map(mapDBQuestion));
        setUsingDB(true);
      } else {
        setQuestions(product.quizQuestions);
        setUsingDB(false);
      }
      if (data.features.length > 0) setFeatures(data.features.map(mapDBFeature));
      else setFeatures(product.features);
      if (data.matches.length > 0) setMatchPairs(data.matches.map(mapDBMatch));
      else setMatchPairs(product.matchPairs);
    } catch {
      // API unavailable — use static data
      setQuestions(product.quizQuestions);
      setFeatures(product.features);
      setMatchPairs(product.matchPairs);
      setUsingDB(false);
    } finally {
      setLoading(false);
    }
  }, [product]);

  useEffect(() => { load(); }, [load]);

  return { questions, features, matchPairs, loading, usingDB, reload: load };
}
