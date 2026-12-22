# Day 21: Simulated Loading Sequence

A small web page that simulates a three-step loading process (connecting, authenticating, loading the dashboard) when the user clicks **Start**. Each step updates a status message and a progress percentage, then waits a random amount of time before the next step begins.

## How It Works

- `connect(callback)` shows "Connecting..." at 0%, waits, then calls `callback`.
- `authenticate(callback)` shows "Authenticating..." at 33%, waits, then calls `callback`.
- `loadDashboard(callback)` shows "Loading Dashboard..." at 66%, waits, then calls `callback`.
- Clicking **Start** chains the three functions so each one begins only after the previous one finishes, then shows "Ready!" at 100%.
- Each step's delay is randomized between 500 ms and 2000 ms.

## Concepts Practiced

- Asynchronous JavaScript and the event loop
- `setTimeout` for simulated delays
- Callbacks and chaining async steps
- Randomizing values with `Math.random()`
- DOM updates with `textContent`
- Click events with `addEventListener`

## How to Run

Open `index.html` with the Live Server extension and click **Start**.