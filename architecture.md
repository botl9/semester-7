# Architecture

## System Architecture

```mermaid
graph TB
    subgraph "Client"
        B[Browser]
    end

    subgraph "Vercel Edge"
        A[Astro SSR]
    end

    subgraph "Svelte Islands"
        PW[PomodoroTimer]
        CI[CieEditor]
        AT[AssignmentTable]
        TT[TestToggle]
        LE[LabExperimentTable]
        NE[NotesEditor]
    end

    subgraph "Data Layer"
        D[Drizzle ORM]
        SQ[Turso / SQLite]
        FS[Static Files<br/>public/subjects/]
        MC[Content Collection<br/>src/content/labs/]
    end

    B --> A
    A --> PW
    A --> CI
    A --> AT
    A --> TT
    A --> LE
    A --> NE
    A --> D
    D --> SQ
    A --> FS
    A --> MC
```

## Database Schema

All 12 tables — every user-specific table ties to `users` via `userId`, and subject-specific tables tie to `subjects` via `subjectId`.

```mermaid
erDiagram
    users ||--o{ sessions : "has"
    users ||--o{ cie_marks : "has"
    users ||--o{ assignments : "has"
    users ||--o{ surprise_tests : "has"
    users ||--o{ yt_links : "has"
    users ||--o{ resources : "has"
    users ||--o{ notes : "has"
    users ||--o{ lab_experiments : "has"
    users ||--o{ pomodoro_sessions : "has"
    subjects ||--o{ cie_marks : "has"
    subjects ||--o{ assignments : "has"
    subjects ||--o{ surprise_tests : "has"
    subjects ||--o{ yt_links : "has"
    subjects ||--o{ resources : "has"
    subjects ||--o{ events : "has"
    subjects ||--o{ notes : "has"
    subjects ||--o{ lab_experiments : "has"
    subjects ||--o{ unit_topics : "has"
    users ||--o{ events : "created_by"
```

## Authentication Flow

PIN-based auth with bcrypt hashing, 64-char hex session tokens, 30-day cookie expiry.

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant M as Middleware
    participant L as Auth Lib
    participant D as DB

    U->>B: Enter username + PIN
    B->>M: POST /signin
    M->>L: verifyPin(pin, hash)
    L->>D: SELECT user by username
    D-->>L: user with pinHash
    L-->>M: valid
    M->>L: createSession(userId)
    L->>D: INSERT session (token, userId, expiresAt)
    D-->>L: session row
    L-->>M: session token
    M->>B: Set-Cookie: session=token
    B-->>U: Redirect to /dashboard

    Note over M,L: On subsequent requests...
    B->>M: GET /dashboard (Cookie: session=token)
    M->>L: getCurrentUser(token)
    L->>D: SELECT session + user
    D-->>L: user data
    L-->>M: { userId, isAdmin }
    M->>M: Set locals.userId, locals.isAdmin
    M->>B: Render page
```

## Request Lifecycle

Every request passes through middleware that enforces auth, rate limits, CSRF, and security headers.

```mermaid
flowchart LR
    REQ[Request] --> MW{---Middleware---}
    MW -->|Public path| SKIP[Skip auth]
    MW -->|No cookie| REDIR[Redirect /signin]
    MW -->|Valid session| LOCALS[Set locals]
    MW -->|Rate limit exceeded| R429[429 Too Many]
    MW -->|CSRF mismatch| R403[403 Forbidden]
    LOCALS --> PAGE[Page Component]
    PAGE --> DATA{Data Fetch}
    DATA --> DB[(Turso)]
    DATA --> FS[(Static Files)]
    DATA --> CC[(Content Collection)]
    PAGE --> HTML[HTML Response]
    HTML --> MW2{---Middleware Out---}
    MW2 -->|Security headers| RESP[Response]
```

## Scoring Calculation

Theory subjects only — labs skip this entirely.

```mermaid
flowchart TD
    subgraph "CIE &mdash; out of 20 each"
        C1[CIE 1 marks]
        C2[CIE 2 marks]
        AVG_CIE["CIE = Average(CIE1, CIE2)"]
        C1 --> AVG_CIE
        C2 --> AVG_CIE
    end

    subgraph "Assignments &mdash; out of 10 each"
        A1[Assignment 1 marks]
        A2[Assignment 2 marks]
        A3[Assignment 3 marks]
        AVG_A["Best 2 of 3"]
        A1 --> AVG_A
        A2 --> AVG_A
        A3 --> AVG_A
    end

    subgraph "Surprise Tests &mdash; out of 10 each"
        S1[Test 1 marks]
        S2[Test 2 marks]
        S3[Test 3 marks]
        AVG_S["Best 2 of 3"]
        S1 --> AVG_S
        S2 --> AVG_S
        S3 --> AVG_S
    end

    AVG_CIE --> TOTAL["Internal Total = CIE + AT + ST &mdash; out of 40"]
    AVG_A --> TOTAL
    AVG_S --> TOTAL
```

## Pomodoro Timer

Timer on dashboard auto-saves completed sessions via API. History page groups by month with per-month totals.

```mermaid
sequenceDiagram
    participant U as User
    participant T as PomodoroTimer
    participant API as /api/pomodoro
    participant DB as Turso
    participant H as /pomodoro/history

    Note over T: Timer counts down<br/>with actual elapsed tracking
    T->>T: Timer reaches 0
    T->>T: Web Audio beep
    T->>API: POST /save {topic, durationMinutes, actualSeconds, source}
    API->>DB: INSERT pomodoro_session
    T->>API: GET /stats
    API->>DB: SELECT SUM aggregates
    API-->>T: {totalSeconds, sessionCount, ...}
    T->>T: Auto-switch mode (focus &harr; break)

    U->>H: Navigate to history page
    H->>DB: SELECT sessions WHERE userId = ?
    DB-->>H: Sessions sorted desc
    H->>H: Group by year-month
    H-->>U: Month-grouped table with per-month totals
```

## Lab System

Experiment guides are markdown files in a content collection, served at `/subjects/[id]/experiments/[slug]` with KaTeX. Resources (PDFs, source code links) are served statically from `public/subjects/`.

```mermaid
flowchart LR
    subgraph "Content Collection"
        MD1[exp-01.md]
        MD2[exp-02.md]
        MD3[...]
    end

    subgraph "Static Resources"
        PDF1[exp-01/record.pdf]
        PDF2[exp-01/observation.pdf]
        CONFIG[resources.json]
    end

    subgraph "Database"
        LE[lab_experiments<br/>learned, recordWritten,<br/>observationWritten]
    end

    subgraph "Route"
        R["/subjects/[id]/experiments/[slug]"]
    end

    MD1 --> R
    MD2 --> R
    R -->|KaTeX rendering| HTML[Guide Page]
    R --> LE
    R --> CONFIG
    R --> PDF1
```

## Project Layout

```
src/
  components/     Svelte 5 islands (PomodoroTimer, CieEditor, AssignmentTable, etc.)
  pages/          Astro pages + API endpoints (pomodoro history, subject detail, etc.)
  layouts/        BaseLayout with slot for head injection
  lib/            auth, db client, toast helpers
  styles/         Win2k global.css
  content/labs/   Markdown experiment guides (25 guides across 2 subjects)
db/
  schema.ts       12 tables
  seed.ts         9 subjects
scripts/          Utility + preview scripts
public/           Static PDFs and lab resources
```
