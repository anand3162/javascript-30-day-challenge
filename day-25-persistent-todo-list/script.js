/**
 * Day 25 - Persistent To-Do List
 * Javascript 30 Day Challenge
 *
 * To-do app that saves tasks to localStorage so they survive a
 * page refresh. Supports adding, toggling, deleting, and clearing
 * all tasks, and shows when the list was last updated.
 */
const STORAGE_KEY = "day25_todos";
const UPDATED_KEY = "day25_last_updated";

function getStoredTodos() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = getStoredTodos();

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const clearAllBtn = document.querySelector("#clear-all-btn");
const lastUpdated = document.querySelector("#last-updated");

function saveTime() {
  const now = new Date().toLocaleString();
  localStorage.setItem(UPDATED_KEY, now);
}

function render() {
  saveTodos(todos);
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.dataset.index = index;
    li.textContent = todo.text;
    if (todo.done) li.classList.add("done");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.index = index;
    li.appendChild(deleteButton);
    list.appendChild(li);
  });

  const time = localStorage.getItem(UPDATED_KEY);
  lastUpdated.textContent = time ? "Last updated: " + time : "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = input.value.trim();
  if (task === "") return;
  todos.push({ text: task, done: false });
  saveTime();
  render();
  input.value = "";
});

list.addEventListener("click", (event) => {
  const index = Number(event.target.dataset.index);
  if (Number.isNaN(index)) return;

  if (event.target.tagName === "BUTTON") {
    todos.splice(index, 1);
  } else {
    todos[index].done = !todos[index].done;
  }
  saveTime();
  render();
});

clearAllBtn.addEventListener("click", () => {
  todos = [];
  saveTime();
  render();
});

render();