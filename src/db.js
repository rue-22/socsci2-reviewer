/**
 * Lightweight localStorage "database" for tracking quiz attempts.
 * Key: "socsci2-attempts"
 * Shape: { [examId]: Attempt[] }
 */
const KEY = "socsci2-attempts";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // localStorage full or unavailable — silently fail
  }
}

/** Serialize answers for storage (convert Sets → arrays) */
function serializeAnswers(answers) {
  const out = {};
  for (const [k, v] of Object.entries(answers)) {
    out[k] = {
      ...v,
      userAnswer: v.userAnswer instanceof Set ? [...v.userAnswer] : v.userAnswer,
    };
  }
  return out;
}

/** Get all attempts for an exam */
export function getAttempts(examId) {
  return load()[examId] || [];
}

/** Create a new attempt, returns its id. questionOrder is array of original question ids. */
export function createAttempt(examId, total, questionOrder) {
  const data = load();
  if (!data[examId]) data[examId] = [];
  const id = data[examId].length + 1;
  data[examId].push({
    id,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    status: "in-progress",
    score: 0,
    total,
    answered: 0,
    answers: {},
    questionOrder,
  });
  save(data);
  return id;
}

/** Save current answers + score for an in-progress attempt */
export function updateAttempt(examId, attemptId, answers, score) {
  const data = load();
  const attempt = (data[examId] || []).find((a) => a.id === attemptId);
  if (!attempt) return;
  attempt.answers = serializeAnswers(answers);
  attempt.answered = Object.keys(answers).length;
  attempt.score = score;
  save(data);
}

/** Mark attempt as completed */
export function finishAttempt(examId, attemptId, score) {
  const data = load();
  const attempt = (data[examId] || []).find((a) => a.id === attemptId);
  if (!attempt) return;
  attempt.status = "completed";
  attempt.finishedAt = new Date().toISOString();
  attempt.score = score;
  save(data);
}

/** Load answers from a saved attempt, restoring Sets for Multiple-Response */
export function loadAttemptAnswers(examId, attemptId, quizData) {
  const data = load();
  const attempt = (data[examId] || []).find((a) => a.id === attemptId);
  if (!attempt) return {};
  const out = {};
  for (const [k, v] of Object.entries(attempt.answers)) {
    const q = quizData[parseInt(k)];
    out[k] =
      q?.type === "Multiple-Response" && Array.isArray(v.userAnswer)
        ? { ...v, userAnswer: new Set(v.userAnswer) }
        : v;
  }
  return out;
}
