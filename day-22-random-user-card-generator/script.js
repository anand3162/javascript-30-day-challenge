/*
 * Day 22: Random User Card Generator
 *
 * Simulates fetching random user profiles with Promises. Each request
 * resolves after 800 ms with a random name, age and city, or rejects
 * about 20% of the time. Three requests run in parallel with
 * Promise.all(); results render as cards, failures show an error, and
 * the button is disabled while loading.
 */

const generateBtn = document.querySelector("#generate-btn");
const cardContainer = document.querySelector("#card-container");

const names = ["Sora", "Mateo", "Iris", "Theo", "Nadia"];
const cities = ["Lisbon", "Tokyo", "Berlin", "Cairo", "Lima"];

function generateRandomUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Failed to load user."));
        return;
      }

      const name = names[Math.floor(Math.random() * names.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];

      const min = 18;
      const max = 60;
      const age = min + Math.floor(Math.random() * (max - min));

      resolve({ name, age, city });
    }, 800);
  });
}

generateBtn.addEventListener("click", () => {
  generateBtn.disabled = true;
  cardContainer.textContent = "Loading...";

  Promise.all([
    generateRandomUser(),
    generateRandomUser(),
    generateRandomUser(),
  ])
    .then((users) => {
      cardContainer.innerHTML = "";

      users.forEach((user) => {
        cardContainer.innerHTML += `
          <div class="card">
            <h2>${user.name}</h2>
            <p>Age: ${user.age}</p>
            <p>City: ${user.city}</p>
          </div>
        `;
      });
    })
    .catch((error) => {
      cardContainer.textContent = error.message;
    })
    .finally(() => {
      generateBtn.disabled = false;
    });
});

console.log("Random User Card Generator script loaded.");