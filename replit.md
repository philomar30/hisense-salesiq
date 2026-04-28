# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Hisense Quiztastic

Branded name: **Hisense Quiztastic** — an interactive promoter training game covering 6 products (5 Hisense + Gorenje 2026 range). GCC countries only (UAE, Oman, Bahrain, Qatar, Kuwait). English only.

**Products (6 total):**
- Refrigerators: PureView Series (BCD-600W) and PureFlat Smart Series (BCD-628W)
- Washing Machines: Series 1i and Series 5i (WF5I1245BWR)
- Washer-Dryers: X-zone Master Series
- Full Range (Gorenje): Gorenje G-Series 2026

**Auth System (JWT-based, 7-day tokens, stored in localStorage):**
- Roles: `developer_admin` (full access, all countries), `trainer` (per-country, manages promoters + views scores), `promoter` (goes straight to quiz on login)
- Seed credentials: `dev@hisense-gcc.com` / `DevAdmin2026!` (developer_admin, country=all)
- Routes: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- User CRUD: `GET|POST /api/users`, `PUT|DELETE /api/users/:id` (role-gated)
- Frontend: `AuthContext.tsx` provides `useAuth()` hook; `LoginPage.tsx` is the entry point; `UserManagementPage.tsx` is embedded in Admin panel under "Users" tab
- AppNav handles logout internally (calls `useAuth().logout()` + auth effect redirects to login stage)
- `Game` component routes based on auth state: not-logged-in → login, developer_admin/trainer → intro, promoter → productSelect

**Architecture:**
- `src/data/types.ts` — `ProductConfig` interface (the single source of truth for product shape)
- `src/data/productRegistry.ts` — `ALL_PRODUCTS` array (6 products) used to drive product selection and intro screen
- `src/data/*Data.ts` — one file per product: 18 quiz questions, 12+ features, 10 match pairs, achievements, selling tips, specHighlights
- `src/pages/ProductSelectPage.tsx` — grouped product card grid (Fridges / Washers / Washer-Dryers / Gorenje)
- `src/App.tsx` — flow: intro → productSelect → quiz → quizReview → explorer → matching → results; threads `selectedProduct: ProductConfig` to all child pages
- `src/hooks/useProductContent.ts` — hook that fetches content from DB (`/api/content/:productId`) and falls back to static product data if DB is empty
- `src/utils/scoreTracker.ts` — scores saved to PostgreSQL via API (`POST /api/scores`) with localStorage fallback; upserted by `sessionId`; Excel export includes Session Complete column
- `artifacts/api-server/src/routes/scores.ts` — REST: `GET/POST/DELETE /api/scores`; backed by `promoter_scores` table
- `artifacts/api-server/src/routes/content.ts` — CMS CRUD: `GET /api/content/:productId`, `POST /api/content/:productId/seed`, `POST/PUT/DELETE /api/questions/:id`, `POST/PUT/DELETE /api/features/:id`, `POST/PUT/DELETE /api/matches/:id`
- `lib/db/src/schema/index.ts` — drizzle schema: `promoterScoresTable`, `quizQuestionsTable`, `productFeaturesTable`, `matchPairsTable`
- Keep-alive: `App.tsx` pings `GET /api/healthz` every 4 minutes

**Join Code System:**
- `JoinPage.tsx` — Wayground-style dark join page: promoters enter `HQ-XXXX-XXXX` code, fill in name/country/store, start training
- `artifacts/api-server/src/routes/codes.ts` — `GET/POST/PATCH/DELETE /api/codes` + `GET /api/codes/validate/:code`
- `lib/db/src/schema/index.ts` — `sessionCodesTable` with code, name, division, isActive, usageCount, expiresAt
- Admin "Join Codes" tab — generate codes (with session name + HA/TV/All filter), copy to clipboard, toggle active/inactive, delete
- Code format: `HQ-XXXX-XXXX` (auto-generated), increments usage count on each validation

**Product Library:**
- `ProductLibraryPage.tsx` — full specs page: division filter pills, search, expandable product cards with specs table + feature categories + key features, "Upcoming Technologies" section

**AppNav enhancements:**
- "Training Home" nav item now has a dropdown with HA and TV quiz categories (clicking navigates directly to that category)
- "Product Library" link navigates to the full specs page
- "Enter Code" link opens the join code page
- Hero now has three CTAs: Start Your Training, Enter Join Code, Product Library
- Hero product showcase strip shows all 6 products with model numbers

**Division structure (HA / TV):**
- `src/hooks/useCategories.ts` — fetches categories from `/api/categories`, returns `haCategories` + `tvCategories`; static fallback included
- `artifacts/api-server/src/routes/categories.ts` — `GET/POST/PUT/DELETE /api/categories`; 7 built-in categories (HA: fridge, washer, washer-dryer, full-range; TV: tv, laser-tv, audio); custom categories stored in `training_categories` DB table
- `lib/db/src/schema/index.ts` — `trainingCategoriesTable` with id, division, label, icon, gradientStart, gradientEnd, isBuiltIn, sortOrder
- `IntroPage.tsx` — two division cards (HA/TV) that expand to show subcategory cards; selecting a category pre-selects it for training
- `ProductSelectPage.tsx` — division tabs (All / HA / TV) + category sub-pills; grouped view by category; "Coming soon" for empty TV

**Admin Portal (password: Hisense@Admin):**
- Tab 1: Score Tracker — live DB scores, sort/filter, Excel export, clear
- Tab 2: Content Library — Wayground-inspired CMS; select a product → manage Questions / Features / Match Pairs; Add/Edit/Delete with modals; "Load Defaults" seeds from static data
- Tab 3: Categories — view all HA/TV categories; add custom categories (name, icon emoji, gradient color); delete custom (not built-in) categories

**AI Chatbot (SalesIQ Assistant):**
- Powered by OpenAI via Replit AI Integrations (env vars: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`)
- Backend: `POST /api/chat` in `artifacts/api-server/src/routes/chat.ts` — stateless SSE streaming endpoint using `gpt-5.1`
- System prompt encodes all Hisense + Gorenje product knowledge, competitor comparisons, promoter tips, and objection-handling scripts
- Frontend: `ChatWidget.tsx` component — streaming message display, suggestion chips, inline markdown formatting, `initialPrompt` prop for pre-filled auto-send
- Entry points: floating teal bubble on IntroPage + Objection IQ tool card (auto-sends objection prompt) + Quick IQ tool card (auto-sends key facts prompt)
- No chat history persistence — each session is stateless

**How it Works — Handout System (Object Storage):**
- `HowItWorksPage.tsx` — 6 technology categories (cooling, display, washing, air, smart, energy); fetches handouts from DB and renders per-category; admin can upload/delete PDFs; promoters can download with auth
- `artifacts/api-server/src/routes/handouts.ts` — `GET /api/handouts?category=`, `POST /api/handouts` (admin), `DELETE /api/handouts/:id` (admin)
- `artifacts/api-server/src/routes/storage.ts` — `POST /api/storage/uploads/request-url` (returns GCS presigned URL + objectPath), `GET /api/storage/objects/*` (serves stored files with auth), `GET /api/storage/public-objects/*` (public assets)
- `artifacts/api-server/src/lib/objectStorage.ts` — GCS object storage service (bucket: replit-objstore-0a1e9c89-5a95-4d5d-89fa-d772f894ff0b)
- `lib/db/src/schema/index.ts` — `handoutsTable`: id, category, title, description, objectPath, fileName, fileSize, uploadedBy, createdAt
- Upload flow: admin clicks "+ Upload" → modal → presigned URL from API → PUT file to GCS → POST metadata to `/api/handouts`
- Download flow: authenticated fetch to `/api/storage${handout.objectPath}` with JWT → Blob URL → `<a>` click download

**Certification ranks:** Trainee → 🥉 Bronze (1000+) → 🥈 Silver (1600+) → 🥇 Gold (2200+) → 💎 Platinum (3000+)

**Game features per product:**
- 18-question quiz bank (12 randomly selected per session) with category-specific questions
- Feature Explorer with all features filterable by category, customer benefits and promoter tips
- Matching Challenge with 10 pairs (8 randomly used per session)
- Points, streak bonuses, time bonuses, achievement badges (all using product-dynamic names)
- Rank system (Rookie → {ProductName} Legend) with per-product selling tips on results screen
- Leaderboard + Excel export (multi-product aware: shows product per row, breakdown summary)

**Score storage key:** `hisense_promoter_scores_v2` in localStorage

## Database — Supabase Only

**Single database rule:** This project uses **Supabase exclusively** via `SUPABASE_DATABASE_URL`. Replit also provisions a built-in PostgreSQL database (`DATABASE_URL`) but it is **not used and must never be used as a fallback**. All three database connection points (`lib/db/src/index.ts`, `lib/db/drizzle.config.ts`, `lib/db/migrate.mjs`) require `SUPABASE_DATABASE_URL` and will throw a clear error if it is missing — they will NOT silently fall back to `DATABASE_URL`.

**Supabase connection:** `postgresql://postgres.rkxizysgoceizkjpqcop:***@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres`  
Set as a **shared env var** named `SUPABASE_DATABASE_URL` in Replit project settings (not a secret — must be visible during build).

**Deployment notes — lessons learned:**
- `drizzle-kit push` calls a Supabase REST schema-diff endpoint that is disabled on non-Pro plans. It fails even with `--force` (which only skips the confirmation prompt, not the API call). **Never include `drizzle-kit push` in the production build step.**
- Schema sync is handled at **API server startup** (`artifacts/api-server/src/index.ts` → `runMigrations()`). It reads SQL files from `lib/db/migrations/`, rewrites `CREATE TABLE` to `CREATE TABLE IF NOT EXISTS`, and runs them directly over the PostgreSQL connection — no Supabase API involved.
- The production build command is just `pnpm --filter @workspace/api-server run build` (TypeScript compile only). No database calls during build.
- If `SUPABASE_DATABASE_URL` is missing in production, the API server will fail to start with a clear error rather than silently connecting to the wrong database.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL (Supabase). Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — all table definitions (promoter_scores, quiz_questions, product_features, match_pairs, session_codes, training_categories, users, handouts, product_specs, product_media, app_settings)
- `drizzle.config.ts` — Drizzle Kit config (requires `SUPABASE_DATABASE_URL`)
- `migrations/` — SQL migration files generated by `drizzle-kit generate`; applied at API server startup
- `migrate.mjs` — standalone script for local dev schema sync (runs the same SQL files)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

**Schema changes workflow:**
1. Edit `src/schema/index.ts`
2. Run `pnpm --filter @workspace/db run generate` — creates a new SQL file in `migrations/`
3. Commit the migration file — the API server applies it automatically on next startup

**DO NOT** run `pnpm --filter @workspace/db run push` against production (Supabase disables the diff endpoint). Use the generate → commit → deploy workflow instead.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
