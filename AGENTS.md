# Semester 7 — Agent Guide

## Stack
- **Astro 5** SSR on Vercel — `output: 'server'`, `adapter: vercel()`
- **Svelte 5** islands, **Turso** (libSQL) via Drizzle ORM
- **Tailwind CSS 3** — utility classes (w-full, mb-3, etc.) used alongside Win2k theme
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
- **`src/middleware.ts`** — Session guard; custom CSRF origin check, rate limiting (5/30s auth, 100/60s general), periodic stale session cleanup, security headers; redirects unauthenticated users to `/signin`, authenticated users away from `/signin`/`/signup` to `/dashboard`; sets `context.locals.{user,userId,isAdmin}`
- **`src/layouts/BaseLayout.astro`** — Single layout for all pages
- **`src/styles/global.css`** — Full Windows 2000 theme (`.win-box`, `.win-button`, `.win-input`, `.win-select`, etc.) — no modern Tailwind utility classes used anywhere
- **`src/data/syllabus.ts`** — Hardcoded unit content for all 9 subjects; labs use flat `experiments[]` array
- **`src/pages/index.astro`** — Win2k desktop simulation landing page (draggable welcome window, start menu, desktop icons, taskbar, clock, college building image)
- **`src/pages/404.astro`** — BSOD-themed 404 page (blue screen with stop error, any-key/click returns to dashboard)
- **`src/components/AppWindow.svelte`** — Reusable draggable Svelte 5 window wrapper (z-index stacking, close button, `launch-app` custom event listener)
- **`src/components/Calculator.svelte`** — Basic arithmetic calculator (keyboard + click, inside AppWindow)
- **`src/components/Notepad.svelte`** — Textarea with localStorage auto-save (500ms debounce), menu bar, status bar
- **`src/components/NotesBoard.svelte`** — Multi-note sticky-note grid per subject (create/edit/delete via `POST /subjects/[id]/notes` JSON, show-more/less truncation)
- **`src/components/AboutSystem.svelte`** — Browser/platform/system info dialog
- **`src/components/PomodoroTimer.svelte`** — Svelte 5 timer with inline-editable minutes, topic input, start/pause/reset, Web Audio beep, actual elapsed tracking, localStorage persistence, today's stats
- **Path alias**: `@/*` → `src/*`
- **License**: AGPL-3.0 (see LICENSE)

## Scoring (Theory Subjects Only)
- Internal marks are **two things, each out of 40, averaged**:
  - Thing 1 = CIE1 (out of 20) + Assignment 1 (out of 10) + Surprise Test 1 (out of 10)
  - Thing 2 = CIE2 (out of 20) + Assignment 2 (out of 10) + Surprise Test 2 (out of 10)
- Assignment 3 / Surprise Test 3 are optional attempts: the third replaces the weaker cycle (or fills a missing one), i.e. "best 2 of 3"
- `src/lib/scoring.ts` (`scoreInternal`) is the single implementation — used by `/api/subject-progress`, the subject page, and `/export`
- `scripts/check-scoring.ts` asserts it still equals the old `avg(CIE) + best2(AT) + best2(ST)` math (run with `npx tsx scripts/check-scoring.ts`)
- Incomplete data averages only over the things that have marks, so a half-filled subject no longer reads 40/40
- SEE (60 marks) is tracked only as scheduled dates, not as marks
- Displayed per-subject on dashboard cards, chart, and subject detail page

## Lab Pages
- Lab subjects (`U23CS7L1`, `U23CS7L2`) use the same subject page template with conditional rendering
- **No** assignments, surprise tests, CIE marks, or internal total shown for labs
- **Lab internal marks** (day-to-day 15 + lab CIE 10 = 25) are stored as a `cie_marks` row with `examNo: 1` and `maxMarks: 25`, shown read-only on the lab page (not DC/CIE-editable, excluded from dashboard/internal totals)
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

## Utility Scripts
| Script | Purpose |
|---|---|
| `scripts/reset-db.sh` | Drop local DB, push schema, seed data (warns if remote) |
| `scripts/doctor.sh` | Check Node, bun, env vars, port 4321, DB, subject count |
| `scripts/dev-safe.sh` | Doctor → reseed if empty → astro dev |
| `scripts/seed-pomodoro-preview.ts` | Seed 200+ pomodoro sessions across 6 months for preview |
| `scripts/preview-history.sh` | Generate A4 PDF + full-page screenshot of /pomodoro/history with sample data |

## Pomodoro Timer
- `pomodoro_sessions` table in `db/schema.ts` (id, userId, topic, durationMinutes, actualSeconds, source, completedAt)
- API endpoints: `POST /api/pomodoro/save`, `GET /api/pomodoro/history`, `GET /api/pomodoro/stats`
- Timer on dashboard auto-saves on completion; actual elapsed time excludes pauses
- History page at `/pomodoro/history` groups sessions by month with per-month totals
- `scripts/seed-pomodoro-preview.ts` + `scripts/preview-history.sh` generate preview PDF/screenshot

## Env Requirements
- `TURSO_DATABASE_URL` (Turso DB URL or `file:./data.db` for local)
- `TURSO_AUTH_TOKEN` (only for Turso remote)
- `SESSION_SECRET` (currently unused but expected)
- `.env.admin` — local admin credentials file (gitignored, never committed)

## Styling Convention
UI uses Win2k classes from `global.css` and inline styles alongside **Tailwind CSS 3** utility classes (`w-full`, `mb-3`, `text-lg`, `font-bold`, etc.). **Avoid Tailwind classes that fight the Win2k aesthetic** (`rounded-*`, `shadow-*`, `focus:ring`, `space-y-*`, etc.) — use `style` attributes for spacing/layout.

## Vercel Deploy
- Build runs Node.js 22 on Vercel (local may use Node 26+).

## Database
- `db:push` replaces `drizzle-kit push` — applies schema to Turso directly (no migration files).
- `db/seed.ts` populates shared subject data (global, not per-user).
- All tables use `text` UUID primary keys.

## Experiment Guides (Lab Subjects)
- **Content collection** `labs` defined in `src/content/config.ts` with zod schema (title, experimentNo, subjectCode)
- Guide `.md` files live in `src/content/labs/{subjectCode}/exp-{nn}.md`
- Route `src/pages/subjects/[id]/experiments/[slug].astro` renders guides with BaseLayout + KaTeX
- `remark-math` + `rehype-katex` plugins configured in `astro.config.mjs`; KaTeX CSS loaded via CDN in `<slot name="head">`
- `slot name="head"` added to BaseLayout.astro for per-page head injection
- Slug matching requires `.toLowerCase()` on `id` — content collection slugs are all lowercase
- `Astro.redirect('/404')` used without status code (defaults to 302) — passing 404 prevents browser navigation
- Guide column ("Read" link) added to `LabExperimentTable.svelte`

## Lab Workflow (Adding Experiment Guides)
1. Create `src/content/labs/{subjectCode}/exp-{nn}.md` with frontmatter (title, experimentNo, subjectCode)
2. Write guide content with markdown, code blocks, LaTeX (`$$...$$`), tables, blockquotes, `<details>` hints
3. No database changes needed — just commit the `.md` file

## E2E Testing
- **Playwright** tests in `tests/e2e/` — 43 tests across 9 spec files (auth, auth-redirect, dashboard, landing, subject, schedule, resources, experiment-guides, pomodoro)
- `tests/run-e2e.sh` orchestrates: create `test.db` → push schema → seed data → start dev server → run tests → cleanup
- Pre-commit hook (`.husky/pre-commit`) shows 5-second countdown warning, then runs full suite; blocks commit on failure

## Referenced Routes
| Route | Purpose |
|---|---|
| `/` | Landing page — Win2k desktop simulation |
| any unmatched route | BSOD 404 page |
| `/subjects/[id]/experiments/[slug]` | Experiment guide page (markdown content) |
| `POST /marks/add` | JSON — upserts CIE marks |
| `POST /api/lab-experiments` | JSON — toggles experiment status field |
| `GET /api/lab-resources` | JSON — reads resources.json from filesystem |
| `GET /api/subject-progress` | JSON — computed scores for dashboard |
| `GET /events/add` | Admin-only — add event form |
| `POST /events/add` | Admin-only — create event |
| `GET /events/delete` | Admin-only — delete event |
| `POST /api/pomodoro/save` | JSON — saves a completed pomodoro session |
| `GET /api/pomodoro/history` | JSON — latest 200 sessions for user |
| `GET /api/pomodoro/stats` | JSON — aggregate totals for user |
| `/pomodoro/history` | Month-grouped history page with totals |
