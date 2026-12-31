# Day 22: Random User Card Generator

A small web page that simulates fetching random user profiles. Clicking **Generate User** loads three users at once and displays each one as a card. Roughly 20% of individual requests fail on purpose to simulate a network error, in which case a friendly error message is shown instead.

## How It Works

- `generateRandomUser()` returns a Promise that, after an 800 ms delay, resolves with a random `{ name, age, city }` object, or rejects with an error about 20% of the time.
- Clicking the button runs three `generateRandomUser()` calls in parallel with `Promise.all()`.
- `.then()` renders one card per user, `.catch()` displays the error message if any request fails, and `.finally()` re-enables the button.
- The button is disabled while loading to prevent overlapping requests.

## Concepts Practiced

- Creating Promises with `resolve` and `reject`
- Consuming Promises with `.then()`, `.catch()`, and `.finally()`
- Running tasks in parallel with `Promise.all()`
- Simulated async delays with `setTimeout`
- Random values with `Math.random()` and `Math.floor()`
- Rendering HTML with template literals and `innerHTML`

## How to Run

Open `index.html` with the Live Server extension and click **Generate User**.