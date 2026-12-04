# Coding Quiz (plain JavaScript)

A small multiple choice quiz about web basics (HTML, CSS, JavaScript, SQL). It shows one question at a time, gives a score at the end, and remembers your best score in the browser.

No frameworks and no build step. It is a learning project.

## How to run
Open `index.html` in a browser. That is all.

## Run the tests
`node test.js` (needs Node.js). The tests check the scoring logic.

## Files
- `questions.js`: the list of questions (easy to add more)
- `quiz.js`: scoring logic, with no HTML in it
- `app.js`: shows questions on the page, handles clicks, saves the best score
- `index.html` and `style.css`: the page

## What I practiced
- Splitting logic from DOM code so the logic can be tested
- Arrays, `forEach`, functions, event listeners
- `localStorage` to save data in the browser
- Writing a simple test with Node's `assert`
