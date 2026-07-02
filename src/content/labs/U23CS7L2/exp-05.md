---
title: "Validate the Contact form from Exp 01 using regex patterns; implement try-catch exception handling"
experimentNo: 5
subjectCode: U23CS7L2
---

## Aim

To validate the contact form using regex patterns and implement error handling with try-catch blocks.

## Introduction

Client-side form validation gives the user immediate feedback before data is
sent to a server. Regular expressions (regex) provide powerful pattern matching
for validating emails, phone numbers, URLs, and more. Combined with
`try/catch/finally` for exception handling, you can build robust forms that
gracefully handle unexpected input or runtime errors.

## Prerequisites

- The contact form from `portfolio.html` (Experiment 1)
- Basic familiarity with JavaScript strings and functions (Experiment 3)
- A browser console for testing regex patterns

## Regular Expressions in JavaScript

A regex is a pattern wrapped in `/slashes/` or created with `new RegExp()`.

```javascript
// Literal syntax (preferred)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Constructor syntax (useful for dynamic patterns)
const pattern = "^[a-zA-Z]+$";
const nameRegex = new RegExp(pattern);
```

### Common Regex Patterns

| Pattern                | Validates                      | Example Match       |
|------------------------|--------------------------------|----------------------|
| `/^[a-zA-Z ]{2,50}$/` | Name (letters + spaces)        | `Jane Doe`          |
| `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | Email address   | `jane@example.com` |
| `/^\d{10}$/`          | 10-digit phone number          | `9876543210`        |
| `/^https?:\/\/.+/`    | HTTP or HTTPS URL              | `https://example.com` |
| `/^[a-zA-Z0-9_]+$/`   | Username (alphanumeric + underscore) | `jane_doe`   |

```javascript
const testEmail = "jane@example.com";
const isValid = emailRegex.test(testEmail);
console.log(isValid); // true

const invalidEmail = "jane@example";
console.log(emailRegex.test(invalidEmail)); // false
```

> **Tip:** Use `regex.test(string)` to get a `true`/`false` result. Use
> `string.match(regex)` if you need the matched substrings.

## Building a Validation Function

```javascript
function validateForm(name, email, message) {
    const errors = [];

    // Name: 2-50 alphabetic characters including spaces
    const nameRegex = /^[a-zA-Z ]{2,50}$/;
    if (!nameRegex.test(name)) {
        errors.push("Name must be 2-50 letters only.");
    }

    // Email: basic pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    // Message: at least 10 characters
    if (message.trim().length < 10) {
        errors.push("Message must be at least 10 characters.");
    }

    return errors; // empty array = valid
}
```

## Displaying Errors in the DOM

Add a `<div id="form-errors">` element after the form and populate it with
error messages:

```javascript
function showErrors(errors) {
    const errorContainer = document.querySelector("#form-errors");
    if (!errorContainer) return;

    errorContainer.innerHTML = ""; // clear previous

    if (errors.length === 0) {
        errorContainer.style.display = "none";
        return;
    }

    errorContainer.style.display = "block";
    const ul = document.createElement("ul");
    errors.forEach((msg) => {
        const li = document.createElement("li");
        li.textContent = msg;
        li.style.color = "red";
        ul.appendChild(li);
    });
    errorContainer.appendChild(ul);
}
```

## `try / catch / finally`

Exception handling prevents runtime errors from crashing your script.

```javascript
try {
    // Code that might throw an error
    const result = riskyOperation();
    console.log(result);
} catch (error) {
    // Runs if an error was thrown
    console.error("An error occurred:", error.message);
} finally {
    // Always runs — cleanup code goes here
    console.log("Validation attempt finished.");
}
```

> **Common use cases:** parsing JSON (`JSON.parse`), calling external APIs,
> accessing properties that might be `null` or `undefined`.

```javascript
try {
    const json = '{"name": "Jane"}';
    const user = JSON.parse(json);
    console.log(user.name); // Jane

    const badJson = '{invalid}';
    JSON.parse(badJson); // throws SyntaxError
} catch (err) {
    console.error("JSON parse failed:", err.message);
}
```

## Connecting the Submit Handler

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#contact-form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.querySelector("#name").value;
        const email = form.querySelector("#email").value;
        const message = form.querySelector("#message").value;

        try {
            const errors = validateForm(name, email, message);

            if (errors.length === 0) {
                console.log("Form is valid — ready to send.");
                // In a real app: fetch() to a server
                form.reset();
                showErrors([]);
            } else {
                showErrors(errors);
            }
        } catch (error) {
            console.error("Unexpected validation error:", error);
            showErrors(["Something went wrong. Please try again."]);
        }
    });
});
```

## Valid and Invalid Examples

| Field     | Valid Example           | Invalid Example         | Reason                 |
|-----------|-------------------------|-------------------------|------------------------|
| Name      | `Jane Doe`              | `J`                     | Too short (< 2 chars)  |
| Name      | `Alice`                 | `Alice123`              | Contains digits        |
| Email     | `alice@example.com`     | `alice@example`         | Missing TLD            |
| Email     | `user@sub.domain.com`   | `@example.com`          | Missing local part     |
| Phone     | `9876543210`            | `123-456`               | Not 10 digits          |
| URL       | `https://github.com/janedoe` | `ftp://bad`        | Not http/https         |

## Step-by-Step Exercise

1. Add a `<div id="form-errors">` to your contact form section.
2. Write a `validateForm()` function that checks:
   - Name: alphabetic + spaces, 2-50 characters
   - Email: valid email format using regex
   - Phone: optional field, but if provided must be exactly 10 digits
   - Message: at least 10 characters
3. On form submit, call `validateForm()` inside a `try` block.
4. If there are errors, display them as a red `<ul>` inside `#form-errors`.
5. If no errors, log "Form submitted successfully" and reset the form.
6. Add a `finally` block that logs "Validation completed" to the console.
7. Intentionally break the `JSON.parse` call with bad JSON in the `try` block
   and verify that `catch` handles it gracefully.

<details>
<summary>Sample Solution — Complete Validation</summary>

```html
<!-- Add this inside the <section id="contact"> -->
<div id="form-errors" style="color: red; display: none;"></div>
```

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#contact-form");

    function validateForm(name, email, phone, message) {
        const errors = [];

        const nameRegex = /^[a-zA-Z ]{2,50}$/;
        if (!nameRegex.test(name)) {
            errors.push("Name must be 2-50 letters only.");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push("Please enter a valid email address.");
        }

        if (phone && phone.trim() !== "") {
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phone.trim())) {
                errors.push("Phone must be exactly 10 digits.");
            }
        }

        if (message.trim().length < 10) {
            errors.push("Message must be at least 10 characters.");
        }

        return errors;
    }

    function showErrors(errors) {
        const container = document.querySelector("#form-errors");
        if (!container) return;
        container.innerHTML = "";

        if (errors.length === 0) {
            container.style.display = "none";
            return;
        }

        container.style.display = "block";
        const ul = document.createElement("ul");
        errors.forEach((msg) => {
            const li = document.createElement("li");
            li.textContent = msg;
            ul.appendChild(li);
        });
        container.appendChild(ul);
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.querySelector("#name").value;
        const email = form.querySelector("#email").value;
        const phone = form.querySelector("#phone")
            ? form.querySelector("#phone").value
            : "";
        const message = form.querySelector("#message").value;

        try {
            // Optionally test JSON.parse with bad data:
            // JSON.parse("{bad}");

            const errors = validateForm(name, email, phone, message);

            if (errors.length === 0) {
                console.log("Form submitted successfully");
                form.reset();
                showErrors([]);
            } else {
                showErrors(errors);
            }
        } catch (error) {
            console.error("Unexpected error:", error.message);
            showErrors(["Something went wrong. Please try again."]);
        } finally {
            console.log("Validation completed");
        }
    });
});
```
</details>

## Summary

You have implemented client-side form validation using regex patterns for name,
email, and phone fields. Error messages are displayed dynamically in the DOM.
The `try/catch/finally` pattern ensures that runtime errors (e.g. malformed
JSON) are caught and reported without breaking the user experience.

## Further Reading

- [MDN: Regular Expressions Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)
- [MDN: try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN: Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [Regex101: Test Regex Patterns Online](https://regex101.com/)
