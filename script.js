const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const birthDateInput = document.getElementById("birthDate");
const secondsEl = document.getElementById("seconds");
const quoteEl = document.getElementById("quote");

const inputSection = document.getElementById("input-section");
const resultSection = document.getElementById("result-section");

let interval;
let birthDate;

const quotes = [
  "Each second is a pixel in your life’s JPEG.",
  "You just wasted another second reading this.",
  "At least you’re still breathing. Probably.",
  "Every second you live, some AI is watching you.",
  "You’ve been alive this long. Still no Lambo.",
  "Time flies, but you? Not so much.",
  "Someone your age is rich already. Oops.",
  "Seconds are ticking, dreams aren’t moving.",
  "If time is money, you’re broke.",
  "Stop staring. It’s still counting.",
];

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

startBtn.addEventListener("click", () => {
  const inputValue = birthDateInput.value;
  if (!inputValue) {
    alert("Please enter your birth date.");
    return;
  }

  birthDate = new Date(inputValue);
  inputSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  updateTimer();
  interval = setInterval(updateTimer, 1000);
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  resultSection.classList.add("hidden");
  inputSection.classList.remove("hidden");
  quoteEl.textContent = "";
});

function updateTimer() {
  const now = new Date();
  const diff = Math.floor((now - birthDate) / 1000);
  secondsEl.textContent = diff.toLocaleString("en-US");
  if (Math.random() < 0.05) {
    // иногда меняем цитату
    quoteEl.textContent = getRandomQuote();
  }
}

// Цитаты, которые будут сверху
const topQuotes = [
  "Every breath is borrowed time.",
  "Your clock started ticking before you even knew it existed.",
  "Time isn’t real. Deadlines are.",
  "You’re not getting older, just running out of loading screen.",
  "Entropy is undefeated.",
  "Every moment you live is someone else's history.",
  "You can’t pause life. Not even here.",
  "You blinked. There goes another second.",
  "Yesterday you said tomorrow.",
  "Existence: trial version still running.",
];

const topQuoteEl = document.getElementById("top-quote");

function updateTopQuote() {
  const random = Math.floor(Math.random() * topQuotes.length);
  topQuoteEl.textContent = topQuotes[random];
}

updateTopQuote();
setInterval(updateTopQuote, 20000); // обновлять каждую минуту

flatpickr("#birthDate", {
  dateFormat: "Y-m-d",
  maxDate: "today",
  disableMobile: true, // чтобы не вылезал уродский нативный календарь на телефонах
  theme: "dark",
});

const input = document.getElementById("birthdate");
const result = document.getElementById("result");

input.addEventListener("change", () => {
  const birth = new Date(input.value);
  const now = new Date();
  const diff = Math.floor((now - birth) / 1000);

  if (isNaN(diff)) {
    result.textContent = "Choose a valid date, time traveler.";
  } else {
    result.textContent = `You've lived ${diff.toLocaleString()} seconds.`;
  }
});
