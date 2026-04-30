# Hisense Quiztastic

## Overview
Hisense Quiztastic is an interactive promoter training game designed for Hisense and Gorenje products in GCC countries. The game aims to educate promoters on 6 key products, covering features, selling tips, and objection handling, ultimately improving their product knowledge and sales effectiveness. It includes quizzes, feature explorers, matching challenges, and an AI chatbot for sales assistance. The platform supports various user roles including `developer_admin`, `trainer`, and `promoter`, and features an admin portal for content management, score tracking, and user management.

## User Preferences
I prefer detailed explanations.
I want iterative development.
Ask before making major changes.
Do not make changes to the folder `lib/db/migrations`.
All database schema changes (new columns, new tables, etc.) must be applied directly to the Supabase database immediately — do not rely on the migration script alone. Use a direct node script with `SUPABASE_DATABASE_URL` and `ALTER TABLE ... IF NOT EXISTS` / `CREATE TABLE IF NOT EXISTS` to push changes live right away.

## System Architecture

### UI/UX Decisions
- **Join Page:** Wayground-style dark theme for promoters to enter codes and personal details.
- **Product Library:** Features division filter pills, search functionality, expandable product cards with specs, feature categories, and an "Upcoming Technologies" section.
- **App Navigation:** Includes a "Training Home" dropdown with HA and TV quiz categories, a "Product Library" link, an "Enter Code" link, and a hero section with three CTAs and a product showcase strip.
- **Intro Page:** Two division cards (HA/TV) expanding to subcategory cards.
- **Admin Portal:** Tabbed interface for Score Tracker, Content Library (Wayground-inspired CMS), and Categories management.
- **AI Chatbot:** Floating teal bubble on IntroPage, Objection IQ tool card, and Quick IQ tool card for easy access.

### Technical Implementations
- **Monorepo:** pnpm workspace monorepo using TypeScript.
- **Authentication:** JWT-based system with 7-day tokens stored in localStorage. Supports `developer_admin`, `trainer`, and `promoter` roles with role-gated access to features and routes.
- **Product Data:** `ProductConfig` interface as the single source of truth for product shape, `ALL_PRODUCTS` array for product selection. Product-specific data (quiz questions, features, match pairs, achievements, selling tips) stored in dedicated files.
- **Content Management System (CMS):** Backend endpoints for CRUD operations on quiz questions, features, and match pairs. Frontend admin portal allows managing this content, with an option to seed from static data.
- **Score Tracking:** Scores saved to PostgreSQL via API (`POST /api/scores`) with localStorage fallback. Includes session tracking and Excel export functionality.
- **Join Code System:** Allows promoters to enter `HQ-XXXX-XXXX` codes for training. Admin interface to generate, manage, and track usage of these codes.
- **Division Structure:** Supports HA (Home Appliances) and TV divisions with categories, managed via `/api/categories` endpoint and database.
- **AI Chatbot:** Powered by OpenAI via Replit AI Integrations, utilizing a stateless SSE streaming endpoint (`gpt-5.1`) with a comprehensive system prompt for product knowledge and sales tips.
- **Handout System:** Upload and download PDFs categorised by technology. Utilizes Google Cloud Storage (GCS) for file storage and presigned URLs for secure uploads.
- **Training IQ:** DB-backed training module/lesson system. Tables: `training_modules`, `training_lessons`. API routes: `GET /api/training/modules`, `POST /api/training/modules`, `DELETE /api/training/modules/:id`, `POST /api/training/lessons`, `PUT /api/training/lessons/:id`, `DELETE /api/training/lessons/:id`. Admin ("developer_admin" or "trainer") can add/delete modules and lessons via the "+ Add Material" modal. Promoters see lessons as read-only. Static fallback modules always shown below DB-created ones.
- **Database:** Exclusively uses Supabase PostgreSQL (`SUPABASE_DATABASE_URL`). Drizzle ORM is used for schema definition and interaction. Schema changes are managed via generated SQL migration files applied at API server startup.

### Feature Specifications
- **Quiz:** 18-question bank per product, with 12 questions randomly selected per session.
- **Feature Explorer:** Filterable features by category, with customer benefits and promoter tips.
- **Matching Challenge:** 10 pairs per product, with 8 randomly used per session.
- **Gamification:** Points, streak bonuses, time bonuses, achievement badges, and a rank system (Trainee to Platinum) with product-dynamic names and selling tips.
- **Leaderboard:** Displays multi-product scores with breakdown summary and Excel export.
- **Certification:** Ranks include Trainee, Bronze (1000+), Silver (1600+), Gold (2200+), and Platinum (3000+).

## External Dependencies
- **Database:** Supabase PostgreSQL
- **Object Storage:** Google Cloud Storage (GCS)
- **AI:** OpenAI (via Replit AI Integrations)
- **API Framework:** Express 5
- **ORM:** Drizzle ORM
- **Validation:** Zod (`zod/v4`), `drizzle-zod`
- **API Codegen:** Orval
- **Build Tool:** esbuild
- **Frontend State Management:** React Query