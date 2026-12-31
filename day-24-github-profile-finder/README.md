# Day 24: GitHub Profile Finder

A small web page that looks up any GitHub user by username and displays their profile as a card. Data is fetched live from the public GitHub REST API.

## How It Works

- The user types a username and submits the form.
- An `async` submit handler calls `fetch()` on `https://api.github.com/users/{username}` and awaits the response.
- If `response.ok` is false (for example, a 404 for a user that doesn't exist), an error is thrown and shown on the page with its status code.
- On success, the JSON is parsed and the card shows the avatar, name (falling back to the username), bio (falling back to "No bio"), public repo count, and a link to the profile.
- The search button is disabled while a request is in progress and re-enabled in `finally`. Empty searches are ignored.

## Concepts Practiced

- Fetching data from a real API with `fetch()`
- `async`/`await` with `try`/`catch`/`finally`
- Checking `response.ok` and `response.status`
- Parsing JSON with `response.json()`
- Fallback values with the nullish coalescing operator (`??`)
- Form submit events and `event.preventDefault()`
- Rendering HTML with template literals and `innerHTML`

## How to Run

Open `index.html` with the Live Server extension, enter a GitHub username, and click **Search**.