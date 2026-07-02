╔══════════════════════════════════════════════════════════════╗
║                 SEMESTER 7 - ACADEMIC TRACKER                ║
╠══════════════════════════════════════════════════════════════╣
║  A Win95-styled personal dashboard to track assignments,     ║
║  CIE marks, surprise tests, videos, and resources across     ║
║  your semester subjects.                                     ║
╚══════════════════════════════════════════════════════════════╝

  T A B L E   O F   C O N T E N T S
  ───────────────────────────────────
  1.  About
  2.  Features
  3.  Tech Stack
  4.  Getting Started
  5.  Configuration
  6.  Project Structure
  7.  Deployment

───────────────────────────────────────────────────────────────

1.  ABOUT
    ─────
    Semester 7 is a personal academic progress tracker built with
    Astro + Svelte 5. Its UI is a deliberate homage to Windows 95's
    design language - beige desktops, navy title bars, chiseled 3D
    borders, and system fonts.

    All data is stored in Turso (edge-hosted SQLite) and accessed via
    Drizzle ORM. The app is fully server-rendered with View Transitions
    for smooth navigation.

───────────────────────────────────────────────────────────────

2.  FEATURES
    ────────
    [✓] Assignment tracker with inline status/marks/date editing
    [✓] CIE marks overview with progress bars
    [✓] Surprise test log with one-click attendance toggle
    [✓] Topic videos & resources per subject
    [✓] Unit-wise topic lists for each subject
    [✓] Dashboard with bar charts and upcoming deadlines
    [✓] Schedule view for CIE/SEE exam dates
    [✓] PIN-based auth with session management
    [✓] Retro Windows 95 UI throughout

───────────────────────────────────────────────────────────────

3.  TECH STACK
    ──────────
    Runtime        Node.js 22+
    Framework      Astro 5 (server-rendered + View Transitions)
    Components     Svelte 5 (with runes)
    Charts         Chart.js 4
    Database       Turso (edge SQLite)
    ORM            Drizzle ORM
    Hosting        Vercel (Serverless Functions)
    Analytics      @vercel/analytics
    Auth           bcryptjs (PIN hashing + sessions)

───────────────────────────────────────────────────────────────

4.  GETTING STARTED
    ───────────────

    Prerequisites: Node.js 22+, bun, a Turso database.

    git clone https://github.com/ufraaan/semester-7.git
    cd semester-7
    bun install
    cp .env.example .env           # add TURSO_DATABASE_URL + TURSO_AUTH_TOKEN
    bun run db:seed                # populate subjects
    bun run dev                    # http://localhost:4321

    Open your browser to http://localhost:4321 and create an account
    via /signup.

───────────────────────────────────────────────────────────────

5.  CONFIGURATION
    ─────────────
    All configuration is done via environment variables in .env:

    TURSO_DATABASE_URL    Your Turso database connection URL
    TURSO_AUTH_TOKEN      Your Turso auth token (if required)

    No other configuration files need to be modified.

───────────────────────────────────────────────────────────────

6.  PROJECT STRUCTURE
    ─────────────────

    src/
     ├── components/        Svelte 5 + Astro components
     │   ├── AssignmentTable.svelte    Inline assignment editing
     │   ├── CieEditor.svelte          CIE marks editor
     │   ├── SubjectCharts.svelte      Chart.js bar chart
     │   ├── SubjectFilter.svelte      Filterable subject grid
     │   ├── TestToggle.svelte         One-click attendance toggle
     │   └── SubmitButton.svelte       Form submit with loading state
     ├── layouts/
     │   └── BaseLayout.astro          Win95 nav bar + toast + analytics
     ├── lib/
     │   ├── auth.ts                   PIN auth, sessions
     │   └── db.ts                     Turso client
     ├── pages/                        Astro routes
     │   ├── index.astro               Landing page
     │   ├── dashboard.astro           Main dashboard
     │   ├── subjects/[id]/            Subject detail pages
     │   ├── assignments/              Assignment CRUD
     │   ├── tests/                    Surprise test CRUD
     │   ├── marks/                    CIE marks CRUD
     │   ├── yt-links/                 Topic videos CRUD
     │   ├── resources/                Resources CRUD
     │   └── ...                       Auth, settings, admin, schedule
     ├── middleware.ts                 Session auth middleware
     └── styles/
         └── global.css                Win95 design tokens + classes

    db/
     ├── schema.ts                    Drizzle table definitions
     ├── seed.ts                      Subject seed data
     └── migrate-uuids-to-codes.ts    UUID-to-code migration script

    public/
     └── subjects/{code}/assignments/{n}/    Assignment PDFs

───────────────────────────────────────────────────────────────

7.  DEPLOYMENT
    ───────────
    Push to main branch. Vercel auto-deploys via Git integration.

    Set the following environment variables in the Vercel project:
      - TURSO_DATABASE_URL
      - TURSO_AUTH_TOKEN

    Migrating from UUID to code-based subject IDs (if upgrading):
      bun run db:migrate

───────────────────────────────────────────────────────────────

    (c) 2025 - Built with Astro, Svelte 5, and a deep love for Win95.
