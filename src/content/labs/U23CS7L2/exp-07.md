---
title: "React.js: Re-build the portfolio as a React app with functional components, props, useState, and useEffect"
experimentNo: 7
subjectCode: U23CS7L2
---

## Aim

To rebuild the portfolio as a React application using functional components, props, and hooks such as useState and useEffect.

## Introduction

React is a declarative, component-based JavaScript library for building user interfaces. Instead of manually manipulating the DOM, you describe what the UI should look like for any given state, and React handles the updates efficiently. In this experiment you will rebuild a personal portfolio site using **functional components**, **JSX**, **props**, **useState**, and **useEffect**.

## Prerequisites

- Node.js (v16+) installed
- Basic JavaScript (ES6+): arrow functions, destructuring, modules
- Familiarity with HTML/CSS
- A terminal or command prompt

## Setting Up a React Project

The two most common ways to scaffold a React app are **Create React App** (CRA) and **Vite**. Vite is significantly faster and the modern recommended approach.

```bash
# Using Vite
npm create vite@latest portfolio -- --template react
cd portfolio
npm install
npm run dev
```

```bash
# Using Create React App (slower)
npx create-react-app portfolio
cd portfolio
npm start
```

> **Tip:** Prefer Vite for new projects. It uses native ES modules during development and produces smaller builds.

## Functional Components & JSX

A functional component is a plain JavaScript function that returns JSX — a syntax extension that looks like HTML but compiles to `React.createElement` calls.

```jsx
function Greeting() {
  return <h1>Hello, World!</h1>;
}
```

JSX rules:
- Use `className` instead of `class`
- Self-closing tags must end with `/>` (e.g. `<img />`)
- JavaScript expressions go inside `{}`
- Components must start with a capital letter

```jsx
function PortfolioHeader() {
  const name = "Jane Doe";
  return (
    <header>
      <h1>{name}</h1>
      <p>Full-Stack Developer</p>
    </header>
  );
}
```

## Props

Props (short for "properties") let you pass data from a parent component to a child component. They are read-only.

```jsx
function ProjectCard({ title, description, techStack }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>Tech: {techStack.join(", ")}</p>
    </div>
  );
}

function App() {
  return (
    <ProjectCard
      title="Portfolio Site"
      description="A React-based portfolio"
      techStack={["React", "CSS"]}
    />
  );
}
```

## useState Hook

`useState` adds state to functional components. It returns a pair: the current value and a setter function.

```jsx
import { useState } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={theme}>
      <button onClick={toggleTheme}>Switch to {theme === "light" ? "Dark" : "Light"} Mode</button>
    </div>
  );
}
```

### Project List with State

```jsx
import { useState } from "react";

const initialProjects = [
  { id: 1, title: "E-Commerce App", tech: "React, Node" },
  { id: 2, title: "Chat Application", tech: "React, Socket.io" },
];

function ProjectList() {
  const [projects, setProjects] = useState(initialProjects);

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: `Project ${projects.length + 1}`,
      tech: "React, Express",
    };
    setProjects([...projects, newProject]);
  };

  return (
    <div>
      <button onClick={addProject}>Add Project</button>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>{p.title} — {p.tech}</li>
        ))}
      </ul>
    </div>
  );
}
```

> **Important:** Always use the updater function form `setProjects(prev => [...prev, new])` when the new state depends on the previous state, especially inside closures.

## useEffect Hook

`useEffect` lets you perform side effects — data fetching, subscriptions, DOM manipulation. It replaces `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` from class components.

```jsx
import { useState, useEffect } from "react";

function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/octocat/repos")
      .then((res) => res.json())
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []); // empty dependency array = run once on mount

  if (loading) return <p>Loading repos...</p>;

  return (
    <ul>
      {repos.slice(0, 5).map((repo) => (
        <li key={repo.id}>
          <a href={repo.html_url}>{repo.name}</a>
        </li>
      ))}
    </ul>
  );
}
```

| Dependency Array | Behaviour |
|---|---|
| `useEffect(fn)` | Runs after every render |
| `useEffect(fn, [])` | Runs once on mount (like `componentDidMount`) |
| `useEffect(fn, [x])` | Runs when `x` changes (like `componentDidUpdate`) |
| `useEffect(() => fn, [])` | Cleanup `fn` runs on unmount (like `componentWillUnmount`) |

## Conditional Rendering

```jsx
function UserStatus({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <p>Welcome back!</p> : <button>Sign In</button>}
    </div>
  );
}
```

## List Rendering with Keys

When rendering lists, provide a **unique `key`** prop so React can track each element across re-renders efficiently.

```jsx
const skills = ["JavaScript", "React", "Node.js"];

function SkillsList() {
  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}
```

> **Warning:** Using the array index as a key is safe only when the list is static and never reordered. Prefer a stable ID (`id`, `slug`) otherwise.

## Component Tree Structure

Your portfolio component tree should look something like:

```
App
├── PortfolioHeader (props: name, tagline)
├── ThemeToggle (useState)
├── ProjectList
│   └── ProjectCard (props: title, description, techStack) × N
├── GitHubRepos (useEffect)
└── ContactForm (useState)
```

## Step-by-Step Exercise

1. Scaffold a new React project with Vite
2. Create a `PortfolioHeader` component that accepts `name` and `tagline` as props
3. Build a `ProjectList` component with `useState` — hardcode three projects, each with `id`, `title`, `tech`
4. Render a `ProjectCard` for each project using `.map()` with `key={project.id}`
5. Add a `ThemeToggle` button that switches between `light` and `dark` class on the root element
6. Use `useEffect` to fetch at least 5 repos from the GitHub API and display them as links
7. Add conditional rendering: show a loading spinner while repos are being fetched

<details>
<summary>Solution (App.jsx)</summary>

```jsx
import { useState, useEffect } from "react";
import PortfolioHeader from "./components/PortfolioHeader";
import ProjectList from "./components/ProjectList";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

const initialProjects = [
  { id: 1, title: "E-Commerce App", tech: "React, Node.js, Stripe" },
  { id: 2, title: "Chat App", tech: "React, Socket.io, Express" },
  { id: 3, title: "Weather Dashboard", tech: "React, OpenWeather API" },
];

function App() {
  const [theme, setTheme] = useState("light");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/octocat/repos?sort=updated&per_page=5")
      .then((r) => r.json())
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className={theme}>
      <PortfolioHeader name="Jane Doe" tagline="Full-Stack Developer" />
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <ProjectList projects={initialProjects} />
      <hr />
      <h2>GitHub Repos</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank">{r.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
```
</details>

## Summary

- React uses a **component-based** architecture
- **Functional components** are plain functions that return JSX
- **Props** pass data from parent to child (read-only)
- **useState** manages component-local state
- **useEffect** handles side effects like data fetching
- Always provide a unique **key** when rendering lists

## Further Reading

- [React Official Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Using the Effect Hook](https://react.dev/reference/react/useEffect)
