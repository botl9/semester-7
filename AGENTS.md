# Semester 7 — Agent Guide

## Stack
- **Astro 5** SSR on Vercel — `output: 'server'`, `adapter: vercel()`
- **Svelte 5** islands, **Turso** (libSQL) via Drizzle ORM
- **PWA** via `@vite-pwa/astro` (Workbox, auto-update)

## Key Commands
| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run db:push` | Push Drizzle schema to Turso |
| `npm run db:seed` | Seed subjects (via `tsx db/seed.ts`) |
| `npm run test:e2e` | Run Playwright E2E tests (headless) |
| `npm run test:e2e:ui` | Run Playwright E2E tests (interactive UI) |
| `npm run test:e2e:debug` | Run Playwright E2E tests (step-through debug) |

No lint or typecheck scripts configured.

## Architecture
- **`db/schema.ts`** — Drizzle schema (users, sessions, subjects, cie_marks, assignments, surprise_tests, yt_links, resources, events, notes, unit_topics, lab_experiments)
- **`src/lib/db.ts`** — Turso client setup from `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`
- **`src/lib/auth.ts`** — bcrypt PIN auth, session tokens, 30-day cookie expiry
- **`src/lib/toast.ts`** — server-side `setToastCookie()` helper for cookie-based toast messages
- **`src/middleware.ts`** — Session guard; custom CSRF origin check, rate limiting (5/30s auth, 100/60s general), periodic stale session cleanup, security headers
- **`src/layouts/BaseLayout.astro`** — Single layout for all pages
- **`src/styles/global.css`** — Full Windows 2000 theme (`.win-box`, `.win-button`, `.win-input`, `.win-select`, etc.) — no modern Tailwind utility classes used anywhere
- **`src/data/syllabus.ts`** — Hardcoded unit content for all 9 subjects; labs use flat `experiments[]` array
- **`src/middleware.ts`** — Session guard; redirects unauthenticated users to `/signin`, sets `context.locals.{user,userId,isAdmin}`
- **Path alias**: `@/*` → `src/*`

## Scoring (Theory Subjects Only)
- CIE = `Average(CIE1, CIE2)` — each out of 20
- Assignments = `Average(best 2 of 3)` — each out of 10
- Surprise Tests = `Average(best 2 of 3)` — each out of 10
- **Internal Total** = CIE + AT avg + ST avg = **out of 40**
- SEE (60 marks) is tracked only as scheduled dates, not as marks
- Displayed per-subject on dashboard cards, chart, and subject detail page

## Lab Pages
- Lab subjects (`U23CS7L1`, `U23CS7L2`) use the same subject page template with conditional rendering
- **No** assignments, surprise tests, CIE marks, or internal total shown for labs
- **Experiment tracking**: per-experiment checkboxes for Learned / Record Written / Observation Written (stored per-user in `lab_experiments` table)
- **Resources** (admin-managed, shared across all users):
  - `public/subjects/{code}/resources.json` — enables/disables PDFs and stores GitHub links
  - `public/subjects/{code}/exp-{nn}/record.pdf` — record book PDF
  - `public/subjects/{code}/exp-{nn}/observation.pdf` — observation book PDF
  - Resources are served statically from `public/`

## Lab Workflow (Adding Resources)
1. Drop PDFs into `public/subjects/U23CS7L1/exp-01/record.pdf` etc.
2. Edit `public/subjects/U23CS7L1/resources.json` — set `"record": true` and/or paste GitHub URL
3. Commit and push — users see the links automatically (no db:push needed)

## Env Requirements
- `TURSO_DATABASE_URL` (Turso DB URL or `file:./data.db` for local)
- `TURSO_AUTH_TOKEN` (only for Turso remote)
- `SESSION_SECRET` (currently unused but expected)

## Styling Convention
All UI uses Win2k classes from `global.css` and inline styles. **Never add modern Tailwind utility classes** (`rounded-*`, `shadow-*`, `text-muted`, `focus:ring`, `space-y-*`, etc.). Use `style` attributes for spacing/layout.

## Vercel Deploy
- Build runs Node.js 22 on Vercel (local may use Node 26+).

## Database
- `db:push` replaces `drizzle-kit push` — applies schema to Turso directly (no migration files).
- `db/seed.ts` populates shared subject data (global, not per-user).
- All tables use `text` UUID primary keys.

## E2E Testing
- **Playwright** tests in `tests/e2e/` — 27 tests across 5 spec files (auth, dashboard, subject, schedule, resources)
- `tests/run-e2e.sh` orchestrates: create `test.db` → push schema → seed data → start dev server → run tests → cleanup
- Pre-commit hook (`.husky/pre-commit`) shows 5-second countdown warning, then runs full suite; blocks commit on failure
- CI (`.github/workflows/ci.yml`) runs tests on push/PR to main using local SQLite (no Turso secrets needed)

## Referenced Routes
| Route | Purpose |
|---|---|
| `POST /marks/add` | JSON — upserts CIE marks |
| `POST /api/lab-experiments` | JSON — toggles experiment status field |
| `GET /api/lab-resources` | JSON — reads resources.json from filesystem |
| `GET /api/subject-progress` | JSON — computed scores for dashboard |
| `GET /events/add` | Admin-only — add event form |
| `POST /events/add` | Admin-only — create event |
| `GET /events/delete` | Admin-only — delete event |
