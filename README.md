<div align="center">

<table>
  <tr><td colspan="2" style="background:#000080;color:#fff;padding:4px 12px;font-family:Tahoma,sans-serif;font-size:18px;font-weight:bold;white-space:nowrap;text-align:center;">📁  semester 7</td></tr>
  <tr>
    <td colspan="2" style="background:#ece9d8;border:2px solid #808080;padding:12px 16px;font-family:Tahoma,sans-serif;font-size:13px;text-align:center;">
      A Win95-styled personal dashboard to track assignments, CIE marks,<br>
      surprise tests, videos, and resources across your semester subjects.
    </td>
  </tr>
</table>

<br>

</div>

<pre style="background:#ffffff;border:2px inset #808080;padding:8px;font-family:'Courier New',monospace;font-size:11px;line-height:1.6;">
TABLE OF CONTENTS
─────────────────
  <a href="#about">1.  About</a>
  <a href="#features">2.  Features</a>
  <a href="#tech-stack">3.  Tech Stack</a>
  <a href="#getting-started">4.  Getting Started</a>
  <a href="#configuration">5.  Configuration</a>
  <a href="#project-structure">6.  Project Structure</a>
  <a href="#deployment">7.  Deployment</a>
</pre>

## <a name="about"></a>1. About

Semester 7 is a personal academic progress tracker built with
Astro + Svelte 5. Its UI is a deliberate homage to Windows 95's
design language — beige desktops, navy title bars, chiseled 3D
borders, and system fonts.

All data is stored in [Turso](https://turso.tech) (edge-hosted SQLite)
and accessed via Drizzle ORM. The app is fully server-rendered with
View Transitions for smooth navigation.

## <a name="features"></a>2. Features

- **Assignment tracker** — inline status/marks/date editing
- **CIE marks** — overview with progress bars
- **Surprise test log** — one-click attendance toggle
- **Topic videos & resources** — per subject
- **Unit-wise topic lists** — for each subject
- **Dashboard** — bar charts and upcoming deadlines
- **Schedule view** — CIE/SEE exam dates
- **PIN-based auth** — with session management
- **Retro Windows 95 UI** — throughout

## <a name="tech-stack"></a>3. Tech Stack

| What | How |
|------|-----|
| Runtime | Node.js 22+ |
| Framework | [Astro 5](https://astro.build) (server-rendered + View Transitions) |
| Components | [Svelte 5](https://svelte.dev) (with runes) |
| Charts | [Chart.js](https://www.chartjs.org) 4 |
| Database | [Turso](https://turso.tech) (edge SQLite) |
| ORM | [Drizzle ORM](https://orm.drizzle.team) |
| Hosting | [Vercel](https://vercel.com) (Serverless Functions) |
| Analytics | @vercel/analytics |
| Auth | bcryptjs (PIN hashing + sessions) |

## <a name="getting-started"></a>4. Getting Started

**Prerequisites:** Node.js 22+, [bun](https://bun.sh), a [Turso](https://turso.tech) database.

```bash
git clone https://github.com/ufraaan/semester-7.git
cd semester-7
bun install
cp .env.example .env           # add TURSO_DATABASE_URL + TURSO_AUTH_TOKEN
bun run db:seed                # populate subjects
bun run dev                    # http://localhost:4321
```

Open your browser to `http://localhost:4321` and create an account via `/signup`.

## <a name="configuration"></a>5. Configuration

All configuration is done via environment variables in `.env`:

| Variable | Description |
|----------|-------------|
| `TURSO_DATABASE_URL` | Your Turso database connection URL |
| `TURSO_AUTH_TOKEN` | Your Turso auth token (if required) |

## <a name="project-structure"></a>6. Project Structure

```
src/
├── components/           Svelte 5 + Astro components
│   ├── AssignmentTable   Inline assignment editing
│   ├── CieEditor         CIE marks editor
│   ├── SubjectCharts     Chart.js bar chart
│   ├── SubjectFilter     Filterable subject grid
│   ├── TestToggle        One-click attendance toggle
│   └── SubmitButton      Form submit with loading state
├── layouts/
│   └── BaseLayout        Win95 nav bar + toast + analytics
├── lib/
│   ├── auth.ts           PIN auth, sessions
│   └── db.ts             Turso client
├── pages/                Astro routes
│   ├── index.astro       Landing page
│   ├── dashboard.astro   Main dashboard
│   ├── subjects/[id]/    Subject detail pages
│   ├── assignments/      Assignment CRUD
│   ├── tests/            Surprise test CRUD
│   ├── marks/            CIE marks CRUD
│   ├── yt-links/         Topic videos CRUD
│   ├── resources/        Resources CRUD
│   └── ...               Auth, settings, admin, schedule
├── middleware.ts         Session auth middleware
└── styles/
    └── global.css        Win95 design tokens + classes

db/
├── schema.ts             Drizzle table definitions
├── seed.ts               Subject seed data
└── migrate-uuids-to-codes.ts   UUID-to-code migration

public/
└── subjects/{code}/assignments/{n}/   Assignment PDFs
```

## <a name="deployment"></a>7. Deployment

Push to `main` branch. Vercel auto-deploys via Git integration.

Set the following environment variables in the Vercel project:
- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`

**Migrating from UUID to code-based subject IDs (if upgrading):**
```bash
bun run db:migrate
```

---

<div align="center" style="color:#808080;font-size:11px;font-family:Tahoma,sans-serif;">
  (c) 2025 &middot; Built with Astro, Svelte 5, and a deep love for Win95.
</div>
