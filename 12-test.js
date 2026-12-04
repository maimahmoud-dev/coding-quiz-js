const assert = require("assert");
const questions = require("./questions.js");
const { calculateScore, getMessage } = require("./quiz.js");

const allCorrect = questions.map((q) => q.answer);
assert.strictEqual(calculateScore(questions, allCorrect), questions.length);
assert.strictEqual(calculateScore(questions, []), 0);
assert.strictEqual(calculateScore(questions, [questions[0].answer]), 1);
assert.strictEqual(getMessage(5, 5), "Perfect!");
assert.strictEqual(getMessage(3, 5), "Good job, keep practicing.");
assert.strictEqual(getMessage(1, 5), "Try again, you can do it.");
assert.strictEqual(getMessage(0, 0), "Try again, you can do it.");
questions.forEach((q) => assert.ok(q.answer >= 0 && q.answer < q.options.length));
console.log("All tests passed");
