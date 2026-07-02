# Semester 7 — Agent Guide

## Stack
- **Astro 5** SSR on Vercel — `output: 'server'`, `adapter: vercel()`
- **Svelte 5** islands, **Tailwind CSS 3**, **Turso** (libSQL) via Drizzle ORM
- **PWA** via `@vite-pwa/astro` (Workbox, auto-update)

## Key Commands
| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run db:push` | Push Drizzle schema to Turso |
| `npm run db:seed` | Seed subjects (via `tsx db/seed.ts`) |

No lint or typecheck scripts configured.

## Architecture
- **`db/schema.ts`** — Drizzle schema (users, sessions, subjects, cie_marks, assignments, surprise_tests, yt_links, resources, cie_schedule, notes, unit_topics)
- **`src/lib/db.ts`** — Turso client setup from `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`
- **`src/lib/auth.ts`** — bcrypt PIN auth, session tokens, 30-day cookie expiry
- **`src/middleware.ts`** — Session guard; redirects unauthenticated users to `/signin`, sets `context.locals.{user,userId,isAdmin}`
- **`src/layouts/BaseLayout.astro`** — Single layout for all pages
- **`src/styles/global.css`** — Full Windows 2000 theme (`.win-box`, `.win-button`, `.win-input`, `.win-select`, etc.) — no modern Tailwind utility classes used anywhere
- **Path alias**: `@/*` → `src/*`

## Env Requirements
- `TURSO_DATABASE_URL` (Turso DB URL or `file:./data.db` for local)
- `TURSO_AUTH_TOKEN` (only for Turso remote)
- `SESSION_SECRET` (currently unused but expected)

## Styling Convention
All UI uses Win2k classes from `global.css` and inline styles. **Never add modern Tailwind utility classes** (`rounded-*`, `shadow-*`, `text-muted`, `focus:ring`, `space-y-*`, etc.). Use `style` attributes for spacing/layout.

## Vercel Deploy
- Ignored Build Step (`ignore-build.sh`): skips deploy when only `README.md` changes.
- Build runs Node.js 22 on Vercel (local may use Node 26+).

## Database
- `db:push` replaces `drizzle-kit push` — applies schema to Turso directly (no migration files).
- `db/seed.ts` populates shared subject data (global, not per-user).
- All tables use `text` UUID primary keys.
