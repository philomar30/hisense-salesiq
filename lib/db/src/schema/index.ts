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

// ─── Dynamic training categories ──────────────────────────────────────────────

export const trainingCategoriesTable = pgTable("training_categories", {
  id: text("id").primaryKey(),            // slug: e.g. "dishwasher", "tv"
  division: text("division").notNull(),   // "HA" or "TV"
  label: text("label").notNull(),         // "Dishwashers"
  icon: text("icon").notNull().default("📦"),
  gradientStart: text("gradient_start").notNull().default("#00AEF0"),
  gradientEnd: text("gradient_end").notNull().default("#0077B6"),
  isBuiltIn: boolean("is_built_in").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type TrainingCategory = typeof trainingCategoriesTable.$inferSelect;
export type InsertTrainingCategory = typeof trainingCategoriesTable.$inferInsert;

// ─── Users (auth) ─────────────────────────────────────────────────────────────

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("promoter"), // developer_admin | trainer | promoter
  country: text("country").notNull().default("all"), // UAE | Oman | Bahrain | Qatar | Kuwait | all (legacy single value)
  countries: text("countries").array().notNull().default([]), // multi-country access: ["UAE","Qatar"] or ["GCC"] = all
  active: boolean("active").notNull().default(true),
  status: text("status").notNull().default("approved"), // pending | approved | rejected
  store: text("store").notNull().default(""),
  description: text("description").notNull().default(""),
  division: text("division"),                               // "HA" | "AV" | "both" — null = not set yet
  permissions: text("permissions").array().notNull().default([]), // manually granted permissions
  createdBy: text("created_by").notNull().default("system"),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type User = typeof usersTable.$inferSelect;
export type InsertUser = typeof usersTable.$inferInsert;

// ─── Session codes (promoter join codes) ──────────────────────────────────────

export const sessionCodesTable = pgTable("session_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),          // e.g. "UAE Training Day 1"
  division: text("division").notNull().default("all"), // "HA", "TV", or "all"
  createdBy: text("created_by").notNull().default("Admin"),
  isActive: boolean("is_active").notNull().default(true),
  usageCount: integer("usage_count").notNull().default(0),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SessionCode = typeof sessionCodesTable.$inferSelect;
export type InsertSessionCode = typeof sessionCodesTable.$inferInsert;

// ─── Technology handouts (How It Works page) ──────────────────────────────────

export const handoutsTable = pgTable("handouts", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),          // e.g. "cooling", "display"
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  objectPath: text("object_path").notNull(),      // e.g. /objects/uploads/uuid
  fileName: text("file_name").notNull().default(""),
  fileSize: integer("file_size").notNull().default(0),
  uploadedBy: text("uploaded_by").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Handout = typeof handoutsTable.$inferSelect;
export type InsertHandout = typeof handoutsTable.$inferInsert;

// ─── Product specs (Spec IQ) ───────────────────────────────────────────────────

export const productSpecsTable = pgTable("product_specs", {
  id:        serial("id").primaryKey(),
  productId: text("product_id").notNull(),     // e.g. "pureview", "washer-5i"
  key:       text("key").notNull(),            // e.g. "Gross Capacity"
  value:     text("value").notNull(),          // e.g. "600L"
  position:  integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ProductSpec = typeof productSpecsTable.$inferSelect;
export type InsertProductSpec = typeof productSpecsTable.$inferInsert;

// ─── Product media (images + uploaded spec files) ─────────────────────────────

export const productMediaTable = pgTable("product_media", {
  id:         serial("id").primaryKey(),
  productId:  text("product_id").notNull(),
  type:       text("type").notNull(),          // "image" | "spec_file"
  objectPath: text("object_path").notNull(),   // e.g. /objects/uploads/uuid
  fileName:   text("file_name").notNull().default(""),
  mimeType:   text("mime_type").notNull().default(""),
  label:      text("label").notNull().default(""),  // display name
  createdAt:  timestamp("created_at").defaultNow().notNull(),
});

export type ProductMedia = typeof productMediaTable.$inferSelect;
export type InsertProductMedia = typeof productMediaTable.$inferInsert;

// ─── Training IQ — modules & lessons ─────────────────────────────────────────

export const trainingModulesTable = pgTable("training_modules", {
  id:        serial("id").primaryKey(),
  title:     text("title").notNull(),
  tag:       text("tag").notNull().default("HA"),        // "HA" | "AV"
  tagColor:  text("tag_color").notNull().default("#00D4B8"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type TrainingModule = typeof trainingModulesTable.$inferSelect;
export type InsertTrainingModule = typeof trainingModulesTable.$inferInsert;

export const trainingLessonsTable = pgTable("training_lessons", {
  id:         serial("id").primaryKey(),
  moduleId:   integer("module_id").notNull(),
  title:      text("title").notNull(),
  type:       text("type").notNull().default("video"),   // "video" | "pdf" | "guide"
  duration:   text("duration").notNull().default(""),
  contentUrl: text("content_url").notNull().default(""),
  sortOrder:  integer("sort_order").notNull().default(0),
  createdAt:  timestamp("created_at").defaultNow().notNull(),
});

export type TrainingLesson = typeof trainingLessonsTable.$inferSelect;
export type InsertTrainingLesson = typeof trainingLessonsTable.$inferInsert;

// ─── Training IQ — per-user lesson progress ────────────────────────────────────

export const lessonProgressTable = pgTable("lesson_progress", {
  id:          serial("id").primaryKey(),
  userId:      integer("user_id").notNull(),
  lessonId:    integer("lesson_id").notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export type LessonProgress = typeof lessonProgressTable.$inferSelect;
export type InsertLessonProgress = typeof lessonProgressTable.$inferInsert;

// ─── Generic key-value app settings ───────────────────────────────────────────

export const appSettingsTable = pgTable("app_settings", {
  key:       text("key").primaryKey(),
  value:     text("value").notNull().default("{}"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type AppSetting = typeof appSettingsTable.$inferSelect;
