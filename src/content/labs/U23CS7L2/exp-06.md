---
title: "Fetch API: Get live data (e.g. GitHub user stats) and render it on the portfolio using async/await"
experimentNo: 6
subjectCode: U23CS7L2
---

## Aim

To fetch live data from a public API using the Fetch API and async/await, and render it on the portfolio page.

## Introduction

Modern web applications frequently consume data from third-party APIs. The
`fetch()` API provides a native way to make HTTP requests in JavaScript, and
`async/await` offers clean, readable syntax for working with asynchronous
operations. In this experiment you will build a GitHub profile viewer that
takes a username, fetches data from the GitHub REST API, and renders it on
your portfolio page.

## Prerequisites

- The portfolio page from previous experiments
- A GitHub account (to test with your own username)
- Basic understanding of objects and functions (Experiment 3)
- Developer Tools → Network tab to inspect API calls

## The `fetch()` API

`fetch()` returns a **Promise** that resolves to a `Response` object. You must
call `.json()` to extract the JSON body.

```javascript
// Basic fetch (Promise chain style)
fetch("https://api.github.com/users/janedoe")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Request failed:", error));
```

### Using `async/await`

`async/await` is syntactic sugar over Promises — it makes asynchronous code
read like synchronous code.

```javascript
async function getUserData(username) {
    try {
        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Fetch failed:", error.message);
        throw error; // re-throw so the caller can handle it
    }
}
```

> **Always check `response.ok`** before calling `.json()`. The `fetch()`
> promise only rejects on network errors, not on 4xx or 5xx status codes.

## GitHub API Endpoints

| Endpoint                            | Returns                      |
|-------------------------------------|------------------------------|
| `GET /users/{username}`             | Public profile info          |
| `GET /users/{username}/repos`       | All public repos (paginated) |
| `GET /users/{username}/followers`   | Follower list                |

### Sample Response from `/users/octocat`

```json
{
    "login": "octocat",
    "name": "The Octocat",
    "avatar_url": "https://avatars.githubusercontent.com/u/583231?v=4",
    "bio": "GitHub mascot",
    "public_repos": 8,
    "followers": 9000,
    "following": 9,
    "html_url": "https://github.com/octocat",
    "location": "San Francisco"
}
```

## Building the GitHub Section in HTML

```html
<section id="github">
    <h2>GitHub Profile</h2>
    <div>
        <input type="text" id="github-username" placeholder="Enter GitHub username" value="octocat" />
        <button id="fetch-github-btn">Fetch Profile</button>
    </div>
    <div id="github-profile">
        <!-- Rendered profile data goes here -->
    </div>
    <div id="github-repos">
        <!-- Rendered repo list goes here -->
    </div>
    <p id="github-error" style="color: red;"></p>
</section>
```

## Rendering Profile Data

```javascript
function renderProfile(data) {
    const container = document.querySelector("#github-profile");
    container.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem; margin: 1rem 0;">
            <img src="${data.avatar_url}" alt="${data.login}" width="80" style="border-radius: 50%;" />
            <div>
                <h3>${data.name || data.login}</h3>
                <p>${data.bio || "No bio available"}</p>
                <p>
                    <strong>Followers:</strong> ${data.followers} &middot;
                    <strong>Following:</strong> ${data.following} &middot;
                    <strong>Public Repos:</strong> ${data.public_repos}
                </p>
                <a href="${data.html_url}" target="_blank">View on GitHub &rarr;</a>
            </div>
        </div>
    `;
}
```

## Rendering Repositories

```javascript
function renderRepos(repos) {
    const container = document.querySelector("#github-repos");
    // Sort by star count descending, take top 5
    const topRepos = repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);

    container.innerHTML = `
        <h3>Top Repositories</h3>
        <ul style="list-style: none; padding: 0;">
            ${topRepos.map((repo) => `
                <li style="border: 1px solid #ddd; padding: 0.75rem; margin: 0.5rem 0; border-radius: 4px;">
                    <a href="${repo.html_url}" target="_blank" style="font-weight: bold;">
                        ${repo.name}
                    </a>
                    <p>${repo.description || "No description"}</p>
                    <small>⭐ ${repo.stargazers_count} &middot; 🍴 ${repo.forks_count} &middot; ${repo.language || "N/A"}</small>
                </li>
            `).join("")}
        </ul>
    `;
}
```

## Full Fetch with Error Handling

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#fetch-github-btn");
    const input = document.querySelector("#github-username");
    const errorEl = document.querySelector("#github-error");

    async function fetchGitHubProfile(username) {
        if (!username.trim()) {
            throw new Error("Please enter a GitHub username.");
        }

        const profileRes = await fetch(
            `https://api.github.com/users/${username}`
        );
        if (!profileRes.ok) {
            if (profileRes.status === 404) {
                throw new Error(`User "${username}" not found.`);
            }
            throw new Error(`HTTP ${profileRes.status}`);
        }

        const profile = await profileRes.json();

        const reposRes = await fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
        );
        if (!reposRes.ok) {
            throw new Error(`Failed to fetch repos: HTTP ${reposRes.status}`);
        }

        const repos = await reposRes.json();

        return { profile, repos };
    }

    btn.addEventListener("click", async () => {
        const username = input.value.trim();
        errorEl.textContent = "";
        document.querySelector("#github-profile").innerHTML = "<p>Loading...</p>";
        document.querySelector("#github-repos").innerHTML = "";

        try {
            const { profile, repos } = await fetchGitHubProfile(username);
            renderProfile(profile);
            renderRepos(repos);
        } catch (err) {
            errorEl.textContent = err.message;
            document.querySelector("#github-profile").innerHTML = "";
        }
    });
});
```

> **API Rate Limiting:** Unauthenticated GitHub API requests are limited to 60
> per hour per IP. If you hit the limit, the API returns `403` with a clear
> error message. For development, it may be enough — just avoid rapid reloads.

## Step-by-Step Exercise

1. Add a "GitHub Profile" `<section>` to your portfolio with a text input, a
   "Fetch Profile" button, an empty `#github-profile` div, an empty
   `#github-repos` div, and an empty `#github-error` paragraph.
2. Write an `async` function `fetchGitHubProfile(username)` that:
   - Fetches the user profile from `https://api.github.com/users/{username}`
   - Fetches the user's repos from
     `https://api.github.com/users/{username}/repos`
   - Throws an error if either `response.ok` is false
3. Write a `renderProfile()` function that displays the avatar, name, bio,
   follower count, and a link to the GitHub profile.
4. Write a `renderRepos()` function that shows the top 5 repos sorted by star
   count, each with name, description, language, stars, and forks.
5. Wire everything up on button click using `async/await` and `try/catch`.
6. Show a "Loading..." message while data is being fetched.
7. Display error messages in the `#github-error` paragraph on failure.
8. **Bonus:** Add a `finally` block that logs "Fetch attempt finished" to the
   console.

<details>
<summary>Sample Solution — Complete GitHub Section</summary>

```html
<section id="github">
    <h2>GitHub Profile</h2>
    <div>
        <input type="text" id="github-username" placeholder="e.g. octocat" />
        <button id="fetch-github-btn">Fetch Profile</button>
    </div>
    <div id="github-profile"></div>
    <div id="github-repos"></div>
    <p id="github-error" style="color: red;"></p>
</section>
```

```javascript
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#fetch-github-btn");
    const input = document.querySelector("#github-username");
    const errorEl = document.querySelector("#github-error");

    function renderProfile(data) {
        const container = document.querySelector("#github-profile");
        container.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; margin: 1rem 0;">
                <img src="${data.avatar_url}" alt="${data.login}"
                     width="80" style="border-radius: 50%;" />
                <div>
                    <h3 style="margin: 0;">${data.name || data.login}</h3>
                    <p>${data.bio || "No bio available"}</p>
                    <p>
                        <strong>Followers:</strong> ${data.followers} &middot;
                        <strong>Following:</strong> ${data.following} &middot;
                        <strong>Repos:</strong> ${data.public_repos}
                    </p>
                    <a href="${data.html_url}" target="_blank">View on GitHub &rarr;</a>
                </div>
            </div>
        `;
    }

    function renderRepos(repos) {
        const container = document.querySelector("#github-repos");
        const top = repos
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 5);

        container.innerHTML = `
            <h3>Top Repositories</h3>
            <ul style="list-style: none; padding: 0;">
                ${top.map(r => `
                    <li style="border:1px solid #ddd; padding:0.75rem; margin:0.5rem 0; border-radius:4px;">
                        <a href="${r.html_url}" target="_blank" style="font-weight:bold;">${r.name}</a>
                        <p>${r.description || "No description"}</p>
                        <small>⭐ ${r.stargazers_count} &middot; 🍴 ${r.forks_count} &middot; ${r.language || "N/A"}</small>
                    </li>
                `).join("")}
            </ul>
        `;
    }

    async function fetchGitHubProfile(username) {
        if (!username.trim()) {
            throw new Error("Please enter a GitHub username.");
        }
        const profileRes = await fetch(
            `https://api.github.com/users/${username}`
        );
        if (!profileRes.ok) {
            if (profileRes.status === 404) {
                throw new Error(`User "${username}" not found.`);
            }
            throw new Error(`HTTP ${profileRes.status}`);
        }
        const profile = await profileRes.json();

        const reposRes = await fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
        );
        if (!reposRes.ok) {
            throw new Error(`Failed to fetch repos: HTTP ${reposRes.status}`);
        }
        const repos = await reposRes.json();
        return { profile, repos };
    }

    btn.addEventListener("click", async () => {
        const username = input.value.trim();
        errorEl.textContent = "";
        document.querySelector("#github-profile").innerHTML =
            "<p>Loading...</p>";
        document.querySelector("#github-repos").innerHTML = "";

        try {
            const { profile, repos } = await fetchGitHubProfile(username);
            renderProfile(profile);
            renderRepos(repos);
        } catch (err) {
            errorEl.textContent = err.message;
            document.querySelector("#github-profile").innerHTML = "";
        } finally {
            console.log("Fetch attempt finished");
        }
    });
});
```
</details>

## Summary

You have learned how to make HTTP requests with the `fetch()` API, handle
responses using `async/await`, parse JSON, and render live data from the
GitHub REST API into your portfolio. Error handling with `response.ok` checks
and `try/catch` ensures the UI degrades gracefully when something goes wrong.

## Further Reading

- [MDN: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN: async/await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
- [Public APIs List](https://github.com/public-apis/public-apis)
