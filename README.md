# SocSci 2 — Political Philosophy Review

Vibe coded to review for SocSci 2.

Interactive quiz reviewer for SocSci 2.

- **Long Exam 1** — Plato, Aristotle, Augustine, Aquinas, Machiavelli (75 questions)
- **Long Exam 2** — Hobbes, Locke, Rousseau, Mill (100 questions)

Question types: Multiple-Choice, Multiple-Response, True/False, Fill-in-the-Blank, Matching. Attempts (in-progress and completed) are saved to your browser's `localStorage`, so you can resume or review past scores.

## Requirements

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) (recommended) or npm

## Setup

```bash
pnpm install
pnpm dev
```

…or with npm:

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build

```bash
pnpm build
pnpm preview
```

## Routing

The home screen lists all available Long Exams. Each exam is routed by hash, so you can bookmark or share a direct link:

- `#/` — Home (exam selection)
- `#/exam/1` — Long Exam 1 start screen
- `#/exam/2` — Long Exam 2 start screen

The browser back button returns you to the home screen from any exam.

## Project Structure

```
src/
├── main.jsx               # Entry point
├── index.css              # Global styles
├── App.jsx                # Quiz UI + hash router
├── db.js                  # Attempt persistence (localStorage)
└── data/
    ├── exams.js           # Exam registry — add new exams here
    ├── exam1.js           # Long Exam 1 questions + colors
    └── exam2.js           # Long Exam 2 questions + colors
```

## Where the Questions Live

All quiz content is in `src/data/`. Each exam file exports four things:

- `title` — e.g. `"Long Exam 2"`
- `subtitle` — the philosophers covered
- `sections` — section/range label shown on the start screen
- `quizData` — array of question objects
- `philosopherColors` — `{ [name]: { bg, accent } }` color map for theming

A question object looks like:

```js
{
  id: 1,
  philosopher: "Hobbes",
  type: "Multiple-Choice", // or Multiple-Response, True/False, Fill-in-the-Blank, Matching
  question: "…",
  choices: ["A) …", "B) …", "C) …", "D) …"], // null for FITB and Matching
  answer: "C",                                // see format per type below
  explanation: "…",
}
```

**Answer format by type:**

- `Multiple-Choice` → letter, e.g. `"C"`
- `Multiple-Response` → comma-separated letters, e.g. `"A, C, E"`
- `True/False` → `"True"` or `"False"`
- `Fill-in-the-Blank` → the expected text (alternatives can use `"X (or Y)"`)
- `Matching` → pairs separated by commas, e.g. `"1-B, 2-C, 3-A"`

## Adding a New Exam

1. Copy `src/data/exam2.js` to `src/data/exam3.js` (or whichever number is next).
2. Update `title`, `subtitle`, `sections`, `quizData`, and `philosopherColors`.
3. Register it in `src/data/exams.js`:

```js
import * as exam3 from "./exam3.js";

export const exams = [exam1, exam2, exam3];
```

It will appear on the home screen automatically and be reachable at `#/exam/3`.

## Resetting Attempt History

Attempts are stored in `localStorage` under keys like `quiz-attempts-exam-0`. To wipe history, open the browser dev tools → Application → Local Storage → clear the relevant keys, or run `localStorage.clear()` in the console.
