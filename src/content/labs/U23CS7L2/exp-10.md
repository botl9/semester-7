---
title: "MongoDB & Mongoose: Connect the Express API to MongoDB Atlas; perform full CRUD on Projects and Contact collections"
experimentNo: 10
subjectCode: U23CS7L2
---

## Aim

To connect the Express API to MongoDB Atlas using Mongoose and perform full CRUD operations on Projects and Contact collections.

## Introduction

MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents. Mongoose is an ODM (Object Data Modelling) library for Node.js that provides schema validation, query building, and model abstraction. In this experiment you will connect the Express API from Experiment 9 to a cloud MongoDB Atlas database and perform full CRUD operations.

## Prerequisites

- Completed Experiment 9 (Express API)
- A MongoDB Atlas account (free tier)
- Basic understanding of database concepts

## MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and sign up for a free account
2. Create a **Shared** (free M0) cluster
3. Under **Security → Database Access**, add a database user with password
4. Under **Security → Network Access**, add `0.0.0.0/0` to allow connections from anywhere (or your specific IP)
5. Click **Connect → Drivers** and copy the connection string:

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

> **Important:** Never hardcode your connection string. Always use environment variables.

## Installing Mongoose

```bash
npm install mongoose dotenv
```

## Environment Variables with dotenv

Create a `.env` file in the project root:

```env
PORT=3001
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

Create `.gitignore` and add `.env` so secrets are never committed:

```bash
echo ".env" >> .gitignore
```

Load the environment variables in `server.js`:

```javascript
require("dotenv").config();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;
```

> **Tip:** If using a local MongoDB instance, your URI would be `mongodb://localhost:27017/portfolio`.

## Connecting to MongoDB

```javascript
const mongoose = require("mongoose");

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));
```

| Connection Option | Description |
|---|---|
| `mongoose.connect(uri)` | Basic connection |
| `mongoose.connect(uri, { dbName: "myapp" })` | Specify database name |
| `mongoose.connection.readyState` | 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting |

## Mongoose Schemas & Models

A **schema** defines the structure and validation rules for documents. A **model** is a compiled constructor based on the schema.

### Project Schema

```javascript
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    tech: { type: [String], default: [] },
    link: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
```

### Contact Schema

```javascript
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, match: /.+@.+\..+/ },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
```

| Schema Type | Description |
|---|---|
| `String` | Text |
| `Number` | Numeric value |
| `Boolean` | `true` / `false` |
| `Date` | Date object |
| `[String]` | Array of strings |
| `mongoose.Schema.Types.ObjectId` | Reference to another document |

> **Note:** `{ timestamps: true }` automatically adds `createdAt` and `updatedAt` fields.

## CRUD Operations with Mongoose

### Create

```javascript
const Project = require("./models/Project");

app.post("/api/projects", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
```

### Read All

```javascript
app.get("/api/projects", async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});
```

### Read One

```javascript
app.get("/api/projects/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});
```

> **Important:** Mongoose IDs are strings (ObjectId). The `:id` parameter from the URL is passed as-is to `findById`.

### Update

```javascript
app.put("/api/projects/:id", async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,        // return the updated document
    runValidators: true, // run schema validation on update
  });
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});
```

### Delete

```javascript
app.delete("/api/projects/:id", async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ error: "Not found" });
  res.status(204).send();
});
```

| Method | Mongoose Method | Return Value |
|---|---|---|
| Create | `Model.create(data)` | Created document |
| Read all | `Model.find(query)` | Array of documents |
| Read one | `Model.findById(id)` | Single document or `null` |
| Update | `Model.findByIdAndUpdate(id, data, opts)` | Updated document or `null` |
| Delete | `Model.findByIdAndDelete(id)` | Deleted document or `null` |

## Connecting It All — server.js

```javascript
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");

const Project = require("./models/Project");
const Contact = require("./models/Contact");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Database connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// ── Project Routes ──
app.get("/api/projects", async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

app.get("/api/projects/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});

app.post("/api/projects", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/projects/:id", async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ error: "Not found" });
  res.json(project);
});

app.delete("/api/projects/:id", async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ error: "Not found" });
  res.status(204).send();
});

// ── Contact Routes ──
app.post("/api/contact", async (req, res) => {
  try {
    const entry = await Contact.create(req.body);
    res.status(201).json(entry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/contact", async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.json(messages);
});

app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
```

## Step-by-Step Exercise

1. Set up a free MongoDB Atlas cluster and copy the connection string
2. Create a `.env` file with `MONGODB_URI` and `PORT`
3. Install `mongoose` and `dotenv`
4. Create `models/Project.js` with title (required), description, tech (array of strings), and timestamps
5. Create `models/Contact.js` with name (required), email (required, validated), message (required), and timestamps
6. Connect to MongoDB using `mongoose.connect()`
7. Refactor the Express routes from Experiment 9 to use Mongoose CRUD methods
8. Test each endpoint — create a project, fetch all, fetch by ID, update, delete
9. Verify data appears in the MongoDB Atlas cluster under **Collections**

<details>
<summary>Solution — Models Directory Layout</summary>

```
models/
├── Project.js
└── Contact.js
```

**models/Project.js:**
```javascript
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    tech: [String],
    link: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
```

**models/Contact.js:**
```javascript
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
```
</details>

## Summary

- **MongoDB Atlas** provides a free cloud database
- **Mongoose** schemas define document structure with validation
- `mongoose.connect()` establishes the connection
- Mongoose CRUD methods (`create`, `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`) replace in-memory array operations
- Use **dotenv** + `.env` to manage secrets

## Further Reading

- [Mongoose Official Docs](https://mongoosejs.com/docs/guide.html)
- [MongoDB Atlas — Getting Started](https://www.mongodb.com/docs/atlas/getting-started/)
- [dotenv npm Package](https://www.npmjs.com/package/dotenv)
