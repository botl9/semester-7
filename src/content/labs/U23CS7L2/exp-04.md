---
title: "Bring the portfolio to life: dynamically add/remove project cards, change themes, respond to user events"
experimentNo: 4
subjectCode: U23CS7L2
---

## Aim

To add interactivity to the portfolio by dynamically managing project cards, toggling themes, and handling user events.

## Introduction

The Document Object Model (DOM) is a programming interface that represents an
HTML document as a tree of objects. JavaScript can traverse, modify, and react
to this tree — adding or removing elements, changing styles, and listening for
user interactions. This experiment turns your static portfolio into an
interactive single-page application.

## Prerequisites

- `portfolio.html` and `style.css` from Experiments 1 and 2
- A basic `<script>` tag placed before the closing `</body>`
- Familiarity with JavaScript variables, functions, and arrays (Experiment 3)

## Selecting DOM Elements

```javascript
// By ID
const header = document.getElementById("header");

// By CSS selector (returns first match)
const firstCard = document.querySelector(".project-card");

// By CSS selector (returns NodeList — like an array)
const allCards = document.querySelectorAll(".project-card");

// By class name (HTMLCollection)
const cards = document.getElementsByClassName("project-card");
```

> **Tip:** Prefer `querySelector` and `querySelectorAll` — they accept any CSS
> selector and are more versatile than the older methods.

## Creating and Removing Elements

```javascript
// Create a new element
const newCard = document.createElement("article");
newCard.classList.add("project-card");

// Set content
newCard.innerHTML = `
    <h3>New Project</h3>
    <p>Dynamically added project card.</p>
    <a href="#">View Details</a>
`;

// Append to the DOM
const gallery = document.querySelector(".projects-gallery");
gallery.appendChild(newCard);

// Remove an element
newCard.remove();              // Modern way
// gallery.removeChild(newCard);  // Older way
```

### Common DOM Methods

| Method                            | Purpose                           |
|-----------------------------------|-----------------------------------|
| `document.createElement(tag)`     | Create a new element              |
| `parent.appendChild(child)`       | Add child as last child           |
| `parent.prepend(child)`           | Add child as first child          |
| `parent.removeChild(child)`       | Remove child (older API)          |
| `element.remove()`                | Remove element (modern)           |
| `element.cloneNode(true)`         | Deep-clone an element             |

## Event Listeners

Events are user actions — clicks, form submissions, key presses, page loads.

```javascript
// Click event
document.querySelector("#add-project-btn").addEventListener("click", () => {
    console.log("Button clicked!");
});

// Form submit
document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();  // stop page reload
    console.log("Form submitted!");
});

// Run when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    console.log("The page has fully loaded");
});
```

| Event              | Fires When                            |
|--------------------|---------------------------------------|
| `click`            | Element is clicked                    |
| `submit`           | A form is submitted                   |
| `DOMContentLoaded` | HTML is fully parsed (no images yet)  |
| `load`             | Page + all assets are loaded          |
| `input`            | Value of `<input>` or `<textarea>` changes |
| `keydown`          | A key is pressed                      |

> **Always call `event.preventDefault()`** in a form's submit handler if you
> want to handle the data in JavaScript without a page reload.

## Theme Switching (Dark / Light)

Use `classList.toggle()` to add or remove a class on the `<body>`, then define
alternate styles in CSS.

```javascript
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});
```

```css
/* style.css — add these rules */
body.dark-theme {
    background-color: #1e1e1e;
    color: #e0e0e0;
}

body.dark-theme header {
    background-color: #111;
}

body.dark-theme .project-card {
    background-color: #2a2a2a;
    border-color: #444;
}

body.dark-theme a {
    color: #66b0ff;
}
```

## Persisting Theme with `localStorage`

`localStorage` stores key-value pairs that survive page reloads.

```javascript
// On page load — restore theme
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }
});

// On toggle — save preference
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
```

| Method                          | Description                        |
|---------------------------------|------------------------------------|
| `localStorage.setItem(key, val)`| Store a string value               |
| `localStorage.getItem(key)`    | Retrieve a string value (or `null`)|
| `localStorage.removeItem(key)` | Remove a key-value pair            |
| `localStorage.clear()`         | Remove everything                  |

> **Data persists** across tabs and browser restarts. Values are always
> strings — use `JSON.stringify` / `JSON.parse` for objects and arrays.

## Adding and Removing Project Cards Dynamically

```html
<!-- In portfolio.html -->
<section id="projects">
    <h2>Projects</h2>
    <div>
        <input type="text" id="project-title" placeholder="Project title" />
        <button id="add-project-btn">Add Project</button>
    </div>
    <div class="projects-gallery">
        <!-- Existing project cards -->
    </div>
</section>
```

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.querySelector("#add-project-btn");
    const titleInput = document.querySelector("#project-title");
    const gallery = document.querySelector(".projects-gallery");

    addBtn.addEventListener("click", () => {
        const title = titleInput.value.trim();
        if (title === "") return;

        const card = document.createElement("article");
        card.classList.add("project-card");
        card.innerHTML = `
            <h3>${title}</h3>
            <p>Added on ${new Date().toLocaleDateString()}</p>
            <button class="delete-btn">Remove</button>
        `;

        // Remove button inside each card
        card.querySelector(".delete-btn").addEventListener("click", () => {
            card.remove();
        });

        gallery.appendChild(card);
        titleInput.value = "";
    });
});
```

## Step-by-Step Exercise

1. Add a "Theme" button with `id="theme-toggle"` to your page's header
   (e.g. inside `<nav>`).
2. Write JavaScript that toggles the `dark-theme` class on `<body>` when
   this button is clicked.
3. Persist the theme choice in `localStorage` so it survives a page reload.
4. Add a text input and an "Add Project" button above your project gallery.
5. When "Add Project" is clicked, create a new project card with the typed
   title and append it to `projects-gallery`.
6. Each new card should include a "Remove" button that deletes just that card.
7. Attach a `submit` event listener to your contact form that logs the form
   data to the console and calls `event.preventDefault()`.
8. Make the theme toggle button text change to "Light Mode" / "Dark Mode"
   depending on the current state.

<details>
<summary>Sample Solution — script.js</summary>

```javascript
document.addEventListener("DOMContentLoaded", () => {

    // === THEME TOGGLE ===
    const themeToggle = document.querySelector("#theme-toggle");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        if (themeToggle) themeToggle.textContent = "Light Mode";
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
        });
    }

    // === ADD / REMOVE PROJECT CARDS ===
    const addBtn = document.querySelector("#add-project-btn");
    const titleInput = document.querySelector("#project-title");
    const gallery = document.querySelector(".projects-gallery");

    if (addBtn && titleInput && gallery) {
        addBtn.addEventListener("click", () => {
            const title = titleInput.value.trim();
            if (title === "") return;

            const card = document.createElement("article");
            card.classList.add("project-card");
            card.innerHTML = `
                <h3>${title}</h3>
                <p>Added on ${new Date().toLocaleDateString()}</p>
                <button class="delete-btn" style="background:#c0392b;">Remove</button>
            `;

            card.querySelector(".delete-btn").addEventListener("click", () => {
                card.remove();
            });

            gallery.appendChild(card);
            titleInput.value = "";
        });
    }

    // === FORM SUBMIT ===
    const form = document.querySelector("#contact-form");
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = new FormData(form);
            console.log("Form submitted with:");
            for (const [key, value] of data.entries()) {
                console.log(`  ${key}: ${value}`);
            }
        });
    }
});
```
</details>

## Summary

You have added interactive features to your portfolio: DOM selection and
manipulation, dynamic creation and removal of elements, event listeners for
clicks and form submissions, CSS class toggling for dark/light themes, and
`localStorage` for persistent preferences. These patterns are the foundation
of every modern web application.

## Further Reading

- [MDN: Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
- [MDN: EventTarget.addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [MDN: Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
