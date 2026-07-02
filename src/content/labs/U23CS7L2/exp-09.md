---
title: "Express.js: Build a RESTful API that serves portfolio data (projects, messages) and handles Contact-form submissions"
experimentNo: 9
subjectCode: U23CS7L2
---

## Aim

To build a RESTful API using Express.js that serves portfolio data and handles contact form submissions.

## Introduction

Express.js is a minimal, unopinionated web framework for Node.js. It simplifies routing, middleware integration, request handling, and response formatting. You will build a **RESTful API** for a portfolio that serves projects and handles contact-form submissions using standard HTTP methods and status codes.

## Prerequisites

- Node.js installed (v16+)
- Completed Experiment 8 (basic Node.js server)
- Understanding of HTTP methods (GET, POST, PUT, DELETE)
- Familiarity with JSON

## Setting Up Express

```bash
mkdir portfolio-api && cd portfolio-api
npm init -y
npm install express
```

Create `server.js`:

```javascript
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
  res.send("Portfolio API is running");
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
```

Run with `node server.js`.

> **Tip:** Install `nodemon` as a dev dependency (`npm i -D nodemon`) and add a `"dev": "nodemon server.js"` script to automatically restart on file changes.

## RESTful API Design Principles

A RESTful API organises resources under logical URLs and uses HTTP methods to perform operations.

| HTTP Method | Operation | Example Endpoint | Status Code |
|---|---|---|---|
| `GET` | Read / list | `GET /api/projects` | 200 OK |
| `GET` | Read one | `GET /api/projects/123` | 200 OK |
| `POST` | Create | `POST /api/projects` | 201 Created |
| `PUT` | Replace | `PUT /api/projects/123` | 200 OK |
| `DELETE` | Remove | `DELETE /api/projects/123` | 204 No Content |

## Routing

Express routes map a method + path to a handler function.

```javascript
const projects = [
  { id: 1, title: "E-Commerce App", tech: "React, Node" },
  { id: 2, title: "Chat App", tech: "React, Socket.io" },
];

// GET all projects
app.get("/api/projects", (req, res) => {
  res.json(projects);
});

// GET single project by ID
app.get("/api/projects/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const project = projects.find((p) => p.id === id);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});
```

### Route Parameters (`req.params`)

```javascript
// /api/projects/42  →  req.params.id = "42"
app.get("/api/projects/:id", (req, res) => {
  console.log(req.params.id); // string — parse as needed
});
```

### Query Parameters (`req.query`)

```javascript
// /api/projects?tech=React  →  req.query.tech = "React"
app.get("/api/projects", (req, res) => {
  const { tech } = req.query;
  const filtered = tech
    ? projects.filter((p) => p.tech.includes(tech))
    : projects;
  res.json(filtered);
});
```

## Request Body (`req.body`) and JSON Middleware

Express needs the `express.json()` middleware to parse JSON request bodies.

```javascript
app.use(express.json());

let messages = [];

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  };
  messages.push(newMessage);

  res.status(201).json(newMessage);
});
```

| Status Code | Meaning |
|---|---|
| `200 OK` | Successful GET / PUT / DELETE |
| `201 Created` | Successful POST |
| `400 Bad Request` | Missing or invalid fields |
| `404 Not Found` | Resource does not exist |
| `500 Internal Server Error` | Server-side failure |

## Middleware

Middleware functions execute in the order they are registered and have access to `req`, `res`, and `next`.

### Morgan (Logging)

```bash
npm install morgan
```

```javascript
const morgan = require("morgan");
app.use(morgan("dev")); // logs: GET /api/projects 200 2.345 ms
```

### CORS (Cross-Origin Resource Sharing)

```bash
npm install cors
```

```javascript
const cors = require("cors");
app.use(cors()); // allow all origins (development only)
```

> **Security Note:** In production, restrict CORS to your frontend domain: `app.use(cors({ origin: "https://your-app.com" }))`.

### Custom Middleware

```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} — ${new Date().toISOString()}`);
  next();
});
```

## Full Portfolio API Example

```javascript
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// In-memory data
let projects = [
  { id: 1, title: "E-Commerce App", description: "Full-stack store", tech: ["React", "Node"] },
  { id: 2, title: "Weather Dashboard", description: "Real-time weather", tech: ["React", "API"] },
];
let messages = [];

// ── Projects ──
app.get("/api/projects", (req, res) => res.json(projects));

app.get("/api/projects/:id", (req, res) => {
  const project = projects.find((p) => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});

app.post("/api/projects", (req, res) => {
  const { title, description, tech } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  const newProject = { id: Date.now(), title, description: description || "", tech: tech || [] };
  projects.push(newProject);
  res.status(201).json(newProject);
});

app.put("/api/projects/:id", (req, res) => {
  const idx = projects.findIndex((p) => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  projects[idx] = { ...projects[idx], ...req.body };
  res.json(projects[idx]);
});

app.delete("/api/projects/:id", (req, res) => {
  const idx = projects.findIndex((p) => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  projects.splice(idx, 1);
  res.status(204).send();
});

// ── Contact ──
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }
  const entry = { id: Date.now(), name, email, message, createdAt: new Date().toISOString() };
  messages.push(entry);
  res.status(201).json(entry);
});

app.get("/api/contact", (req, res) => res.json(messages));

app.listen(PORT, () => console.log(`Portfolio API on http://localhost:${PORT}`));
```

## Step-by-Step Exercise

1. Initialize a new Node project and install `express`, `cors`, and `morgan`
2. Create a GET `/api/projects` route that returns an array of project objects
3. Create a POST `/api/contact` route that validates `name`, `email`, and `message`, returns 400 if any are missing, and 201 with the saved object on success
4. Add a GET `/api/projects/:id` route that returns a single project or 404
5. Add a DELETE `/api/projects/:id` route that removes a project and returns 204
6. Test all endpoints using `curl` or a REST client (Postman / Insomnia)
7. Add morgan for request logging and cors for cross-origin access

<details>
<summary>Testing with curl</summary>

```bash
# List projects
curl http://localhost:3001/api/projects

# Get single project
curl http://localhost:3001/api/projects/1

# Create project
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -d '{"title":"New App","tech":["React"]}'

# Submit contact form
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","message":"Hello!"}'

# Delete project
curl -X DELETE http://localhost:3001/api/projects/1
```
</details>

## Summary

- Express simplifies Node.js routing with `app.get`, `app.post`, `app.put`, `app.delete`
- **Route parameters** (`:id`) capture URL segments; **query strings** (`?key=val`) filter results
- `express.json()` middleware parses request bodies
- **Morgan** logs requests; **CORS** enables cross-origin requests
- RESTful design uses meaningful endpoints and appropriate HTTP status codes

## Further Reading

- [Express.js Official Guide](https://expressjs.com/en/guide/routing.html)
- [RESTful API Design — Best Practices](https://restfulapi.net/)
- [HTTP Status Codes — MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
