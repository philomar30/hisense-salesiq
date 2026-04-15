import { pgTable, text, integer, boolean, timestamp, serial, uniqueIndex } from "drizzle-orm/pg-core";

export const promoterScoresTable = pgTable("promoter_scores", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull().unique(),
  playerName: text("player_name").notNull(),
  country: text("country").notNull().default(""),
  storeLocation: text("store_location").notNull().default(""),
  productName: text("product_name").notNull().default(""),
  date: text("date").notNull(),
  time: text("time").notNull(),
  quizScore: integer("quiz_score").notNull().default(0),
  quizTotal: integer("quiz_total").notNull().default(0),
  quizAccuracy: text("quiz_accuracy").notNull().default("0%"),
  totalPoints: integer("total_points").notNull().default(0),
  rank: text("rank").notNull().default("📋 Trainee"),
  achievements: text("achievements").array().notNull().default([]),
  sessionMinutes: integer("session_minutes").notNull().default(0),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type PromoterScore = typeof promoterScoresTable.$inferSelect;
export type InsertPromoterScore = typeof promoterScoresTable.$inferInsert;

// ─── Editable quiz content ────────────────────────────────────────────────────

export const quizQuestionsTable = pgTable("quiz_questions", {
  id: serial("id").primaryKey(),
  productId: text("product_id").notNull(),
  category: text("category").notNull().default(""),
  question: text("question").notNull(),
  options: text("options").array().notNull(),
  correctIndex: integer("correct_index").notNull().default(0),
  explanation: text("explanation").notNull().default(""),
  points: integer("points").notNull().default(100),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const productFeaturesTable = pgTable("product_features", {
  id: serial("id").primaryKey(),
  productId: text("product_id").notNull(),
  featureKey: text("feature_key").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull().default(""),
  icon: text("icon").notNull().default("⭐"),
  shortDesc: text("short_desc").notNull().default(""),
  fullDesc: text("full_desc").notNull().default(""),
  benefit: text("benefit").notNull().default(""),
  promoterTip: text("promoter_tip").notNull().default(""),
  color: text("color").notNull().default("text-primary"),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const matchPairsTable = pgTable("match_pairs", {
  id: serial("id").primaryKey(),
  productId: text("product_id").notNull(),
  term: text("term").notNull(),
  definition: text("definition").notNull(),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type QuizQuestion = typeof quizQuestionsTable.$inferSelect;
export type InsertQuizQuestion = typeof quizQuestionsTable.$inferInsert;
export type ProductFeature = typeof productFeaturesTable.$inferSelect;
export type InsertProductFeature = typeof productFeaturesTable.$inferInsert;
export type MatchPair = typeof matchPairsTable.$inferSelect;
export type InsertMatchPair = typeof matchPairsTable.$inferInsert;