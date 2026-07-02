<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/college-building.png">
  <img src="/college-building.png" alt="college building" width="100%">
</picture>

> a windows 95 flavoured dashboard for your semester.
> tracks assignments, cie marks, surprise tests, videos, and resources
> across all your subjects. works on phone too. i think.

---

**the vibe**

this is a personal project built with [astro](https://astro.build) 5 and
[svelte](https://svelte.dev) 5. it looks like windows 95 because
windows 95 looked nice and i miss it. everything runs on
[turso](https://turso.tech) (edge sqlite) through
[drizzle](https://orm.drizzle.team), deployed on [vercel](https://vercel.com).

the college building photo up there was edited via gemini to match
the beige/grey/navy palette. yes i asked an llm to edit a photo.

---

**stuff it does**

- [x] assignment tracker — click to toggle status, click marks/dates to edit inline
- [x] cie marks — enter cie1/cie2, it shows a progress bar
- [x] surprise tests — one tap to mark attended, click marks to edit
- [x] topic videos — save youtube links with tags per subject
- [x] resources — store links/files per subject
- [x] unit-wise topics — hardcoded for distributed systems (for now)
- [x] dashboard — bar chart, upcoming deadlines, filterable subject cards
- [x] schedule — cie/see dates in a timeline
- [x] pin-based auth — no email/password nonsense
- [x] retro ui everywhere — inset borders, navy headers, beige backgrounds

> [!NOTE]
> some features started as experiments. the chart.js bar chart took
> longer to debug than the entire auth system. life is like that.

---

**tech stuff**

| what | how |
|------|-----|
| runtime | node 22+ |
| framework | [astro 5](https://astro.build) + view transitions |
| components | [svelte 5](https://svelte.dev) (runes era) |
| charts | [chart.js](https://www.chartjs.org) 4 |
| database | [turso](https://turso.tech) (edge sqlite) |
| orm | [drizzle](https://orm.drizzle.team) |
| hosting | [vercel](https://vercel.com) serverless |
| analytics | `@vercel/analytics` |
| auth | bcryptjs (pin hashing) |

---

**running it yourself**

<details>
<summary>click if you want to set it up locally</summary>

you'll need `node 22+`, `bun`, and a [turso](https://turso.tech) database.

```bash
git clone https://github.com/ufraaan/semester-7.git
cd semester-7
bun install
cp .env.example .env
```

then edit `.env` and put in:

| variable | what it is |
|----------|-----------|
| `TURSO_DATABASE_URL` | your turso db url |
| `TURSO_AUTH_TOKEN` | your turso auth token |

then:

```bash
bun run db:seed      # fills in the 9 subjects
bun run dev          # starts at http://localhost:4321
```

open the browser, hit `/signup`, make an account. done.

> [!TIP]
> use `bun run db:migrate` if you're upgrading from an older version
> that used uuid subject ids. it converts everything to subject codes
> so urls look like `/subjects/U23CS701` instead of random uuid soup.
>
> also clear your browser cache after migration or the old css will haunt you.

</details>

---

**project layout (the important bits)**

```
src/
├── components/
│   ├── AssignmentTable.svelte   inline editing for 3 assignments
│   ├── CieEditor.svelte         edit cie1/cie2 marks
│   ├── SubjectCharts.svelte     chart.js bar chart by subject
│   ├── SubjectFilter.svelte     search/filter subjects
│   ├── TestToggle.svelte        mark test attended with one click
│   └── SubmitButton.svelte      button that doesnt break form submit
├── pages/
│   ├── index.astro              landing page with the building pic
│   ├── dashboard.astro          main page with charts + cards
│   └── subjects/[id]/
│       └── index.astro          assignments + tests + cie + units
├── layouts/
│   └── BaseLayout.astro         navy title bar + toast + analytics
├── lib/
│   ├── auth.ts                  pin auth with bcrypt sessions
│   └── db.ts                    turso drizzle client
├── middleware.ts                 checks session cookie on every request
└── styles/
    └── global.css               win95 design tokens, scrollbars, etc.

db/
├── schema.ts                    9 tables (subjects, assignments, cie_marks, ...)
├── seed.ts                      inserts 9 subjects with code-as-id
└── migrate-uuids-to-codes.ts    one-time migration for old databases

public/subjects/{code}/assignments/{n}/   drop assignment pdfs here
```

---

**deploy**

push to `main`, vercel picks it up. set these in vercel's env var panel:

```
TURSO_DATABASE_URL
TURSO_AUTH_TOKEN
```

---

**why is the readme like this**

because most readmes are written in the same corporate tone and
it makes my eyes glaze over. this project is a silly little thing
that looks like an old operating system. the readme should match.

also because `<picture>` + `<details>` + `<kbd>` + alerts +
task lists + tables in one file is more fun than a wall of text.

---

<div align="center">

<sub>built with astro, svelte 5, and a concerning amount of nostalgia.</sub><br>
<sub>(c) 2025 · [github](https://github.com/ufraaan/semester-7)</sub>

</div>
