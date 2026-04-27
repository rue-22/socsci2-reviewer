import { useState, useEffect } from "react";
import { exams } from "./data/exams";
import {
  getAttempts,
  createAttempt,
  updateAttempt,
  finishAttempt,
  loadAttemptAnswers,
} from "./db";

/* ─── Hash routing ──────────────────────────────────────────────── */
function parseRoute(hash) {
  const match = (hash || "").match(/^#\/exam\/(\d+)/);
  if (match) return { screen: "exam", index: parseInt(match[1], 10) - 1 };
  return { screen: "home" };
}

function navigate(to) {
  if (window.location.hash === to) return;
  window.location.hash = to;
}

function useRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/* ─── Style constants ───────────────────────────────────────────── */
const mono = "'JetBrains Mono', 'Courier New', monospace";
const serif = "'Inter', 'Helvetica Neue', sans-serif";

/* ─── Exam Select Screen ───────────────────────────────────────── */
function ExamSelectScreen({ onSelect }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "#111",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: serif,
        padding: 20,
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 560,
          animation: "fadeUp 0.8s ease-out",
        }}
      >
        <div
          style={{
            fontSize: 12,
            letterSpacing: 6,
            color: "#e94560",
            textTransform: "uppercase",
            marginBottom: 24,
            fontFamily: mono,
          }}
        >
          SocSci 2 — Political Philosophy
        </div>
        <h1
          style={{
            fontSize: 38,
            color: "#f0f0f0",
            fontWeight: 400,
            lineHeight: 1.3,
            margin: "0 0 12px",
          }}
        >
          Choose an Exam
        </h1>
        <p style={{ color: "#999", fontSize: 15, marginBottom: 40 }}>
          Select a long exam to start reviewing.
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {exams.map((exam, i) => {
            const attempts = getAttempts(`exam-${i}`);
            const completed = attempts.filter((a) => a.status === "completed");
            const best =
              completed.length > 0
                ? Math.max(
                    ...completed.map((a) =>
                      Math.round((a.score / a.total) * 100),
                    ),
                  )
                : null;
            const inProgress = attempts.some(
              (a) => a.status === "in-progress",
            );

            return (
              <button
                key={i}
                onClick={() => onSelect(i)}
                style={{
                  padding: "20px 24px",
                  background: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  borderRadius: 8,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#222";
                  e.currentTarget.style.borderColor = "#e9456050";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#1a1a1a";
                  e.currentTarget.style.borderColor = "#2a2a2a";
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    color: "#e8e8e8",
                    marginBottom: 6,
                    fontFamily: serif,
                  }}
                >
                  {exam.title}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#999",
                    fontFamily: mono,
                  }}
                >
                  {exam.subtitle} — {exam.quizData.length} questions
                </div>
                {attempts.length > 0 && (
                  <div
                    style={{
                      fontSize: 12,
                      color: "#888",
                      fontFamily: mono,
                      marginTop: 8,
                      display: "flex",
                      gap: 12,
                    }}
                  >
                    <span>
                      {attempts.length} attempt
                      {attempts.length !== 1 ? "s" : ""}
                    </span>
                    {best !== null && (
                      <span
                        style={{
                          color:
                            best >= 70
                              ? "#4ecdc4"
                              : best >= 50
                                ? "#f4a261"
                                : "#ef233c",
                        }}
                      >
                        Best: {best}%
                      </span>
                    )}
                    {inProgress && (
                      <span style={{ color: "#e94560" }}>In progress</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Start Screen ──────────────────────────────────────────────── */
function StartScreen({ onStart, exam, attempts, onResume }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "#111",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: serif,
        padding: 20,
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 560,
          animation: "fadeUp 0.8s ease-out",
        }}
      >
        <div
          style={{
            fontSize: 12,
            letterSpacing: 6,
            color: "#e94560",
            textTransform: "uppercase",
            marginBottom: 24,
            fontFamily: mono,
          }}
        >
          {exam.sections}
        </div>

        <h1
          style={{
            fontSize: 42,
            color: "#f0f0f0",
            fontWeight: 400,
            lineHeight: 1.25,
            margin: "0 0 16px",
          }}
        >
          {exam.title}
        </h1>
        <h2
          style={{
            fontSize: 22,
            color: "#888",
            fontWeight: 300,
            margin: "0 0 40px",
            fontStyle: "italic",
          }}
        >
          {exam.subtitle}
        </h2>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          {Object.entries(exam.philosopherColors).map(([name, c]) => (
            <span
              key={name}
              style={{
                padding: "6px 16px",
                borderRadius: 20,
                border: `1px solid ${c.accent}40`,
                color: c.accent,
                fontSize: 12,
                fontFamily: mono,
              }}
            >
              {name}
            </span>
          ))}
        </div>

        <div
          style={{
            color: "#999",
            fontSize: 15,
            marginBottom: 36,
            lineHeight: 1.7,
          }}
        >
          {exam.quizData.length} questions across{" "}
          {Object.keys(exam.philosopherColors).length} thinkers.
          <br />
          Answer each question, then check your answer.
        </div>

        {/* ── Attempt History ── */}
        {attempts.length > 0 && (
          <div style={{ marginBottom: 36, textAlign: "left", maxWidth: 480, margin: "0 auto 36px" }}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: 4,
                color: "#555",
                textTransform: "uppercase",
                fontFamily: mono,
                marginBottom: 14,
                textAlign: "center",
              }}
            >
              Past Attempts
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[...attempts].reverse().map((attempt) => {
                const pct =
                  attempt.status === "completed"
                    ? Math.round((attempt.score / attempt.total) * 100)
                    : null;
                const date = new Date(attempt.startedAt).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric" },
                );
                return (
                  <div
                    key={attempt.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 16px",
                      borderRadius: 6,
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        fontSize: 13,
                      }}
                    >
                      <span style={{ color: "#888", fontFamily: mono }}>
                        #{attempt.id}
                      </span>
                      <span style={{ color: "#999" }}>{date}</span>
                      {attempt.status === "completed" ? (
                        <span
                          style={{
                            fontFamily: mono,
                            color:
                              pct >= 70
                                ? "#4ecdc4"
                                : pct >= 50
                                  ? "#f4a261"
                                  : "#ef233c",
                          }}
                        >
                          {attempt.score}/{attempt.total} ({pct}%)
                        </span>
                      ) : (
                        <span style={{ color: "#888", fontFamily: mono }}>
                          {attempt.answered}/{attempt.total} answered
                        </span>
                      )}
                    </div>
                    {attempt.status === "in-progress" && (
                      <button
                        onClick={() => onResume(attempt)}
                        style={{
                          background: "none",
                          border: "1px solid #e9456050",
                          color: "#e94560",
                          fontSize: 11,
                          fontFamily: mono,
                          padding: "4px 12px",
                          borderRadius: 4,
                          cursor: "pointer",
                          letterSpacing: 1,
                          textTransform: "uppercase",
                          transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = "#e9456020";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = "none";
                        }}
                      >
                        Resume
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          onClick={onStart}
          style={{
            padding: "14px 48px",
            fontSize: 15,
            background: "transparent",
            color: "#e94560",
            border: "1px solid #e94560",
            borderRadius: 4,
            cursor: "pointer",
            letterSpacing: 3,
            textTransform: "uppercase",
            fontFamily: mono,
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#e94560";
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#e94560";
          }}
        >
          New Attempt
        </button>
      </div>
    </div>
  );
}

/* ─── Results Screen ────────────────────────────────────────────── */
function ResultsScreen({ score, total, onRestart, onBackToExams }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "#111",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: serif,
        padding: 20,
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 480,
          animation: "fadeUp 0.6s ease-out",
        }}
      >
        <div style={{ fontSize: 64, marginBottom: 16 }}>
          {pct >= 80 ? "🏛️" : pct >= 50 ? "📜" : "📖"}
        </div>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 6,
            color: "#e94560",
            textTransform: "uppercase",
            marginBottom: 20,
            fontFamily: mono,
          }}
        >
          Quiz Complete
        </div>
        <div
          style={{
            fontSize: 56,
            color: "#f0f0f0",
            fontWeight: 300,
            marginBottom: 8,
          }}
        >
          {score} / {total}
        </div>
        <div style={{ fontSize: 18, color: "#aaa", marginBottom: 12 }}>
          {pct}%
        </div>
        <div
          style={{
            color: "#999",
            fontSize: 15,
            marginBottom: 36,
            fontStyle: "italic",
          }}
        >
          {pct >= 90
            ? "Philosopher-king material."
            : pct >= 70
              ? "A strong grasp of the foundations."
              : pct >= 50
                ? "Room to grow — revisit the texts."
                : "Time to return to the cave and study."}
        </div>
        <button
          onClick={onRestart}
          style={{
            padding: "12px 40px",
            fontSize: 13,
            background: "transparent",
            color: "#e94560",
            border: "1px solid #e94560",
            borderRadius: 4,
            cursor: "pointer",
            letterSpacing: 3,
            textTransform: "uppercase",
            fontFamily: mono,
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#e94560";
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#e94560";
          }}
        >
          Retake Quiz
        </button>
        <button
          onClick={onBackToExams}
          style={{
            padding: "12px 40px",
            fontSize: 13,
            background: "transparent",
            color: "#888",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            letterSpacing: 2,
            textTransform: "uppercase",
            fontFamily: mono,
            marginTop: 12,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.color = "#ccc")}
          onMouseLeave={(e) => (e.target.style.color = "#888")}
        >
          ← All Exams
        </button>
      </div>
    </div>
  );
}

/* ─── Answer checking helpers ──────────────────────────────────── */
function normalizeAnswer(s) {
  return s.trim().toLowerCase().replace(/[^a-z0-9,\-]/g, "");
}

function checkAnswer(current, userAnswer) {
  const type = current.type;
  const correct = current.answer;

  if (type === "Multiple-Choice") {
    // userAnswer is a letter like "A", correct is "C"
    return userAnswer.toUpperCase() === correct.toUpperCase();
  }
  if (type === "True/False") {
    return userAnswer.toLowerCase() === correct.toLowerCase();
  }
  if (type === "Multiple-Response") {
    // userAnswer is array of letters, correct is "A, C, E"
    const picked = [...userAnswer].sort().join(",").toLowerCase();
    const expected = correct.split(",").map((s) => s.trim().toLowerCase()).sort().join(",");
    return picked === expected;
  }
  if (type === "Fill-in-the-Blank") {
    // Accept if user's answer is contained in correct or vice versa (lenient)
    const u = normalizeAnswer(userAnswer);
    const c = normalizeAnswer(correct);
    // Split correct by common separators for alternatives: "Belief (or Opinion)"
    const alts = correct.split(/\s*\(or\s+|\)\s*/i).filter(Boolean);
    return alts.some((alt) => normalizeAnswer(alt) === u) || u === c;
  }
  if (type === "Matching") {
    // userAnswer is object like {1: "B", 2: "C", 3: "A"}
    // correct is "1-B, 2-C, 3-A"
    const pairs = correct.split(",").map((s) => s.trim());
    return pairs.every((pair) => {
      const [num, letter] = pair.split("-").map((s) => s.trim());
      return userAnswer[num]?.toUpperCase() === letter.toUpperCase();
    });
  }
  return false;
}

/* ─── Choice button (for MC, T/F) ──────────────────────────────── */
function ChoiceButton({ text, selected, correct, submitted, onClick, colors }) {
  let bg = "#1a1a1a";
  let border = "1px solid #2a2a2a";
  let color = "#ddd";

  if (selected && !submitted) {
    bg = `${colors.accent}18`;
    border = `1px solid ${colors.accent}60`;
    color = "#e8e8e8";
  } else if (submitted && correct) {
    bg = "#4ecdc418";
    border = "1px solid #4ecdc460";
    color = "#4ecdc4";
  } else if (submitted && selected && !correct) {
    bg = "#ef233c18";
    border = "1px solid #ef233c60";
    color = "#ef233c";
  }

  return (
    <button
      onClick={onClick}
      disabled={submitted}
      style={{
        padding: "14px 18px",
        borderRadius: 6,
        border,
        color,
        fontSize: 15,
        lineHeight: 1.6,
        background: bg,
        fontFamily: serif,
        cursor: submitted ? "default" : "pointer",
        textAlign: "left",
        transition: "all 0.15s",
        width: "100%",
      }}
    >
      {text}
    </button>
  );
}

/* ─── Question Card (interactive) ──────────────────────────────── */
function QuestionCard({ current, colors, onSubmit, savedAnswer }) {
  const type = current.type;

  // Local state for user input
  const [selected, setSelected] = useState(savedAnswer?.userAnswer ?? null); // MC, T/F: letter string
  const [multiSelected, setMultiSelected] = useState(savedAnswer?.userAnswer ?? new Set()); // Multiple-Response
  const [textInput, setTextInput] = useState(savedAnswer?.userAnswer ?? ""); // Fill-in-the-Blank
  const [matchInputs, setMatchInputs] = useState(savedAnswer?.userAnswer ?? {}); // Matching: {1: "B", ...}
  const submitted = savedAnswer !== undefined;
  const isCorrect = savedAnswer?.isCorrect;

  // Extract letter prefix from choice text: "A) ..." → "A"
  const getLetter = (choice) => choice.match(/^([A-E])\)/)?.[1] || "";

  // For matching: parse the numbered items from the question
  const matchNums = type === "Matching"
    ? current.answer.split(",").map((s) => s.trim().split("-")[0].trim())
    : [];
  // Extract available answer letters from the answer pattern
  const matchLetters = type === "Matching"
    ? [...new Set(current.answer.split(",").map((s) => s.trim().split("-")[1].trim()))].sort()
    : [];

  const canSubmit = () => {
    if (submitted) return false;
    if (type === "Multiple-Choice" || type === "True/False") return selected !== null;
    if (type === "Multiple-Response") return multiSelected.size > 0;
    if (type === "Fill-in-the-Blank") return textInput.trim().length > 0;
    if (type === "Matching") return matchNums.every((n) => matchInputs[n]);
    return false;
  };

  const handleSubmit = () => {
    let userAnswer;
    if (type === "Multiple-Choice" || type === "True/False") userAnswer = selected;
    else if (type === "Multiple-Response") userAnswer = multiSelected;
    else if (type === "Fill-in-the-Blank") userAnswer = textInput;
    else if (type === "Matching") userAnswer = matchInputs;
    onSubmit(userAnswer, checkAnswer(current, userAnswer));
  };

  return (
    <div>
      <div
        style={{
          fontSize: 11,
          color: "#888",
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 20,
          fontFamily: mono,
        }}
      >
        Question {current.id}
      </div>

      <div
        style={{
          fontSize: 19,
          color: "#f0f0f0",
          lineHeight: 1.7,
          marginBottom: 28,
          whiteSpace: "pre-line",
          fontFamily: serif,
        }}
      >
        {current.question}
      </div>

      {/* ── Multiple-Choice / True-False: click to select one ── */}
      {(type === "Multiple-Choice" || type === "True/False") && current.choices && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
          {current.choices.map((c, i) => {
            const letter = type === "True/False" ? c : getLetter(c);
            const isSelected = selected === letter;
            const isCorrectChoice = letter.toLowerCase() === current.answer.toLowerCase();
            return (
              <ChoiceButton
                key={i}
                text={c}
                selected={isSelected}
                correct={isCorrectChoice}
                submitted={submitted}
                onClick={() => !submitted && setSelected(letter)}
                colors={colors}
              />
            );
          })}
        </div>
      )}

      {/* ── Multiple-Response: click to toggle multiple ── */}
      {type === "Multiple-Response" && current.choices && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
          {current.choices.map((c, i) => {
            const letter = getLetter(c);
            const isSelected = multiSelected.has(letter);
            const correctLetters = current.answer.split(",").map((s) => s.trim().toLowerCase());
            const isCorrectChoice = correctLetters.includes(letter.toLowerCase());
            return (
              <ChoiceButton
                key={i}
                text={c}
                selected={isSelected}
                correct={isCorrectChoice}
                submitted={submitted}
                onClick={() => {
                  if (submitted) return;
                  setMultiSelected((prev) => {
                    const next = new Set(prev);
                    if (next.has(letter)) next.delete(letter);
                    else next.add(letter);
                    return next;
                  });
                }}
                colors={colors}
              />
            );
          })}
          {!submitted && (
            <div style={{ fontSize: 12, color: "#888", fontFamily: mono, marginTop: 4 }}>
              Select all that apply
            </div>
          )}
        </div>
      )}

      {/* ── Fill-in-the-Blank: text input ── */}
      {type === "Fill-in-the-Blank" && (
        <div style={{ marginBottom: 28 }}>
          <input
            type="text"
            value={textInput}
            onChange={(e) => !submitted && setTextInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && canSubmit() && handleSubmit()}
            disabled={submitted}
            placeholder="Type your answer..."
            style={{
              width: "100%",
              padding: "14px 18px",
              borderRadius: 6,
              border: submitted
                ? isCorrect
                  ? "1px solid #4ecdc460"
                  : "1px solid #ef233c60"
                : `1px solid ${colors.accent}40`,
              color: "#f0f0f0",
              fontSize: 16,
              background: submitted
                ? isCorrect
                  ? "#4ecdc415"
                  : "#ef233c15"
                : "#1a1a1a",
              fontFamily: serif,
              outline: "none",
            }}
          />
        </div>
      )}

      {/* ── Matching: dropdowns for each number ── */}
      {type === "Matching" && (
        <div style={{ marginBottom: 28, display: "flex", flexDirection: "column", gap: 10 }}>
          {matchNums.map((num) => {
            const correctLetter = current.answer
              .split(",")
              .map((s) => s.trim())
              .find((s) => s.startsWith(num + "-"))
              ?.split("-")[1]
              ?.trim();
            const userVal = matchInputs[num] || "";
            const showCorrect = submitted && userVal.toUpperCase() === correctLetter?.toUpperCase();
            const showWrong = submitted && userVal && !showCorrect;

            return (
              <div key={num} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: "#aaa", fontSize: 15, fontFamily: mono, minWidth: 24 }}>
                  {num}.
                </span>
                <select
                  value={userVal}
                  onChange={(e) =>
                    !submitted &&
                    setMatchInputs((prev) => ({ ...prev, [num]: e.target.value }))
                  }
                  disabled={submitted}
                  style={{
                    flex: 1,
                    padding: "12px 14px",
                    borderRadius: 6,
                    border: showCorrect
                      ? "1px solid #4ecdc460"
                      : showWrong
                        ? "1px solid #ef233c60"
                        : `1px solid ${colors.accent}30`,
                    background: showCorrect
                      ? "#4ecdc415"
                      : showWrong
                        ? "#ef233c15"
                        : "#1a1a1a",
                    color: "#f0f0f0",
                    fontSize: 15,
                    fontFamily: serif,
                    outline: "none",
                    appearance: "none",
                    cursor: submitted ? "default" : "pointer",
                  }}
                >
                  <option value="" style={{ background: "#1a1a2e" }}>
                    — Select —
                  </option>
                  {matchLetters.map((letter) => (
                    <option key={letter} value={letter} style={{ background: "#1a1a2e" }}>
                      {letter}
                    </option>
                  ))}
                </select>
                {submitted && (
                  <span style={{ fontSize: 13, fontFamily: mono, color: showCorrect ? "#4ecdc4" : "#ef233c" }}>
                    {showCorrect ? "✓" : `✗ ${correctLetter}`}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Result feedback (after submit) ── */}
      {submitted && (
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              textAlign: "center",
              padding: "10px 16px",
              borderRadius: 6,
              marginBottom: 16,
              fontSize: 13,
              fontFamily: mono,
              letterSpacing: 2,
              color: isCorrect ? "#4ecdc4" : savedAnswer?.userAnswer === null ? "#888" : "#ef233c",
              background: isCorrect ? "#4ecdc410" : savedAnswer?.userAnswer === null ? "#ffffff08" : "#ef233c10",
              border: isCorrect ? "1px solid #4ecdc430" : savedAnswer?.userAnswer === null ? "1px solid #333" : "1px solid #ef233c30",
            }}
          >
            {isCorrect
              ? "✓ CORRECT"
              : savedAnswer?.userAnswer === null
                ? `SKIPPED — Answer: ${current.answer}`
                : `✗ WRONG — Answer: ${current.answer}`}
          </div>
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 8,
              background: `${colors.accent}0a`,
              borderLeft: `3px solid ${colors.accent}60`,
              color: "#ccc",
              fontSize: 15,
              lineHeight: 1.8,
              fontFamily: serif,
            }}
          >
            {current.explanation}
          </div>
        </div>
      )}

      {/* ── Submit / Skip buttons ── */}
      {!submitted && (
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit()}
            style={{
              flex: 1,
              padding: 16,
              fontSize: 13,
              background: canSubmit() ? colors.accent : "#1e1e1e",
              color: canSubmit() ? "#fff" : "#666",
              border: "none",
              borderRadius: 6,
              cursor: canSubmit() ? "pointer" : "default",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontFamily: mono,
              transition: "all 0.2s",
            }}
          >
            Check Answer
          </button>
          <button
            onClick={() => onSubmit(null, false)}
            style={{
              padding: "16px 20px",
              fontSize: 13,
              background: "none",
              color: "#666",
              border: "1px solid #333",
              borderRadius: 6,
              cursor: "pointer",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontFamily: mono,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#aaa")}
            onMouseLeave={(e) => (e.target.style.color = "#666")}
          >
            Skip
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── Shuffle helper ────────────────────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ─── Main App ──────────────────────────────────────────────────── */
export default function App() {
  const route = useRoute();
  const examIndex =
    route.screen === "exam" &&
    route.index >= 0 &&
    route.index < exams.length
      ? route.index
      : null;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState({}); // { [index]: { userAnswer, isCorrect } }
  const [fadeIn, setFadeIn] = useState(true);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [attemptId, setAttemptId] = useState(null);
  const [shuffledData, setShuffledData] = useState([]);

  // If the URL points to an exam that doesn't exist, bounce to home.
  useEffect(() => {
    if (route.screen === "exam" && examIndex === null) navigate("#/");
  }, [route, examIndex]);

  // Reset per-session quiz state whenever the selected exam changes
  // (including navigating home via the browser back button).
  useEffect(() => {
    setStarted(false);
    setFinished(false);
    setCurrentIndex(0);
    setScore(0);
    setAnswers({});
    setAttemptId(null);
    setShuffledData([]);
  }, [examIndex]);

  const exam = examIndex !== null ? exams[examIndex] : null;
  const examId = examIndex !== null ? `exam-${examIndex}` : null;
  const quizData = shuffledData.length > 0 ? shuffledData : (exam?.quizData || []);
  const philosopherColors = exam?.philosopherColors || {};
  const total = quizData.length;
  const current = quizData[currentIndex];
  const colors = philosopherColors[current?.philosopher] || Object.values(philosopherColors)[0] || { bg: "#1a1a2e", accent: "#e94560" };

  const transition = (cb) => {
    setFadeIn(false);
    setTimeout(() => {
      cb();
      setFadeIn(true);
    }, 250);
  };

  const handleSubmitAnswer = (userAnswer, isCorrect) => {
    const newAnswers = { ...answers, [currentIndex]: { userAnswer, isCorrect } };
    const newScore = isCorrect ? score + 1 : score;
    setAnswers(newAnswers);
    if (isCorrect) setScore(newScore);
    if (attemptId && examId) {
      updateAttempt(examId, attemptId, newAnswers, newScore);
    }
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      transition(() => setCurrentIndex((i) => i + 1));
    } else {
      if (attemptId && examId) finishAttempt(examId, attemptId, score);
      transition(() => setFinished(true));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      transition(() => setCurrentIndex((i) => i - 1));
    }
  };

  const restart = () => {
    transition(() => {
      const newOrder = shuffle(exam.quizData);
      setShuffledData(newOrder);
      const id = createAttempt(examId, total, newOrder.map((q) => q.id));
      setAttemptId(id);
      setCurrentIndex(0);
      setScore(0);
      setAnswers({});
      setFinished(false);
    });
  };

  const backToExams = () => navigate("#/");

  const handleStart = () => {
    const newOrder = shuffle(exam.quizData);
    setShuffledData(newOrder);
    const id = createAttempt(examId, total, newOrder.map((q) => q.id));
    setAttemptId(id);
    setStarted(true);
  };

  const handleResume = (attempt) => {
    // Restore the shuffled order from the saved attempt
    const sourceData = exam.quizData;
    if (attempt.questionOrder) {
      const idToQuestion = Object.fromEntries(sourceData.map((q) => [q.id, q]));
      const restored = attempt.questionOrder.map((id) => idToQuestion[id]).filter(Boolean);
      setShuffledData(restored);
    } else {
      // Legacy attempts without saved order — use original order
      setShuffledData(sourceData);
    }
    const resumeQuizData = attempt.questionOrder
      ? attempt.questionOrder.map((id) => sourceData.find((q) => q.id === id)).filter(Boolean)
      : sourceData;
    const loaded = loadAttemptAnswers(examId, attempt.id, resumeQuizData);
    setAnswers(loaded);
    setScore(attempt.score);
    setAttemptId(attempt.id);
    // Navigate to first unanswered question
    const resumeTotal = resumeQuizData.length;
    let resumeIndex = 0;
    for (let i = 0; i < resumeTotal; i++) {
      if (!loaded[i]) {
        resumeIndex = i;
        break;
      }
      if (i === resumeTotal - 1) resumeIndex = i;
    }
    setCurrentIndex(resumeIndex);
    setStarted(true);
    if (Object.keys(loaded).length >= resumeTotal) {
      setFinished(true);
    }
  };

  if (examIndex === null)
    return <ExamSelectScreen onSelect={(i) => navigate(`#/exam/${i + 1}`)} />;
  if (!started)
    return (
      <StartScreen
        onStart={handleStart}
        exam={exam}
        attempts={getAttempts(examId)}
        onResume={handleResume}
      />
    );
  if (finished)
    return (
      <ResultsScreen score={score} total={total} onRestart={restart} onBackToExams={backToExams} />
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111",
        fontFamily: serif,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar — nav, info, score */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderBottom: "1px solid #252525",
        }}
      >
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          style={{
            background: "none",
            border: "none",
            color: currentIndex === 0 ? "#444" : "#aaa",
            cursor: currentIndex === 0 ? "default" : "pointer",
            fontSize: 14,
            fontFamily: mono,
            padding: "4px 8px",
          }}
        >
          ← Prev
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              color: colors.accent,
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontFamily: mono,
              fontWeight: 600,
            }}
          >
            {current.philosopher}
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 12,
              background: `${colors.accent}20`,
              color: colors.accent,
              fontSize: 11,
              fontFamily: mono,
            }}
          >
            {current.type}
          </span>
          <span style={{ color: "#999", fontSize: 13, fontFamily: mono }}>
            {currentIndex + 1}/{total}
          </span>
        </div>

        <div
          style={{
            fontSize: 13,
            fontFamily: mono,
            color: score > 0 ? "#4ecdc4" : "#666",
            fontWeight: 600,
          }}
        >
          {score} correct
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "#1e1e1e" }}>
        <div
          style={{
            height: "100%",
            width: `${((currentIndex + 1) / total) * 100}%`,
            background: colors.accent,
            transition: "width 0.4s ease",
          }}
        />
      </div>

      {/* Main content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 640,
            width: "100%",
            opacity: fadeIn ? 1 : 0,
            transform: fadeIn ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.25s ease, transform 0.25s ease",
          }}
        >
          <QuestionCard
            key={currentIndex}
            current={current}
            colors={colors}
            onSubmit={handleSubmitAnswer}
            savedAnswer={answers[currentIndex]}
          />

          {/* Next button (shown after answering) */}
          {answers[currentIndex] !== undefined && (
            <button
              onClick={handleNext}
              style={{
                width: "100%",
                padding: 16,
                fontSize: 13,
                background: "#1e1e1e",
                color: "#ddd",
                border: "1px solid #333",
                borderRadius: 6,
                cursor: "pointer",
                letterSpacing: 2,
                textTransform: "uppercase",
                fontFamily: mono,
                transition: "all 0.2s",
                marginTop: 16,
              }}
              onMouseEnter={(e) => (e.target.style.background = "#2a2a2a")}
              onMouseLeave={(e) => (e.target.style.background = "#1e1e1e")}
            >
              {currentIndex >= total - 1 ? "Finish Quiz" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
