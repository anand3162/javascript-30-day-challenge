/*
 * Day 21: Simulated Loading Sequence
 *
 * Simulates a three-step loading process (connect, authenticate,
 * load dashboard) using setTimeout and callbacks. Each step updates
 * the status text and progress percentage on the page, waits a random
 * 500–2000 ms, then starts the next step. Triggered by the Start button.
 */

const statusElement = document.getElementById("status");
const statusBar= document.getElementById("status-bar");
const startButton = document.getElementById("start-btn");

function connect(callback) {
  statusElement.textContent = "Connecting...";
  statusBar.textContent = "0%";
  setTimeout(() => {
    callback();
  }, 500 + Math.random() * 1500);
}

function authenticate(callback) {
  statusElement.textContent = "Authenticating...";
  statusBar.textContent = "33%";
  setTimeout(() => {
    callback();
  }, 500 + Math.random() * 1500);
}

function loadDashboard(callback) {
  statusElement.textContent = "Loading Dashboard...";
  statusBar.textContent = "66%";
  setTimeout(() => {
    callback();
  }, 500 + Math.random() * 1500);
}

startButton.addEventListener("click", () => {
  connect(() => {
    authenticate(() => {
      loadDashboard(() => {
        statusElement.textContent = "Ready!";
        statusBar.textContent = "100%"; 
      });
    });
  });
});
