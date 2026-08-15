<img src="https://i.imgur.com/duZ6b1O.png" alt="college building" width="100%">

a dashboard for your semester. tracks cie marks, assignments, surprise
tests, lab experiments, videos, resources, notes, and pomodoro sessions
across all your subjects. works on phone too. i think.

---

**the vibe**

this is a personal project built with [astro](https://astro.build) 5 and
[svelte](https://svelte.dev) 5. it looks like windows 2000 because
windows 2000 looked nice and i miss it. everything runs on
[turso](https://turso.tech) (edge sqlite) through
[drizzle](https://orm.drizzle.team), deployed on [vercel](https://vercel.com).

---

**stuff it does**

- [x] theory subjects — cie marks, assignments (3), surprise tests (3), internal total /40
- [x] lab subjects — per-experiment progress (learned / record / observation)
- [x] lab experiment guides — rich markdown with LaTeX, code blocks, tips
- [x] lab resources — record pdfs, observation pdfs, github links per experiment
- [x] inline editing — click cie marks, assignment marks, dates to edit
- [x] auto-saving notes editor with ctrl+enter shortcut
- [x] topic videos — save youtube links with tags per subject
- [x] resources — store links/files per subject
- [x] unit-wise topics — hardcoded syllabus for all 9 subjects
- [x] dashboard — filterable subject cards, upcoming schedule, pomodoro timer
- [x] pomodoro timer — focus/break modes, inline time edit, topic input, actual elapsed tracking
- [x] pomodoro history — month-grouped sessions with per-month totals
- [x] pin-based auth — no email/password nonsense
- [x] retro ui everywhere — inset borders, navy headers, beige backgrounds
- [x] win2k desktop simulation — draggable windows, start menu, taskbar
- [x] calculator app — basic arithmetic with keyboard support
- [x] notepad app — localStorage auto-save, line count, status indicator
- [x] about system app — browser/platform info dialog
- [x] bsod 404 — blue screen of death for missing pages

---

**tech stuff**

| what | how |
|------|-----|
| runtime | node 22+ |
| framework | [astro 5](https://astro.build) + view transitions |
| components | [svelte 5](https://svelte.dev) (runes era) |
| css | [tailwind 3](https://tailwindcss.com) + win2k custom theme |
| database | [turso](https://turso.tech) (edge sqlite) |
| orm | [drizzle](https://orm.drizzle.team) |
| hosting | [vercel](https://vercel.com) serverless |
| auth | bcryptjs (pin hashing) |
| e2e tests | [playwright](https://playwright.dev) (43 tests, 9 spec files) |
| architecture | [`architecture.md`](architecture.md) |

---

**running it yourself**

<details>
<summary>click if you want to set it up locally</summary>

you'll need `node 22+` and optionally a [turso](https://turso.tech) database.

```bash
git clone https://github.com/ufraaan/semester-7.git
cd semester-7
npm install
cp .env.example .env
```

then edit `.env` and put in:

| variable | what it is |
|----------|-----------|
| `TURSO_DATABASE_URL` | your turso db url or `file:./data.db` |
| `TURSO_AUTH_TOKEN` | your turso auth token (only for remote) |

then:

```bash
npm run db:push          # apply schema to db
npm run db:seed          # fills in the 9 subjects
npm run dev              # starts at http://localhost:4321
```

open the browser, hit `/signup`, make an account. done.

</details>

---

**project layout (the important bits)**

```
src/
├── components/
│   ├── AboutSystem.svelte        browser/platform info dialog
│   ├── AppWindow.svelte          draggable window wrapper for desktop apps
│   ├── AssignmentTable.svelte    inline editing for 3 assignments
│   ├── Calculator.svelte         basic arithmetic inside AppWindow
│   ├── CieEditor.svelte          edit cie1/cie2 marks
│   ├── LabExperimentTable.svelte experiment checkboxes + resource links + guide column
│   ├── Notepad.svelte            textarea with localStorage auto-save
│   ├── NotesBoard.svelte          multi-note sticky-note grid with show more/less
│   ├── PomodoroTimer.svelte      focus/break timer with topic, inline edit, stats
│   ├── SubjectFilter.svelte      search/filter subjects
│   ├── SubjectProgressCards.svelte dashboard cards with scores
│   ├── SubmitButton.svelte       button with loading state
│   ├── TestToggle.svelte         mark test attended with one click
│   └── Toast.svelte              cookie-based toast notifications
├── pages/
│   ├── 404.astro                 bsod-themed 404
│   ├── index.astro               win2k desktop simulation
│   ├── dashboard.astro           main page with cards + pomodoro timer
│   ├── signin.astro              pin sign-in form
│   ├── signout.astro             session clear + redirect
│   ├── signup.astro              account creation
│   ├── schedule.astro            calendar with events and deadlines
│   ├── settings.astro            user settings page
│   ├── export.astro              data export
│   ├── pomodoro/history.astro    month-grouped pomodoro history with totals
│   ├── api/
│   │   ├── lab-experiments.ts    toggle experiment status
│   │   ├── lab-resources.ts      serve resources.json from filesystem
│   │   ├── subject-progress.ts   computed scores for dashboard
│   │   └── pomodoro/             save, history, stats endpoints
│   └── subjects/[id]/
│       ├── index.astro           subject detail page (theory or lab)
│       └── experiments/[slug].astro  markdown experiment guide with KaTeX
├── layouts/
│   └── BaseLayout.astro          navy title bar + toast + analytics + <slot name="head">
├── lib/
│   ├── auth.ts                   pin auth with bcrypt sessions
│   ├── db.ts                     turso drizzle client
│   ├── toast.ts                  setToastCookie helper
│   └── validations.ts            zod schemas for forms
├── data/
│   └── syllabus.ts               hardcoded units + experiments for all 9 subjects
├── middleware.ts                  session guard, csrf, rate limiting, security headers
├── styles/
│   └── global.css                win2000 design tokens, scrollbars, etc.
└── content/labs/
    ├── U23CS7L1/                 13 experiment guides (exp-01 to exp-13)
    └── U23CS7L2/                 12 experiment guides (exp-01 to exp-12)

db/
├── schema.ts                     12 tables (subjects, assignments, cie_marks,
│                                 lab_experiments, pomodoro_sessions, ...)
├── seed.ts                       inserts 9 subjects with code-as-id
└── migrate-uuids-to-codes.ts     one-time migration for old databases

scripts/
├── reset-db.sh                   drop local db, push schema, seed data
├── doctor.sh                     check node, bun, env vars, port, db
├── dev-safe.sh                   doctor → reseed if empty → astro dev
├── seed-pomodoro-preview.ts      seed 200+ sessions for preview
└── preview-history.sh            generate pdf + screenshot of /pomodoro/history

public/subjects/{code}/
├── resources.json                toggle PDFs and set github links per experiment
├── exp-01/record.pdf             record book write-up
├── exp-01/observation.pdf        observation book write-up
└── ...
```

---

**lab resource workflow**

1. drop pdfs into `public/subjects/U23CS7L1/exp-01/record.pdf`
2. edit `public/subjects/U23CS7L1/resources.json`:
   ```json
   { "1": { "record": true, "observation": false, "sourceCode": "https://github.com/..." } }
   ```
3. commit and push — users see links automatically

---

**experiment guide workflow**

1. create `src/content/labs/{subjectCode}/exp-{nn}.md` with frontmatter
2. write guide content with markdown, LaTeX (`$$...$$`), code blocks, tables
3. no db changes — just commit the `.md` file

---

**pomodoro preview**

```bash
bash scripts/preview-history.sh
```

generates `scripts/history-preview.pdf` (A4) and `scripts/history-preview.png`
with 200+ sessions across 6 months — no real data touched.

---

**deploy**

push to `main`, vercel picks it up. set these in vercel's env var panel:

```
TURSO_DATABASE_URL
TURSO_AUTH_TOKEN
```

---

**e2e tests**

```bash
npm run test:e2e            # headless (43 tests, 9 spec files)
npm run test:e2e:ui         # interactive ui
npm run test:e2e:debug      # step-through debug
```

pre-commit hook runs the full suite — blocks commit on failure.

---

<div align="center">

<sub>built with astro, svelte 5, and a concerning amount of nostalgia.</sub><br>
<sub>(c) 2026 · [github](https://github.com/ufraaan/semester-7) · [sem7.ufraan.dev](https://sem7.ufraan.dev)</sub>

</div>
