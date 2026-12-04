// The part that touches the page (DOM).
let current = 0;
const answers = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const resultEl = document.getElementById("result");
const bestEl = document.getElementById("best");

function showBest() {
  const best = localStorage.getItem("bestScore");
  bestEl.textContent = best === null ? "" : "Best score: " + best + " / " + questions.length;
}

function showQuestion() {
  const item = questions[current];
  progressEl.textContent = "Question " + (current + 1) + " of " + questions.length;
  questionEl.textContent = item.q;
  optionsEl.innerHTML = "";
  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.textContent = text; // textContent, not innerHTML, so text is never run as code
    btn.addEventListener("click", () => choose(i));
    optionsEl.appendChild(btn);
  });
}

function choose(index) {
  answers[current] = index;
  current++;
  if (current < questions.length) showQuestion();
  else finish();
}

function finish() {
  const score = calculateScore(questions, answers);
  const best = Number(localStorage.getItem("bestScore"));
  if (localStorage.getItem("bestScore") === null || score > best) {
    localStorage.setItem("bestScore", score);
  }
  questionEl.textContent = "";
  optionsEl.innerHTML = "";
  progressEl.textContent = "";
  resultEl.textContent = "You scored " + score + " / " + questions.length + ". " + getMessage(score, questions.length);
  document.getElementById("restart").hidden = false;
  showBest();
}

document.getElementById("restart").addEventListener("click", () => {
  current = 0;
  answers.length = 0;
  resultEl.textContent = "";
  document.getElementById("restart").hidden = true;
  showQuestion();
});

showBest();
showQuestion();
