/*
 * Day 23: Quote Generator
 *
 * Displays a random quote on each button click. getRandomQuote()
 * simulates an async source with a Promise that resolves after 700 ms
 * or rejects about 10% of the time. showNewQuote() uses async/await
 * with try/catch/finally to show a loading state, the quote and its
 * author, or an error message, and disables the button while loading.
 */

const quoteEl = document.querySelector("#quote");
const newQuoteBtn = document.querySelector("#new-quote-btn");

const quotes = [
  { text: "Code is read more often than it is written.", author: "Unknown" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, then make it right, then make it fast.", author: "Kent Beck" },
];

function getRandomQuote() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1){
        reject(new Error ("Failed to load quote."));
        return;
      }
      const quote = quotes[Math.floor(Math.random() * quotes.length)];
      resolve (quote);

    }, 700);
  });
}
async function showNewQuote(){
  newQuoteBtn.disabled = true;
  quoteEl.textContent = "Loading ...";
  try {
    const quote = await getRandomQuote();
    quoteEl.textContent = `"${quote.text}" — ${quote.author}`;
  } catch(error) {
    quoteEl.textContent = error.message;
  } finally {
    newQuoteBtn.disabled = false;
  }
}
newQuoteBtn.addEventListener("click", showNewQuote)

console.log("Quote Generator script loaded.");