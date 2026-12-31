/*
 * Day 24: GitHub Profile Finder
 *
 * Looks up a GitHub user by username using the public GitHub REST API.
 * The form's async submit handler fetches the profile, checks
 * response.ok, parses the JSON, and renders the avatar, name, bio,
 * public repo count and profile link. Errors (such as a 404) are shown
 * on the page, and the search button is disabled while loading.
 */

const form = document.querySelector("#search-form");
const usernameInput = document.querySelector("#username-input");
const result = document.querySelector("#result");
const searchBtn = form.querySelector("button"); 

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (!username) return;
  searchBtn.disabled = true;
  result.textContent = "Loading...";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    result.innerHTML = `
  <img src="${data.avatar_url}" alt="Avatar" width="100">
  <h2>${data.name ?? data.login}</h2>
  <p>${data.bio ?? "No bio"}</p>
  <p>Public repos: ${data.public_repos}</p>
  <p><a href="${data.html_url}" target="_blank">View on GitHub</a></p>
`;
  } catch (error) {
    result.textContent = error.message;
  } finally {
    searchBtn.disabled = false;
  }
});

console.log("GitHub Profile Finder script loaded.");
