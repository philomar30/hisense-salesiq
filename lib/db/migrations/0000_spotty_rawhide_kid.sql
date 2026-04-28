CREATE TABLE "app_settings" (
	"key" text PRIMARY KEY NOT NULL,
	"value" text DEFAULT '{}' NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "handouts" (
	"id" serial PRIMARY KEY NOT NULL,
	"category" text NOT NULL,
	"title" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"object_path" text NOT NULL,
	"file_name" text DEFAULT '' NOT NULL,
	"file_size" integer DEFAULT 0 NOT NULL,
	"uploaded_by" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "match_pairs" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"term" text NOT NULL,
	"definition" text NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_features" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"feature_key" text NOT NULL,
	"name" text NOT NULL,
	"category" text DEFAULT '' NOT NULL,
	"icon" text DEFAULT '⭐' NOT NULL,
	"short_desc" text DEFAULT '' NOT NULL,
	"full_desc" text DEFAULT '' NOT NULL,
	"benefit" text DEFAULT '' NOT NULL,
	"promoter_tip" text DEFAULT '' NOT NULL,
	"color" text DEFAULT 'text-primary' NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_media" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"type" text NOT NULL,
	"object_path" text NOT NULL,
	"file_name" text DEFAULT '' NOT NULL,
	"mime_type" text DEFAULT '' NOT NULL,
	"label" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_specs" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"key" text NOT NULL,
	"value" text NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "promoter_scores" (
	"id" serial PRIMARY KEY NOT NULL,
	"session_id" text NOT NULL,
	"player_name" text NOT NULL,
	"country" text DEFAULT '' NOT NULL,
	"store_location" text DEFAULT '' NOT NULL,
	"product_name" text DEFAULT '' NOT NULL,
	"date" text NOT NULL,
	"time" text NOT NULL,
	"quiz_score" integer DEFAULT 0 NOT NULL,
	"quiz_total" integer DEFAULT 0 NOT NULL,
	"quiz_accuracy" text DEFAULT '0%' NOT NULL,
	"total_points" integer DEFAULT 0 NOT NULL,
	"rank" text DEFAULT '📋 Trainee' NOT NULL,
	"achievements" text[] DEFAULT '{}' NOT NULL,
	"session_minutes" integer DEFAULT 0 NOT NULL,
	"completed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "promoter_scores_session_id_unique" UNIQUE("session_id")
);
--> statement-breakpoint
CREATE TABLE "quiz_questions" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"category" text DEFAULT '' NOT NULL,
	"question" text NOT NULL,
	"options" text[] NOT NULL,
	"correct_index" integer DEFAULT 0 NOT NULL,
	"explanation" text DEFAULT '' NOT NULL,
	"points" integer DEFAULT 100 NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session_codes" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"division" text DEFAULT 'all' NOT NULL,
	"created_by" text DEFAULT 'Admin' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"usage_count" integer DEFAULT 0 NOT NULL,
	"expires_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "session_codes_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "training_categories" (
	"id" text PRIMARY KEY NOT NULL,
	"division" text NOT NULL,
	"label" text NOT NULL,
	"icon" text DEFAULT '📦' NOT NULL,
	"gradient_start" text DEFAULT '#00AEF0' NOT NULL,
	"gradient_end" text DEFAULT '#0077B6' NOT NULL,
	"is_built_in" boolean DEFAULT false NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"name" text NOT NULL,
	"role" text DEFAULT 'promoter' NOT NULL,
	"country" text DEFAULT 'all' NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"status" text DEFAULT 'approved' NOT NULL,
	"store" text DEFAULT '' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"division" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"last_login_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
