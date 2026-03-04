import { useState } from "react";
import { quizData, philosopherColors } from "./data/questions";

/* ─── Style constants ───────────────────────────────────────────── */
const mono = "'JetBrains Mono', 'Courier New', monospace";
const serif = "'Cormorant Garamond', 'Georgia', serif";

/* ─── Start Screen ──────────────────────────────────────────────── */
function StartScreen({ onStart }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg, #0d0d0d 0%, #1a1a2e 50%, #16213e 100%)",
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
          Sections I, II & III — Questions 1–75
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
          Political Philosophy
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
          Comprehensive Quiz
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
          {Object.entries(philosopherColors).map(([name, c]) => (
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
            color: "#666",
            fontSize: 15,
            marginBottom: 36,
            lineHeight: 1.7,
          }}
        >
          75 questions across 5 philosophers.
          <br />
          Answer each question, then reveal the answer to check yourself.
        </div>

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
          Begin
        </button>
      </div>
    </div>
  );
}

/* ─── Results Screen ────────────────────────────────────────────── */
function ResultsScreen({ score, total, onRestart }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg, #0d0d0d 0%, #1a1a2e 50%, #16213e 100%)",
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
        <div style={{ fontSize: 18, color: "#888", marginBottom: 12 }}>
          {pct}%
        </div>
        <div
          style={{
            color: "#666",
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
      </div>
    </div>
  );
}

/* ─── Question Card ─────────────────────────────────────────────── */
function QuestionCard({ current, colors, onReveal }) {
  return (
    <div>
      <div
        style={{
          fontSize: 11,
          color: "#555",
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
          color: "#e8e8e8",
          lineHeight: 1.7,
          marginBottom: 28,
          whiteSpace: "pre-line",
          fontFamily: serif,
        }}
      >
        {current.question}
      </div>

      {current.choices && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 32,
          }}
        >
          {current.choices.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "14px 18px",
                borderRadius: 6,
                border: "1px solid #ffffff10",
                color: "#bbb",
                fontSize: 15,
                lineHeight: 1.6,
                background: "#ffffff05",
                fontFamily: serif,
              }}
            >
              {c}
            </div>
          ))}
        </div>
      )}

      {!current.choices && (
        <div
          style={{
            padding: 20,
            borderRadius: 6,
            border: `1px dashed ${colors.accent}30`,
            color: "#666",
            fontSize: 14,
            fontStyle: "italic",
            textAlign: "center",
            marginBottom: 32,
            fontFamily: mono,
          }}
        >
          Think of your answer, then reveal below.
        </div>
      )}

      <button
        onClick={onReveal}
        style={{
          width: "100%",
          padding: 16,
          fontSize: 13,
          background: colors.accent,
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          letterSpacing: 2,
          textTransform: "uppercase",
          fontFamily: mono,
          transition: "opacity 0.2s",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = 0.85)}
        onMouseLeave={(e) => (e.target.style.opacity = 1)}
      >
        Reveal Answer
      </button>
    </div>
  );
}

/* ─── Answer Card ───────────────────────────────────────────────── */
function AnswerCard({
  current,
  colors,
  selfMarked,
  currentIndex,
  score,
  total,
  onMark,
  onNext,
  isLast,
}) {
  const marked = selfMarked[currentIndex];

  return (
    <div>
      <div
        style={{
          fontSize: 11,
          color: "#555",
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 20,
          fontFamily: mono,
        }}
      >
        Answer — Question {current.id}
      </div>

      <div
        style={{
          fontSize: 36,
          color: colors.accent,
          fontWeight: 400,
          marginBottom: 20,
          letterSpacing: 2,
          fontFamily: serif,
        }}
      >
        {current.answer}
      </div>

      <div
        style={{
          padding: "20px 24px",
          borderRadius: 8,
          background: `${colors.accent}0a`,
          borderLeft: `3px solid ${colors.accent}60`,
          color: "#bbb",
          fontSize: 15,
          lineHeight: 1.8,
          marginBottom: 32,
          fontFamily: serif,
        }}
      >
        {current.explanation}
      </div>

      {/* Self-marking */}
      {marked === undefined ? (
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              color: "#555",
              fontSize: 12,
              marginBottom: 12,
              textAlign: "center",
              fontFamily: mono,
            }}
          >
            Did you get it right?
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => onMark(true)}
              style={{
                flex: 1,
                padding: 14,
                fontSize: 13,
                background: "transparent",
                color: "#4ecdc4",
                border: "1px solid #4ecdc440",
                borderRadius: 6,
                cursor: "pointer",
                fontFamily: mono,
                letterSpacing: 1,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#4ecdc4";
                e.target.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#4ecdc4";
              }}
            >
              ✓ Correct
            </button>
            <button
              onClick={() => onMark(false)}
              style={{
                flex: 1,
                padding: 14,
                fontSize: 13,
                background: "transparent",
                color: "#ef233c",
                border: "1px solid #ef233c40",
                borderRadius: 6,
                cursor: "pointer",
                fontFamily: mono,
                letterSpacing: 1,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#ef233c";
                e.target.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#ef233c";
              }}
            >
              ✗ Wrong
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            color: marked ? "#4ecdc4" : "#ef233c",
            fontSize: 12,
            marginBottom: 24,
            fontFamily: mono,
            letterSpacing: 2,
          }}
        >
          {marked ? "✓ Marked correct" : "✗ Marked wrong"} — Score: {score}/
          {total}
        </div>
      )}

      <button
        onClick={onNext}
        style={{
          width: "100%",
          padding: 16,
          fontSize: 13,
          background: "#ffffff10",
          color: "#ccc",
          border: "1px solid #ffffff15",
          borderRadius: 6,
          cursor: "pointer",
          letterSpacing: 2,
          textTransform: "uppercase",
          fontFamily: mono,
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => (e.target.style.background = "#ffffff20")}
        onMouseLeave={(e) => (e.target.style.background = "#ffffff10")}
      >
        {isLast ? "Finish Quiz" : "Next Question →"}
      </button>
    </div>
  );
}

/* ─── Main App ──────────────────────────────────────────────────── */
export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [selfMarked, setSelfMarked] = useState({});
  const [fadeIn, setFadeIn] = useState(true);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const total = quizData.length;
  const current = quizData[currentIndex];
  const colors = philosopherColors[current?.philosopher] || philosopherColors.Plato;

  const transition = (cb) => {
    setFadeIn(false);
    setTimeout(() => {
      cb();
      setFadeIn(true);
    }, 250);
  };

  const handleReveal = () => transition(() => setShowAnswer(true));

  const handleMark = (correct) => {
    setSelfMarked((prev) => ({ ...prev, [currentIndex]: correct }));
    if (correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      transition(() => {
        setCurrentIndex((i) => i + 1);
        setShowAnswer(false);
      });
    } else {
      transition(() => setFinished(true));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      transition(() => {
        setCurrentIndex((i) => i - 1);
        setShowAnswer(selfMarked[currentIndex - 1] !== undefined);
      });
    }
  };

  const restart = () => {
    transition(() => {
      setCurrentIndex(0);
      setShowAnswer(false);
      setScore(0);
      setSelfMarked({});
      setFinished(false);
    });
  };

  if (!started) return <StartScreen onStart={() => setStarted(true)} />;
  if (finished)
    return (
      <ResultsScreen score={score} total={total} onRestart={restart} />
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(145deg, #0d0d0d 0%, ${colors.bg} 60%, #0d0d0d 100%)`,
        fontFamily: serif,
        display: "flex",
        flexDirection: "column",
        transition: "background 0.5s ease",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          borderBottom: "1px solid #ffffff0d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              color: colors.accent,
              fontSize: 12,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontFamily: mono,
            }}
          >
            {current.philosopher}
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 12,
              background: `${colors.accent}18`,
              color: colors.accent,
              fontSize: 11,
              fontFamily: mono,
            }}
          >
            {current.type}
          </span>
        </div>
        <div style={{ color: "#555", fontSize: 13, fontFamily: mono }}>
          {currentIndex + 1} / {total}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: "#ffffff08" }}>
        <div
          style={{
            height: "100%",
            width: `${((currentIndex + 1) / total) * 100}%`,
            background: `linear-gradient(90deg, ${colors.accent}80, ${colors.accent})`,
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
          {!showAnswer ? (
            <QuestionCard
              current={current}
              colors={colors}
              onReveal={handleReveal}
            />
          ) : (
            <AnswerCard
              current={current}
              colors={colors}
              selfMarked={selfMarked}
              currentIndex={currentIndex}
              score={score}
              total={total}
              onMark={handleMark}
              onNext={handleNext}
              isLast={currentIndex >= total - 1}
            />
          )}
        </div>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 24px",
          borderTop: "1px solid #ffffff0d",
        }}
      >
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          style={{
            background: "none",
            border: "none",
            color: currentIndex === 0 ? "#333" : "#666",
            cursor: currentIndex === 0 ? "default" : "pointer",
            fontSize: 13,
            fontFamily: mono,
            letterSpacing: 1,
          }}
        >
          ← Prev
        </button>

        <div
          style={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "center",
            maxWidth: 420,
          }}
        >
          {quizData.map((_, i) => (
            <div
              key={i}
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background:
                  i === currentIndex
                    ? colors.accent
                    : selfMarked[i] !== undefined
                      ? selfMarked[i]
                        ? "#4ecdc440"
                        : "#ef233c40"
                      : "#ffffff10",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>

        <div style={{ color: "#444", fontSize: 12, fontFamily: mono }}>
          {score} correct
        </div>
      </div>
    </div>
  );
}
