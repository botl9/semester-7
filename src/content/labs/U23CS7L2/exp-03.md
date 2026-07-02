---
title: "JavaScript basics — explore operators, control flow, arrays, functions and string manipulation"
experimentNo: 3
subjectCode: U23CS7L2
---

## Aim

To explore JavaScript fundamentals including operators, control flow, arrays, functions, and string manipulation.

## Introduction

JavaScript is the programming language of the web. It runs in the browser and
enables dynamic behaviour — responding to clicks, validating forms, updating
content, and fetching data. This experiment covers the core language features:
variables, operators, control flow, arrays, functions, and string manipulation.

## Prerequisites

- A browser with a console (F12 → Console tab)
- Basic understanding of programming concepts (variables, loops)
- `portfolio.html` from Experiment 1 (optional — load your own page to follow
  along in the console)

## Variables — `let` and `const`

Prefer `const` by default; use `let` only when you need to reassign.

```javascript
const name = "Jane Doe";   // cannot be reassigned
let age = 21;              // can be reassigned
age = 22;                  // OK

// Avoid var — it has confusing scoping rules
```

## Operators

### Arithmetic

| Operator | Meaning          | Example           |
|----------|------------------|--------------------|
| `+`      | Addition         | `5 + 3` → `8`     |
| `-`      | Subtraction      | `10 - 4` → `6`    |
| `*`      | Multiplication   | `3 * 4` → `12`    |
| `/`      | Division         | `15 / 4` → `3.75` |
| `%`      | Modulus          | `15 % 4` → `3`    |
| `**`     | Exponentiation   | `2 ** 3` → `8`    |

### Comparison

| Operator | Meaning                    |
|----------|----------------------------|
| `===`    | Strict equal (value + type)|
| `!==`    | Strict not equal           |
| `>` `<`  | Greater / less than        |
| `>=` `<=`| Greater-equal / less-equal |

> **Always use `===` and `!==`** instead of `==` / `!=`. The strict operators
> do not perform type coercion and avoid subtle bugs.

### Logical and Ternary

```javascript
const isStudent = true;
const hasPassed = false;

// Logical operators
console.log(isStudent && hasPassed);  // false
console.log(isStudent || hasPassed);  // true
console.log(!isStudent);              // false

// Ternary — inline if/else
const status = hasPassed ? "Graduated" : "Enrolled";
console.log(status);  // "Enrolled"
```

## Control Flow — `if/else` and `switch`

```javascript
const score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 75) {
    console.log("Grade: B");
} else if (score >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// Switch
const day = "Tuesday";
switch (day) {
    case "Monday":
        console.log("Start of week");
        break;
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
        console.log("Midweek");
        break;
    case "Friday":
        console.log("Almost weekend");
        break;
    default:
        console.log("Weekend!");
}
```

## Loops

### `for` loop

```javascript
for (let i = 0; i < 5; i++) {
    console.log(`Iteration ${i}`);
}
```

### `while` loop

```javascript
let count = 0;
while (count < 3) {
    console.log(count);
    count++;
}
```

### `forEach` (array method)

```javascript
const skills = ["HTML", "CSS", "JS"];
skills.forEach((skill, index) => {
    console.log(`${index + 1}: ${skill}`);
});
// Output:
// 1: HTML
// 2: CSS
// 3: JS
```

## Arrays and Their Methods

Arrays store ordered collections. Key methods:

```javascript
const projects = ["Portfolio", "To-Do App", "Weather App"];

// Add / remove at end
projects.push("Blog");          // ["Portfolio", "To-Do", "Weather", "Blog"]
const last = projects.pop();    // "Blog"

// Add / remove at beginning
projects.unshift("Landing Page");
const first = projects.shift(); // "Landing Page"

// Transform
const uppercased = projects.map(p => p.toUpperCase());
// ["PORTFOLIO", "TO-DO APP", "WEATHER APP"]

const short = projects.filter(p => p.length < 10);
// ["Portfolio", "To-Do App"]

const totalLength = projects.reduce((sum, p) => sum + p.length, 0);
// 28
```

| Method    | Returns            | Use Case                        |
|-----------|--------------------|----------------------------------|
| `push()`  | New length         | Append to end                   |
| `pop()`   | Removed element    | Remove from end                 |
| `map()`   | New array          | Transform every element         |
| `filter()`| New array          | Keep elements that pass a test  |
| `reduce()`| Single value       | Accumulate (sum, product, …)    |

## Functions

### Declaration vs Expression vs Arrow

```javascript
// Function declaration — hoisted
function greet(name) {
    return `Hello, ${name}!`;
}

// Function expression — not hoisted
const greetExpr = function(name) {
    return `Hello, ${name}!`;
};

// Arrow function — concise, no own `this`
const greetArrow = (name) => `Hello, ${name}!`;

console.log(greet("Jane"));      // Hello, Jane!
console.log(greetArrow("Jane")); // Hello, Jane!
```

> **Tip:** Arrow functions are great for short callbacks (like `map`, `filter`)
> but avoid them as methods in objects if you need access to `this`.

## Template Literals

Template literals use backticks and `${}` for interpolation:

```javascript
const firstName = "Jane";
const lastName = "Doe";
const fullName = `${firstName} ${lastName}`;
console.log(fullName);  // Jane Doe

// Multi-line strings
const bio = `
Name: ${fullName}
Role: Web Developer
Skills: HTML, CSS, JS
`;
```

## String Methods

```javascript
const text = "  JavaScript is awesome!  ";

console.log(text.trim());              // "JavaScript is awesome!"
console.log(text.includes("awesome")); // true
console.log(text.toUpperCase());       // "  JAVASCRIPT IS AWESOME!  "
console.log(text.toLowerCase());       // "  javascript is awesome!  "
console.log(text.split(" "));          // ["", "", "JavaScript", "is", "awesome!", "", ""]
console.log(text.replace("awesome", "powerful")); // "  JavaScript is powerful!  "
```

| Method          | Returns            | Description                    |
|-----------------|--------------------|--------------------------------|
| `trim()`        | string             | Remove whitespace from ends    |
| `split(sep)`    | array              | Split string by separator      |
| `includes(str)` | boolean            | Check substring presence       |
| `replace(a, b)` | string             | Replace first match `a` with `b` |
| `toUpperCase()` | string             | Convert to uppercase           |
| `toLowerCase()` | string             | Convert to lowercase           |

## Step-by-Step Exercise

1. Open the browser console on your portfolio page (F12 → Console).
2. Declare a `const` array of your 5 favourite technologies.
3. Use `map()` to create a new array where each item is wrapped in
   `<li>item</li>`.
4. Use `filter()` to keep only items with length >= 5.
5. Use `reduce()` to find the total character count of all items.
6. Write an arrow function `createProfile(name, skills)` that returns a
   template-literal string like:
   `"Jane knows HTML, CSS, JavaScript."`
7. Extract the domain from the email `"jane@example.com"` using `split()`.
8. Write a `for` loop that prints numbers 1 through 10, but uses a ternary
   to print "even" or "odd" next to each number.
9. Use `forEach` on your skills array to log each skill with its index.

<details>
<summary>Sample Solutions</summary>

```javascript
// 1. Array
const techs = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

// 2. map to <li>
const listItems = techs.map(t => `<li>${t}</li>`);
console.log(listItems);

// 3. filter
const longNames = techs.filter(t => t.length >= 5);
console.log(longNames);

// 4. reduce — total length
const totalChars = techs.reduce((sum, t) => sum + t.length, 0);
console.log(totalChars);

// 5. Arrow + template literal
const createProfile = (name, skills) =>
    `${name} knows ${skills.join(", ")}.`;
console.log(createProfile("Jane", techs));

// 6. Extract domain
const email = "jane@example.com";
const domain = email.split("@")[1];
console.log(domain);  // "example.com"

// 7. Loop with ternary
for (let i = 1; i <= 10; i++) {
    console.log(`${i} is ${i % 2 === 0 ? "even" : "odd"}`);
}

// 8. forEach
techs.forEach((t, i) => console.log(`${i}: ${t}`));
```
</details>

## Summary

You have explored JavaScript fundamentals: `let`/`const`, arithmetic and
comparison operators, `if/else` and `switch` control flow, `for` / `while` /
`forEach` loops, array manipulation with `map`, `filter`, and `reduce`,
function declaration styles, and string methods. These basics power every
interactive feature in modern web development.

## Further Reading

- [MDN: JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [MDN: Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [JavaScript.info: The Modern JavaScript Tutorial](https://javascript.info/)
