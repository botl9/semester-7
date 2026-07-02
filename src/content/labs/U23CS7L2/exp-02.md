---
title: "CSS: Styling the Portfolio with CSS — Box Model, Flexbox & Project Gallery using Grid; responsive with media queries"
experimentNo: 2
subjectCode: U23CS7L2
---

## Aim

To style the portfolio page using CSS with the box model, Flexbox, CSS Grid for a project gallery, and media queries for responsive design.

## Introduction

CSS (Cascading Style Sheets) controls the visual presentation of HTML. In this
experiment you will style the portfolio from Experiment 1 using the CSS box
model, Flexbox for layout, CSS Grid for the project gallery, and media queries
to make it responsive on mobile devices.

## Prerequisites

- The `portfolio.html` file from Experiment 1
- A browser with DevTools (F12)
- Understanding of basic CSS syntax: `selector { property: value; }`

## Three Ways to Add CSS

| Method       | Syntax                                  | Best For               |
|--------------|-----------------------------------------|------------------------|
| Inline       | `style="color: red;"` on an element     | Quick one-off styles   |
| Internal     | `<style>` in `<head>`                   | Single-page demos      |
| External     | `<link rel="stylesheet" href="style.css">` | Professional projects  |

> **Best practice:** Use an external stylesheet. It keeps markup clean and
> allows the browser to cache the CSS file across page loads.

```html
<!-- In index.html, inside <head> -->
<link rel="stylesheet" href="style.css" />
```

## Selectors — Class, ID, and Element

```css
/* Element selector — targets every <p> */
p {
    line-height: 1.6;
}

/* Class selector — targets any element with class="nav-link" */
.nav-link {
    color: #007acc;
    text-decoration: none;
}

/* ID selector — targets the element with id="about" */
#about {
    background-color: #f5f5f5;
    padding: 2rem;
}
```

## The Box Model

Every HTML element is a rectangular box: **content** → **padding** → **border** → **margin**.

```css
.card {
    width: 300px;
    padding: 16px;         /* space inside the border */
    border: 2px solid #ccc; /* visible edge */
    margin: 12px;          /* space outside the border */
}
```

$$
\text{Total width} = \text{content} + \text{padding-left} + \text{padding-right}
+ \text{border-left} + \text{border-right} + \text{margin-left} + \text{margin-right}
$$

> **Tip:** Add `box-sizing: border-box;` to include padding and border in the
> element's total width — it makes layouts much easier to reason about.

## Flexbox — Navigation and Layout

Flexbox is ideal for one-dimensional layouts (rows or columns).

```css
nav {
    display: flex;
    justify-content: center;   /* center items horizontally */
    gap: 1.5rem;               /* space between items */
    background-color: #222;
    padding: 1rem;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
}

.about-container {
    display: flex;
    align-items: center;       /* vertically center */
    gap: 2rem;
    flex-wrap: wrap;           /* wrap on small screens */
}
```

| Property            | Values                              | Effect                    |
|---------------------|-------------------------------------|---------------------------|
| `display`           | `flex`, `inline-flex`               | Enables flexbox           |
| `justify-content`   | `flex-start`, `center`, `space-between`, `space-around`, `space-evenly` | Main-axis alignment |
| `align-items`       | `flex-start`, `center`, `stretch`   | Cross-axis alignment      |
| `flex-wrap`         | `nowrap`, `wrap`                     | Multi-line behaviour      |
| `gap`               | length (e.g. `1rem`)                | Space between items       |

## CSS Grid — Project Gallery

Grid handles two-dimensional layouts (rows and columns simultaneously).

```css
.projects-gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    padding: 1rem 0;
}

.project-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    background: white;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}
```

| Property                | Example Value               | Purpose                     |
|-------------------------|-----------------------------|-----------------------------|
| `grid-template-columns` | `repeat(3, 1fr)`            | Defines column widths       |
| `repeat(auto-fit, ...)` | `repeat(auto-fit, minmax(250px, 1fr))` | Responsive columns |
| `gap`                   | `1.5rem`                    | Gutters between cells       |

## Typography and Colors

```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
    background-color: #fafafa;
    margin: 0;
    padding: 0;
}

h1 {
    font-size: 2.5rem;
    color: #222;
    text-align: center;
}

h2 {
    color: #007acc;
    border-bottom: 2px solid #007acc;
    padding-bottom: 0.5rem;
}
```

## Responsive Design with Media Queries

Media queries apply styles conditionally based on viewport width.

```css
/* Tablets and below */
@media (max-width: 768px) {
    nav {
        flex-direction: column;
        align-items: center;
    }

    .about-container {
        flex-direction: column;
        text-align: center;
    }

    h1 {
        font-size: 2rem;
    }
}

/* Phones */
@media (max-width: 480px) {
    .projects-gallery {
        grid-template-columns: 1fr;
    }

    h1 {
        font-size: 1.5rem;
    }
}
```

> **Tip:** Design for a desktop screen first (max-width queries), then add
> breakpoints where the layout breaks. Common breakpoints are 768px (tablet)
> and 480px (phone).

## Animations and Transitions

```css
/* Smooth hover transition on buttons */
button {
    background-color: #007acc;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s ease;
}

button:hover {
    background-color: #005f99;
    transform: scale(1.05);
}

/* Keyframe animation — fade in on page load */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}

section {
    animation: fadeIn 0.6s ease forwards;
}
```

## Step-by-Step Exercise

1. Create `style.css` and link it in `portfolio.html`.
2. Add a reset or set `margin: 0; padding: 0;` on the body.
3. Use Flexbox to create a centered horizontal navigation bar.
4. Use Flexbox for the "About Me" section — side-by-side image and text.
5. Replace the plain project list with a CSS Grid gallery using
   `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));`.
6. Add a hover effect on project cards (lift and shadow).
7. Add two media queries — at 768px and 480px — to stack the nav and the
   about section vertically, and switch the gallery to one column.
8. Apply `box-sizing: border-box` globally.
9. Add a smooth fade-in animation on all `<section>` elements.
10. Use `transition` on the submit button for a hover colour change.

<details>
<summary>Sample Solution — style.css</summary>

```css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
    background-color: #fafafa;
    line-height: 1.6;
    padding: 0 1rem;
}

/* Header & Navigation */
header {
    background-color: #222;
    padding: 1rem 0;
}

nav {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
    transition: color 0.2s;
}

nav a:hover {
    color: #007acc;
}

/* Sections */
section {
    max-width: 960px;
    margin: 2rem auto;
    padding: 1rem;
    animation: fadeIn 0.6s ease forwards;
}

/* About */
.about-container {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
}

.about-container img {
    border-radius: 8px;
}

/* Skills Table */
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
}

th, td {
    border: 1px solid #ccc;
    padding: 0.5rem;
    text-align: left;
}

th {
    background-color: #007acc;
    color: white;
}

/* Project Gallery Grid */
.projects-gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    padding: 1rem 0;
}

.project-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    background: white;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* Buttons */
button {
    background-color: #007acc;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s ease;
}

button:hover {
    background-color: #005f99;
    transform: scale(1.05);
}

/* Animations */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}

/* Responsive */
@media (max-width: 768px) {
    nav {
        flex-direction: column;
        align-items: center;
    }

    nav a {
        padding: 0.25rem 0;
    }

    .about-container {
        flex-direction: column;
        text-align: center;
    }
}

@media (max-width: 480px) {
    .projects-gallery {
        grid-template-columns: 1fr;
    }

    body {
        padding: 0 0.5rem;
    }
}
```
</details>

## Summary

You have learned how to style a complete HTML page using external CSS, the box
model, Flexbox for navigation and layout, CSS Grid for responsive project
cards, media queries for mobile adaptation, and basic transitions/animations
for interactivity.

## Further Reading

- [MDN: CSS Box Model](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model)
- [MDN: Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout)
- [MDN: CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [CSS Tricks: A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
