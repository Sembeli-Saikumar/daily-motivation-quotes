const quoteText = document.getElementById("quoteText");
const newBtn = document.getElementById("newQuote");
const copyBtn = document.getElementById("copyQuote");
const addBtn = document.getElementById("addQuote");
const userInput = document.getElementById("userQuote");
const bgMusic = document.getElementById("bgMusic");

// Default Quotes
const quotes = [
  "Believe you can and you’re halfway there.",
  "Push yourself, because no one else is going to do it for you.",
  "Success is not final; failure is not fatal: It is the courage to continue that counts.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Don’t watch the clock; do what it does. Keep going."
];

// Load saved user quotes
let savedQuotes = JSON.parse(localStorage.getItem("userQuotes")) || [];
quotes.push(...savedQuotes);

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function showQuote() {
  const quote = getRandomQuote();
  quoteText.textContent = `"${quote}"`;
}
showQuote();

// Button: New Quote
newBtn.addEventListener("click", showQuote);

// Button: Copy Quote
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(quoteText.textContent);
  alert("✅ Quote copied!");
});

// Add User Quote
function renderQuotes() {
  const list = document.getElementById("quoteList");
  list.innerHTML = savedQuotes.map(q => `<li>${q}</li>`).join("");
}
renderQuotes();

addBtn.addEventListener("click", () => {
  const newQuote = userInput.value.trim();
  if (newQuote.length === 0) {
    alert("Please type a quote first!");
    return;
  }

  quotes.push(newQuote);
  savedQuotes.push(newQuote);
  localStorage.setItem("userQuotes", JSON.stringify(savedQuotes));
  renderQuotes();
  userInput.value = "";
  alert("✅ Your quote has been added!");
});

// Background music volume control (optional)
bgMusic.volume = 0.3;
