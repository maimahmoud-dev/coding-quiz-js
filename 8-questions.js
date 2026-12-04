// The quiz questions. "answer" is the index of the correct option (starts at 0).
const questions = [
  { q: "Which HTML tag creates a link?", options: ["<a>", "<link>", "<href>", "<url>"], answer: 0 },
  { q: "Which keyword declares a variable that can change?", options: ["const", "let", "fixed", "var2"], answer: 1 },
  { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], answer: 1 },
  { q: "What is the result of 2 + '2' in JavaScript?", options: ["4", "'22'", "NaN", "Error"], answer: 1 },
  { q: "Which SQL command reads rows from a table?", options: ["GET", "READ", "SELECT", "OPEN"], answer: 2 },
];

if (typeof module !== "undefined") module.exports = questions;
