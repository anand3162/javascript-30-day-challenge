# Day 23: Quote Generator

A small web page that displays a random programming quote each time the user clicks **New Quote**. The quote is loaded from a simulated async source that resolves after a short delay, and fails about 10% of the time to simulate a network error.

## How It Works

- `getRandomQuote()` returns a Promise that, after 700 ms, resolves with a random quote object (`text` and `author`), or rejects with an error about 10% of the time.
- `showNewQuote()` is an `async` function that shows a loading message, then uses `await` inside a `try`/`catch`/`finally` block to wait for the quote.
- On success, the quote and its author are displayed. On failure, a friendly error message is shown instead.
- The button is disabled while loading and re-enabled in `finally`, preventing duplicate requests.

## Concepts Practiced

- `async` functions and `await`
- Error handling with `try`/`catch`/`finally`
- Creating Promises with `resolve` and `reject`
- Simulated async delays with `setTimeout`
- Loading and error states in the DOM
- Click events with `addEventListener`

## How to Run

Open `index.html` with the Live Server extension and click **New Quote**.