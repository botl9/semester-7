---
title: "Deployment: Deploy the full MERN portfolio application to the cloud so it is publicly accessible"
experimentNo: 12
subjectCode: U23CS7L2
---

## Aim

To deploy the full MERN portfolio application to the cloud and make it publicly accessible.

## Introduction

Deployment makes your MERN application accessible to anyone on the internet. You will deploy the **Express backend + React frontend** to cloud platforms that offer free tiers, configure environment variables, and ensure the app runs reliably in production.

## Prerequisites

- Completed Experiment 11 (MERN integration)
- Source code pushed to a GitHub repository
- A MongoDB Atlas cluster (already set up in Experiment 10)
- Accounts on deployment platforms (Render, Netlify, or Railway)

## Deployment Options

| Platform | Backend | Frontend | Free Tier Notes |
|---|---|---|---|
| **Render** | ✅ Express | ✅ Static site | Web service spins down after 15 mins idle |
| **Railway** | ✅ Express | ✅ Static | Generous free tier, sleeps rarely |
| **Vercel** | ❌ (limited) | ✅ React, Vite | Excellent for frontends, limited backend |
| **Netlify** | ❌ (functions only) | ✅ React, Vite | Great for frontend + serverless functions |

> **Recommendation:** Deploy backend to **Render** (as a Web Service) and frontend to **Netlify** (as a static site), or deploy both backend and frontend on **Railway** for simplicity.

## Preparing the Backend for Production

### 1. Add a Start Script

`server/package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### 2. Listen on the Right Port

```javascript
const PORT = process.env.PORT || 3001;
```

### 3. CORS — Allow Your Frontend Domain

```javascript
const cors = require("cors");
app.use(cors({
  origin: [
    "https://your-portfolio.netlify.app",
    "https://your-app.onrender.com",
  ],
}));
```

### 4. Serve the Built React App from Express (Optional)

If deploying frontend and backend on the same platform:

```javascript
const path = require("path");

app.use(express.static(path.join(__dirname, "../client/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});
```

### 5. Create a `.gitignore`

```
node_modules/
.env
client/dist/
```

> **Important:** Never commit `.env` files. Set environment variables through the deployment platform's dashboard.

## Deployment Option A: Backend on Render + Frontend on Netlify

### Step 1 — Build the React App

```bash
cd client
npm run build     # generates client/dist/
```

### Step 2 — Deploy Frontend to Netlify

- Push code to GitHub
- In Netlify: **Add new site → Import from Git**
- Build command: `npm run build`
- Publish directory: `client/dist`
- Add environment variable: `VITE_API_URL=https://your-app.onrender.com`

Or use the Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=client/dist
```

### Step 3 — Deploy Backend to Render

- In Render dashboard: **New → Web Service**
- Connect your GitHub repository
- **Root Directory:** `server` (if using subfolder structure)
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Add environment variables:
  - `MONGODB_URI` — your Atlas connection string
  - `PORT` — `10000` (Render sets this automatically)

> **Tip:** Render creates a URL like `https://portfolio-api.onrender.com`. Use this as your `VITE_API_URL` on Netlify.

### Step 4 — Set the Frontend API URL

In `client/.env.production`:
```
VITE_API_URL=https://portfolio-api.onrender.com
```

Build and redeploy:

```bash
cd client
npm run build
netlify deploy --prod --dir=dist
```

## Deployment Option B: All-in-One on Render

If your frontend and backend are in the same repo, Render can serve both:

```
mern-portfolio/
├── client/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── package.json
│   ├── models/
│   └── server.js
├── package.json
└── render.yaml
```

Create a `render.yaml` (Infrastructure as Code):

```yaml
services:
  - type: web
    name: mern-portfolio
    env: node
    buildCommand: |
      cd client && npm install && npm run build
      cd ../server && npm install
    startCommand: cd server && node server.js
    envVars:
      - key: MONGODB_URI
        sync: false
      - key: NODE_ENV
        value: production
```

> **Note:** `sync: false` means Render will prompt you to enter the value in the dashboard rather than storing it in the file.

## Environment Variables in Production

| Variable | Where Set | Purpose |
|---|---|---|
| `MONGODB_URI` | Render / Railway dashboard | Database connection string |
| `VITE_API_URL` | Netlify / Vercel dashboard | Backend URL for the frontend |
| `NODE_ENV` | Deploy platform | `production` or `development` |
| `PORT` | Render sets automatically | Server port |

```javascript
// server/server.js — production-ready check
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
}
```

## Handling the Render Idle Spin-Down

Render's free tier spins down a web service after 15 minutes of inactivity. The first request after a spin-down can take 30–60 seconds.

Workarounds:
- Use a **cron-job service** (e.g. cron-job.org) to ping your URL every 10 minutes
- Upgrade to a paid plan ($7/month)

```bash
# Add this to a free cron-job service
curl https://portfolio-api.onrender.com/api/health
```

Add a health check endpoint:

```javascript
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});
```

## Verifying the Deployment

1. Visit your Netlify URL (`https://your-portfolio.netlify.app`)
2. Open browser DevTools → **Network** tab
3. Navigate to the Projects page — verify the API call succeeds
4. Submit a contact form — check MongoDB Atlas for the new document
5. Test your health endpoint: `https://portfolio-api.onrender.com/api/health`

## Step-by-Step Exercise

1. Build the React app with `npm run build` in the `client/` directory
2. Create accounts on **Netlify** and **Render** (or Railway)
3. Deploy the Express backend to Render with `MONGODB_URI` set as an environment variable
4. Deploy the React frontend to Netlify with `VITE_API_URL` pointing to your Render backend
5. Test the deployed app end-to-end (load projects, submit contact form)
6. Add a `/api/health` endpoint and set up a cron-job to prevent spin-down
7. (Bonus) Add `render.yaml` to your repo for Infrastructure as Code

<details>
<summary>Solution — CRON Job Setup (cron-job.org)</summary>

1. Go to [cron-job.org](https://cron-job.org) and create a free account
2. Click **Create Cronjob**
3. **URL:** `https://portfolio-api.onrender.com/api/health`
4. **Interval:** Every 10 minutes
5. Save — Render will stay warm and respond instantly to users
</details>

<details>
<summary>Solution — Common Deployment Issues</summary>

| Issue | Cause | Fix |
|---|---|---|
| Blank page on frontend | Wrong publish directory | Set to `client/dist` (or `dist`) |
| API calls returning 404 | `VITE_API_URL` not set | Add env var in Netlify dashboard |
| MongoDB connection refused | IP not whitelisted | Add `0.0.0.0/0` in Atlas Network Access |
| CORS error in browser | Missing origin in CORS config | Add frontend URL to `cors({ origin: [...] })` |
| Spin-down delay | Free Render plan | Add cron-job or upgrade |
</details>

## Summary

- Deploy **backend** to **Render** as a Web Service with environment variables
- Deploy **frontend** to **Netlify** as a static site with `VITE_API_URL` configured
- Never commit `.env` — use the platform's environment variable dashboard
- Free tiers may spin down after inactivity — use a health-check cron-job
- Verify end-to-end: frontend loads → API calls succeed → database stores data

## Further Reading

- [Render Node.js Deployment Guide](https://render.com/docs/deploy-node-express-app)
- [Netlify Deploy from Git](https://docs.netlify.com/site-deploys/create-deploys/)
- [MongoDB Atlas — IP Whitelist](https://www.mongodb.com/docs/atlas/security/ip-access-list/)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
