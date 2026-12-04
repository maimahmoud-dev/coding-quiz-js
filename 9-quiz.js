// Pure logic (no HTML here), so it is easy to test with Node.
function calculateScore(questions, answers) {
  let score = 0;
  questions.forEach((item, i) => {
    if (answers[i] === item.answer) score++;
  });
  return score;
}

function getMessage(score, total) {
  const percent = total === 0 ? 0 : (score / total) * 100;
  if (percent === 100) return "Perfect!";
  if (percent >= 60) return "Good job, keep practicing.";
  return "Try again, you can do it.";
}

if (typeof module !== "undefined") module.exports = { calculateScore, getMessage };
