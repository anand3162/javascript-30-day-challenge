# Day 25: Persistent To-Do List

A to-do list that remembers your tasks after the page is refreshed or closed, using the browser's localStorage. Builds on the Day 15 to-do list.

## Features

- Add, complete, and delete tasks
- Tasks are saved automatically on every change
- Clear All button to remove every task
- Shows when the list was last updated

## Concepts Practiced

- Saving and reading data with `localStorage`
- Converting data with `JSON.stringify()` and `JSON.parse()`
- Keeping the array, the page, and storage in sync with one `render()` function
- Event delegation using `data-index`
- Formatting dates with `toLocaleString()`

## How to Run

Open `index.html` with the Live Server extension in VS Code.

## What I Learned

localStorage only stores strings, so the array has to be converted to a string before saving and back to an array when loading. The list is loaded once when the page opens and saved on every change.