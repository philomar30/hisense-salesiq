# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Hisense Promoter Training Game

An interactive multi-product promoter training game covering 5 Hisense products across 3 categories.

**Products:**
- Refrigerators: PureView Series (BCD-600W) and PureFlat Smart Series (BCD-628W)
- Washing Machines: Series 1i and Series 5i (WF5I1245BWR)
- Washer-Dryers: X-zone Master Series

**Architecture:**
- `src/data/types.ts` — `ProductConfig` interface (the single source of truth for product shape)
- `src/data/productRegistry.ts` — `ALL_PRODUCTS` array used to drive product selection and intro screen
- `src/data/*Data.ts` — one file per product: 18 quiz questions, 12+ features, 10 match pairs, achievements, selling tips, specHighlights
- `src/pages/ProductSelectPage.tsx` — grouped product card grid (Fridges / Washers / Washer-Dryers)
- `src/App.tsx` — flow: intro → productSelect → quiz → explorer → matching → results; threads `selectedProduct: ProductConfig` to all child pages
- `src/utils/scoreTracker.ts` — scores are saved to PostgreSQL via the API server (`POST /api/scores`) with localStorage as an instant/offline fallback; scores upserted by `sessionId` so partial (quiz-only) entries update to complete when the full session finishes; Excel export includes "Product Trained" and "Session Complete" columns
- `artifacts/api-server/src/routes/scores.ts` — REST endpoints: `GET /api/scores`, `POST /api/scores` (upsert), `DELETE /api/scores`; backed by `promoter_scores` table in Replit PostgreSQL via drizzle-orm
- `lib/db/src/schema/index.ts` — `promoterScoresTable` drizzle schema (run `pnpm --filter @workspace/db run push` after schema changes)
- Keep-alive: `App.tsx` pings `GET /api/healthz` on mount and every 4 minutes so the server never idles

**Bilingual support (English / GCC Arabic):**
- `src/i18n/LanguageContext.tsx` — React context with `lang`, `setLang()`, `t()` helper, `isRTL` flag
- `src/i18n/ui.ts` — ~90 UI string keys in English and Arabic (UIKey type-safe union)
- `src/i18n/arabicTranslations.ts` — all 90 quiz questions × 5 products in Arabic (keyed by productId + questionId)
- Floating language toggle button (top-right in LTR, auto-flips to top-left in RTL) visible on all screens
- `dir="rtl/ltr"` applied to root container; CSS logical properties (`text-start`, `ms-`, `me-`, `end-`) used throughout
- Arabic quiz content fallback: if no Arabic translation exists, English question is shown instead

**Game features per product:**
- 18-question quiz bank (12 randomly selected per session) with category-specific questions
- Feature Explorer with all features filterable by category, customer benefits and promoter tips
- Matching Challenge with 10 pairs (8 randomly used per session)
- Points, streak bonuses, time bonuses, achievement badges (all using product-dynamic names)
- Rank system (Rookie → {ProductName} Legend) with per-product selling tips on results screen
- Leaderboard + Excel export (multi-product aware: shows product per row, breakdown summary)

**Score storage key:** `hisense_promoter_scores_v2` in localStorage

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

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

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
