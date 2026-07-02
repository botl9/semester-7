---
title: "HTML: Building a Personal Portfolio Page with HTML using necessary tags — image, form, table for skills and ratings"
experimentNo: 1
subjectCode: U23CS7L2
---

## Aim

To build a personal portfolio page using HTML with essential tags including images, forms, and tables for displaying skills and ratings.

## Introduction

HTML (HyperText Markup Language) is the backbone of every web page. It uses
tags to structure content into headings, paragraphs, lists, tables, forms,
images, and links. A personal portfolio page is a perfect project to learn
these building blocks because it demands many of the most common HTML elements.

## Prerequisites

- A text editor (VS Code, Sublime, or any code editor)
- A web browser (Chrome, Firefox, or Edge)
- Basic familiarity with file extensions (`.html`)

## Basic HTML Structure

Every HTML document begins with a `<!DOCTYPE html>` declaration followed by the
`<html>`, `<head>`, and `<body>` tags:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Portfolio</title>
</head>
<body>
    <!-- All visible content goes here -->
</body>
</html>
```

> **Tip:** Always include `lang="en"` on the `<html>` tag for accessibility and
> SEO. The `<meta charset="UTF-8">` ensures special characters display correctly.

## Headings and Text

HTML provides six heading levels (`<h1>` through `<h6>`) and the `<p>` tag for
paragraphs. Use exactly one `<h1>` per page for the main title.

```html
<h1>Jane Doe</h1>
<h2>Web Developer &amp; Designer</h2>
<p>I build accessible, responsive websites for real people.</p>
```

## Images and Links

The `<img>` tag is self-closing and **requires** the `alt` attribute for
accessibility. The `<a>` tag creates hyperlinks.

```html
<img src="profile.jpg" alt="Jane Doe headshot" width="200" />
<a href="https://github.com/janedoe" target="_blank">GitHub Profile</a>
```

> **Important:** Always describe the image content in `alt`. Screen readers
> rely on it, and it improves SEO.

## Lists — Ordered and Unordered

Use `<ul>` for bullet lists and `<ol>` for numbered lists. List items use `<li>`.

```html
<h3>Skills</h3>
<ul>
    <li>HTML5 &amp; CSS3</li>
    <li>JavaScript (ES6+)</li>
    <li>React &amp; Next.js</li>
</ul>

<h3>Education</h3>
<ol>
    <li>B.Tech in Computer Science — 2026</li>
    <li>Higher Secondary — 2022</li>
</ol>
```

## Tables — Skills and Ratings

Tables use `<table>`, `<thead>`, `<tbody>`, `<tr>` (row), `<th>` (header cell),
and `<td>` (data cell). Use `colspan` to merge columns and `rowspan` to merge
rows.

```html
<table border="1">
    <thead>
        <tr>
            <th>Skill</th>
            <th>Category</th>
            <th>Rating (out of 5)</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>HTML</td>
            <td>Frontend</td>
            <td>5</td>
        </tr>
        <tr>
            <td>CSS</td>
            <td>Frontend</td>
            <td>4</td>
        </tr>
        <tr>
            <td>JavaScript</td>
            <td>Frontend</td>
            <td>4</td>
        </tr>
        <tr>
            <td>Python</td>
            <td>Backend</td>
            <td>3</td>
        </tr>
    </tbody>
</table>
```

## Forms — Contact Section

Forms collect user input. Essential input types include `text`, `email`,
`submit`, and `textarea`. Always pair inputs with `<label>` tags for
accessibility.

```html
<form action="#" method="post">
    <div>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required />
    </div>
    <div>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required />
    </div>
    <div>
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="5" cols="30" required></textarea>
    </div>
    <button type="submit">Send Message</button>
</form>
```

| Input Type   | Purpose          | HTML Attribute                        |
|--------------|------------------|---------------------------------------|
| `text`       | Single-line text | `type="text"`                         |
| `email`      | Email address    | `type="email"` (triggers validation)  |
| `textarea`   | Multi-line text  | `<textarea rows cols>`                |
| `submit`     | Submit button    | `type="submit"`                       |
| `password`   | Masked input     | `type="password"`                     |

## Semantic Tags — `section` and `article`

Semantic elements describe the meaning of their content:

- `<header>` — introductory content (logo, nav, heading)
- `<nav>` — navigation links
- `<main>` — primary page content
- `<section>` — thematic grouping of content
- `<article>` — self-contained composition
- `<footer>` — closing info (copyright, links)

```html
<header>
    <h1>Jane Doe</h1>
    <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
    </nav>
</header>

<main>
    <section id="about">
        <h2>About Me</h2>
        <p>I am a web developer passionate about clean, semantic code.</p>
    </section>

    <section id="skills">
        <h2>Skills &amp; Ratings</h2>
        <!-- table goes here -->
    </section>

    <section id="projects">
        <h2>Projects</h2>
        <article>
            <h3>Project One</h3>
            <p>Description of the project.</p>
        </article>
        <article>
            <h3>Project Two</h3>
            <p>Description of the project.</p>
        </article>
    </section>

    <section id="contact">
        <h2>Contact Me</h2>
        <!-- form goes here -->
    </section>
</main>

<footer>
    <p>&copy; 2026 Jane Doe</p>
</footer>
```

> **Tip:** Using semantic tags improves accessibility and helps search engines
> understand your page structure. Avoid wrapping everything in `<div>`.

## Step-by-Step Exercise

1. Create a complete HTML file named `portfolio.html` with the full document
   structure (`<!DOCTYPE html>` through `</html>`).
2. Add a `<header>` with your name as an `<h1>` and a navigation bar linking
   to at least three sections.
3. Create an "About Me" `<section>` with a paragraph and an image of yourself
   (use a placeholder like `https://via.placeholder.com/150`).
4. Add a "Skills" `<section>` containing an unordered list and a `<table>` that
   lists at least 4 skills with categories and ratings.
5. Use `colspan="2"` in the table to add a footer row that spans two columns.
6. Add a "Projects" `<section>` with two `<article>` elements, each containing
   an `<h3>`, a `<p>`, and a link to the project.
7. Add a "Contact" `<section>` with a `<form>` that includes text, email, and
   textarea inputs plus a submit button.
8. Add a `<footer>` with copyright text and links to GitHub and LinkedIn.
9. Use `<details>` in your "Education" section to show/hide additional info.

<details>
<summary>Sample Solution — Complete Portfolio HTML</summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Portfolio</title>
</head>
<body>
    <header>
        <h1>Jane Doe</h1>
        <nav>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>

    <main>
        <section id="about">
            <h2>About Me</h2>
            <img src="https://via.placeholder.com/150" alt="Jane Doe placeholder" />
            <p>I am a web developer with a passion for building clean, semantic HTML pages.</p>
        </section>

        <section id="skills">
            <h2>Skills &amp; Ratings</h2>
            <h3>Programming Languages</h3>
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>Python</li>
            </ul>
            <table border="1">
                <thead>
                    <tr>
                        <th>Skill</th>
                        <th>Category</th>
                        <th>Rating</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>HTML</td><td>Frontend</td><td>5</td></tr>
                    <tr><td>CSS</td><td>Frontend</td><td>4</td></tr>
                    <tr><td>JavaScript</td><td>Frontend</td><td>4</td></tr>
                    <tr><td>Python</td><td>Backend</td><td>3</td></tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="2">Average Rating</td>
                        <td>4.0</td>
                    </tr>
                </tfoot>
            </table>
        </section>

        <section id="projects">
            <h2>Projects</h2>
            <article>
                <h3>Portfolio Website</h3>
                <p>This very page — built with semantic HTML5.</p>
                <a href="#">View Project</a>
            </article>
            <article>
                <h3>To-Do App</h3>
                <p>A JavaScript-based task manager with local storage.</p>
                <a href="#">View Project</a>
            </article>
        </section>

        <section id="contact">
            <h2>Contact Me</h2>
            <form action="#" method="post">
                <div>
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div>
                    <label for="message">Message:</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Jane Doe</p>
        <p>
            <a href="https://github.com/janedoe" target="_blank">GitHub</a> |
            <a href="https://linkedin.com/in/janedoe" target="_blank">LinkedIn</a>
        </p>
    </footer>
</body>
</html>
```
</details>

## Summary

You have built a complete personal portfolio page using essential HTML tags:
document structure, headings, paragraphs, images, links, lists, tables with
colspan/rowspan, forms with various input types, and semantic sectioning
elements. This foundation prepares you to add styling with CSS in the next
experiment.

## Further Reading

- [MDN: HTML Elements Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN: HTML Forms Guide](https://developer.mozilla.org/en-US/docs/Learn/Forms)
- [W3Schools: HTML Tables](https://www.w3schools.com/html/html_tables.asp)
