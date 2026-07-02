---
title: "Full-Stack Integration: Integrate React + Express + MongoDB into a single deployable MERN application"
experimentNo: 11
subjectCode: U23CS7L2
---

## Aim

To integrate React, Express, and MongoDB into a single deployable MERN stack application.

## Introduction

The **MERN** stack (MongoDB, Express, React, Node) is one of the most popular full-stack JavaScript architectures. In this experiment you will combine the React frontend (Experiment 7), Express API (Experiment 9), and MongoDB database (Experiment 10) into a single project with concurrent development, proxy configuration, and a clear client/server separation.

## Prerequisites

- Completed Experiments 7, 9, and 10
- Running MongoDB Atlas cluster
- A React app (portfolio frontend)
- An Express API (portfolio backend)

## Project Structure

```
mern-portfolio/
├── client/                  # React frontend (Vite or CRA)
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                  # Express backend
│   ├── models/
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── package.json             # Root package.json (scripts only)
└── .gitignore
```

> **Option:** You can also keep both in one folder without sub-directories. The `client/` + `server/` structure is cleaner for deployment.

## Setting Up the Monorepo

Create a root `package.json`:

```json
{
  "name": "mern-portfolio",
  "version": "1.0.0",
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "client": "npm --prefix client run dev",
    "server": "npm --prefix server run dev",
    "build": "npm --prefix client run build",
    "start": "npm --prefix server run start"
  },
  "devDependencies": {
    "concurrently": "^8.0.0"
  }
}
```

Install `concurrently`:

```bash
npm install -D concurrently
```

## Vite Proxy Configuration

In `client/vite.config.js`, add a proxy so that API requests during development are forwarded to Express:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
```

> **How it works:** When your React frontend calls `fetch("/api/projects")`, Vite's dev server proxies it to `http://localhost:3001/api/projects`. This avoids CORS issues during development.

For **Create React App**, set the `proxy` field in `client/package.json`:

```json
{
  "proxy": "http://localhost:3001"
}
```

## CORS Configuration for Production

In `server/server.js`, configure CORS to allow requests from your deployed frontend domain:

```javascript
const cors = require("cors");

const allowedOrigins = [
  "http://localhost:5173",        // Vite dev
  "http://localhost:3000",        // CRA dev
  "https://your-portfolio.netlify.app", // production
];

app.use(cors({ origin: allowedOrigins }));
```

## Connecting React to the Backend API

Create an API helper at `client/src/api.js`:

```javascript
const API_BASE = import.meta.env.VITE_API_URL || "";

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/api/projects`);
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function submitContact(data) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit");
  return res.json();
}
```

> **Tip:** In development `VITE_API_URL` is empty (proxy handles it). In production you set it to your backend URL, e.g. `https://portfolio-api.onrender.com`.

Use these functions in your React components:

```jsx
// client/src/components/ProjectList.jsx
import { useState, useEffect } from "react";
import { fetchProjects } from "../api";

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects()
      .then((data) => setProjects(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading projects...</p>;

  return (
    <ul>
      {projects.map((p) => (
        <li key={p._id}>{p.title} — {p.tech?.join(", ")}</li>
      ))}
    </ul>
  );
}
```

> **Note:** MongoDB returns `_id` (not `id`). Use `p._id` as the key when rendering.

## Environment Variables

**Server** (`.env`):
```env
PORT=3001
MONGODB_URI=mongodb+srv://...
```

**Client** (`.env` or `.env.local`):
```env
VITE_API_URL=
```

## MERN Data Flow

```
Browser (React)
  │
  │ fetch("/api/projects")
  ▼
Vite Dev Server (port 5173)
  │
  │ Proxy to port 3001
  ▼
Express Server (port 3001)
  │
  │ Mongoose .find()
  ▼
MongoDB Atlas (cloud)
  │
  │ Returns documents
  ▼
Express → JSON response → React state → DOM
```

## Building for Production

When you build the React app, Vite outputs static files to `client/dist/`. You can serve them from Express in production:

```javascript
// server/server.js — at the bottom, after API routes
const path = require("path");

// Serve React build
app.use(express.static(path.join(__dirname, "../client/dist")));

// SPA fallback: serve index.html for any non-API route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});
```

```bash
# Build the client
npm run build

# Start the server (serves both API and static files)
npm start
```

## Step-by-Step Exercise

1. Create the `client/` and `server/` folder structure in a new `mern-portfolio/` directory
2. In the server, copy the Express + Mongoose API from Experiment 10 (models, routes, `.env`)
3. In the client, set up a Vite React project and add the Vite proxy config for `/api`
4. Create `client/src/api.js` with `fetchProjects()` and `submitContact()` functions
5. Build a `ProjectList` component that calls `fetchProjects()` in `useEffect` and renders the data
6. Build a `ContactForm` component that calls `submitContact()` on form submit
7. Install `concurrently` and add the `dev` script to the root `package.json`
8. Run `npm run dev` and verify the full stack works end-to-end
9. Configure Express to serve the built React app in production

<details>
<summary>Solution — Complete MERN Data Flow Diagram</summary>

Request lifecycle:

```
User clicks "Submit"
  → ContactForm.jsx calls submitContact(data)
    → fetch("/api/contact", { method: "POST", body: JSON })
      → Vite proxy → Express /api/contact
        → Contact.create(req.body)
          → MongoDB insertOne()
            → Returns saved doc
              → Express sends 201 + JSON
                → React receives response
                  → Toast or success message
```

**Root package.json:**
```json
{
  "name": "mern-portfolio",
  "private": true,
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "client": "npm --prefix client run dev",
    "server": "npm --prefix server run dev",
    "build": "npm --prefix client run build",
    "start": "npm --prefix server run start"
  },
  "devDependencies": {
    "concurrently": "^8.2.0"
  }
}
```
</details>

## Summary

- **MERN** = MongoDB + Express + React + Node.js
- Separate concerns: `client/` for UI, `server/` for API
- **Vite proxy** forwards `/api` requests during development
- **concurrently** runs both servers with one command
- Express can serve the built React app for production
- Use environment variables for API URLs and database URIs

## Further Reading

- [Vite Proxy Configuration](https://vitejs.dev/config/server-options.html#server-proxy)
- [concurrently npm Package](https://www.npmjs.com/package/concurrently)
- [MERN Stack — MongoDB Guide](https://www.mongodb.com/mern-stack)
