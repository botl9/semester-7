---
title: "Node.js: Install Node.js, understand the event loop, create a basic HTTP server, use core modules"
experimentNo: 8
subjectCode: U23CS7L2
---

## Aim

To install Node.js, understand the event loop, create a basic HTTP server, and use core modules like fs and path.

## Introduction

Node.js is a JavaScript runtime built on Chrome's V8 engine that allows you to run JavaScript on the server. Its asynchronous, event-driven architecture (the **event loop**) makes it ideal for I/O-heavy applications like web servers, APIs, and file-processing tools. In this experiment you will install Node.js, understand the event loop, and build a static file server using core modules.

## Prerequisites

- A terminal or command prompt
- Basic JavaScript knowledge
- No prior server-side experience required

## Installing Node.js

Download the LTS installer from [nodejs.org](https://nodejs.org) or use a version manager:

```bash
node --version   # v18.x or higher
npm --version    # comes with Node.js
```

> **Tip:** Use `nvm` (Node Version Manager) to switch between Node versions easily: `nvm install 20 && nvm use 20`.

## The Event Loop

Node.js is single-threaded but non-blocking. Instead of waiting for I/O operations to complete, it delegates them to the system kernel (via libuv) and continues executing other code. When the operation finishes, a callback is placed in the **event queue** and processed on the next tick.

```
   ┌──────────────┐
   │   timers     │  ← setTimeout, setInterval
   └──────┬───────┘
   ┌──────┴───────┐
   │  I/O callbacks│  ← fs, network responses
   └──────┬───────┘
   ┌──────┴───────┐
   │  idle/prepare │
   └──────┬───────┘
   ┌──────┴───────┐
   │   poll       │  ← retrieve new I/O events
   └──────┬───────┘
   ┌──────┴───────┐
   │   check      │  ← setImmediate
   └──────┬───────┘
   ┌──────┴───────┐
   │ close callbacks│
   └──────────────┘
   │  loop repeats │
```

```javascript
console.log("Start");

setTimeout(() => console.log("Timeout"), 0);
setImmediate(() => console.log("Immediate"));
process.nextTick(() => console.log("NextTick"));

console.log("End");
// Output: Start → End → NextTick → Timeout/Immediate
```

> **Note:** `process.nextTick` runs before the next event loop phase. Use it sparingly; it can starve the I/O phase.

## The http Module

The `http` module lets you create an HTTP server without any external libraries.

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!\n");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
```

| `req` Object | `res` Object |
|---|---|
| `req.method` — HTTP method (GET, POST, etc.) | `res.writeHead(statusCode, headers)` |
| `req.url` — request path | `res.write(data)` |
| `req.headers` — request headers object | `res.end(data?)` — signals response is complete |

## The fs Module (File System)

Read and write files asynchronously (preferred) or synchronously.

```javascript
const fs = require("fs");
const path = require("path");

// Asynchronous read
fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error:", err);
    return;
  }
  console.log(data);
});

// Asynchronous write
fs.writeFile("output.txt", "Hello, Node!", "utf8", (err) => {
  if (err) console.error(err);
  else console.log("File written");
});
```

> **Best Practice:** Always use the async versions (`fs.readFile`, `fs.writeFile`) in a server context. Sync versions (`fs.readFileSync`) block the event loop.

## The path Module

The `path` module provides utilities for working with file and directory paths.

```javascript
const path = require("path");

console.log(path.join("users", "docs", "file.txt"));
// users/docs/file.txt (platform-safe separators)

console.log(path.extname("index.html"));
// .html

console.log(path.basename("/foo/bar/baz.txt"));
// baz.txt

console.log(path.resolve("src", "..", "public"));
// /absolute/path/to/public
```

## process.argv and npm init

Access command-line arguments:

```javascript
// node server.js 3000
const port = process.argv[2] || 3000;
console.log(`Starting on port ${port}`);
```

Initialize a project with `package.json`:

```bash
npm init -y   # creates package.json with defaults
```

```json
{
  "name": "portfolio-server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  }
}
```

## Building a Static File Server

Combine all the modules above to serve HTML, CSS, JS, and images from a `public/` directory:

```javascript
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.argv[2] || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  let filePath = path.join(PUBLIC_DIR, req.url === "/" ? "index.html" : req.url);
  const ext = path.extname(filePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 — Not Found</h1>");
      } else {
        res.writeHead(500, { "Content-Type": "text/html" });
        res.end("<h1>500 — Internal Server Error</h1>");
      }
      return;
    }
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
```

| HTTP Status Code | Meaning |
|---|---|
| `200` | OK — request succeeded |
| `301` | Moved Permanently (redirect) |
| `404` | Not Found |
| `500` | Internal Server Error |

## Step-by-Step Exercise

1. Check Node.js and npm versions (`node --version`, `npm --version`)
2. Initialize a new project with `npm init -y`
3. Create a `public/` folder with an `index.html` file
4. Write a static file server (as shown above) that serves files from `public/`
5. Add a route at `/api/time` that returns the current time as JSON
6. Add `process.nextTick` and `setTimeout` logs at the top of your server file and observe the order
7. Test by visiting `http://localhost:3000` in a browser and accessing `http://localhost:3000/api/time`

<details>
<summary>Solution — server.js with JSON route</summary>

```javascript
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.argv[2] || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
};

const server = http.createServer((req, res) => {
  // API route
  if (req.url === "/api/time" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ time: new Date().toISOString() }));
    return;
  }

  // Static file serving
  let filePath = path.join(PUBLIC_DIR, req.url === "/" ? "index.html" : req.url);
  const ext = path.extname(filePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 Not Found</h1>");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
```
</details>

## Summary

- Node.js enables server-side JavaScript via the V8 engine
- The **event loop** allows non-blocking I/O by deferring callbacks
- `http.createServer` builds a web server from scratch
- `fs` reads/writes files; `path` handles paths safely
- `npm init` creates a `package.json` for dependency management

## Further Reading

- [Node.js Official Docs](https://nodejs.org/en/docs/)
- [The Node.js Event Loop Guide](https://nodejs.org/en/guides/event-loop-timers-and-nexttick/)
- [Understanding process.nextTick](https://nodejs.org/en/guides/event-loop-timers-and-nexttick/#process-nexttick)
