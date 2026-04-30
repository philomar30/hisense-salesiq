CREATE TABLE "lesson_progress" (
        "id" serial PRIMARY KEY NOT NULL,
        "user_id" integer NOT NULL,
        "lesson_id" integer NOT NULL,
        "completed_at" timestamp DEFAULT now() NOT NULL,
        UNIQUE("user_id", "lesson_id")
);
