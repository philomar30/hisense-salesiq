export interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface Feature {
  id: string;
  name: string;
  category: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  benefit: string;
  promoterTip: string;
  color: string;
}

export interface MatchPair {
  id: number;
  feature: string;
  benefit: string;
}

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface ProductSpec {
  model: string;
  [key: string]: string;
}

export interface CategoryMeta {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export interface SellingTip {
  icon: string;
  feature: string;
  tip: string;
}

export interface ProductConfig {
  id: string;
  name: string;
  seriesName: string;
  model: string;
  tagline: string;
  type: "fridge" | "washer" | "washer-dryer";
  icon: string;
  color: string;            // tailwind gradient class
  heroImage?: string;       // public-dir URL
  spec: Record<string, string>;
  specHighlights: { label: string; value: string }[];
  categories: { icon: string; label: string; desc: string }[];
  categoryMeta: CategoryMeta[];
  quizQuestions: Question[];
  features: Feature[];
  matchPairs: MatchPair[];
  achievements: Achievement[];
  sellingTips: SellingTip[];
}
