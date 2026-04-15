import { pgTable, text, integer, boolean, timestamp, serial } from "drizzle-orm/pg-core";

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