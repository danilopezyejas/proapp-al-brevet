import { useState, useEffect, useCallback } from "react";
import type { CSSProperties } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';

import { createQuiz } from "./questions";
import type { ShuffledQuestion } from "./questions";

// ─── Component ────────────────────────────────────────────────────────────────

export default function PreguntadosApp() {
  const [questions, setQuestions] = useState<ShuffledQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [gameFinished, setGameFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(true);

  const shuffleQuestions = () => setQuestions(createQuiz());

  useEffect(() => {
    shuffleQuestions();
  }, []);

  // FIX 4: handleTimeOut wrapped in useCallback so it's stable and can be
  //         safely listed as a dependency of the timer useEffect.
  const handleTimeOut = useCallback(() => {
    setTimerActive(false);
    setShowAnswer(true);
    setSelected(null);
  }, []);

  // Timer — handleTimeOut is now a stable reference via useCallback.
  useEffect(() => {
    if (!timerActive || showAnswer || gameFinished || timeLeft <= 0) {
      if (timeLeft === 0 && !showAnswer) handleTimeOut();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showAnswer, gameFinished, timerActive, handleTimeOut]);

  // FIX 2: Explicit string type for `option` parameter.
  const handleAnswer = (option: string) => {
    if (showAnswer) return;
    setTimerActive(false);
    setSelected(option);
    setShowAnswer(true);
    if (option === questions[current]?.answer) {
      setScore((s) => s + 1);
    }
  };

  const resetGame = () => {
    shuffleQuestions();
    setCurrent(0);
    setScore(0);
    setShowAnswer(false);
    setSelected(null);
    setGameFinished(false);
    setTimeLeft(30);
    setTimerActive(true);
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowAnswer(false);
    setTimeLeft(30);
    setTimerActive(true);
    if (current === questions.length - 1) {
      setGameFinished(true);
    } else {
      setCurrent((c) => c + 1);
    }
  };

  if (questions.length === 0) {
    return <div style={{ padding: 16 }}>Cargando preguntas...</div>;
  }

  if (gameFinished) {
    return (
      <div style={styles.screen}>
        <div style={styles.card}>
          <h2 style={styles.title}>¡Juego terminado!</h2>
          <p style={styles.body}>
            Tu puntaje final: {score} de {questions.length}
          </p>
          <button style={styles.btnPrimary} onClick={resetGame}>
            Jugar de nuevo
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[current];

  return (
    <>
      <SpeedInsights />
      <Analytics />
      <div style={styles.screen}>
        <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Proapp al Brevet</h1>
            <p style={styles.subtitle}>
              Práctica de examen náutico · Banco no oficial
            </p>
          </div>
          <button style={styles.btnOutline} onClick={resetGame}>
            Reiniciar
          </button>
        </div>

        {/* Card */}
        <div style={styles.card}>
          {/* Progress & timer */}
          <div style={styles.row}>
            <span style={styles.small}>
              Pregunta {current + 1} de {questions.length}
            </span>
            <span style={{ ...styles.small, color: timeLeft <= 10 ? "#dc2626" : "#111" }}>
              Tiempo: {timeLeft}s
            </span>
          </div>

          {/* Question */}
          <p style={styles.question}>{currentQuestion.question}</p>

          {/* Options */}
          <div style={styles.optionsGrid}>
            {currentQuestion.shuffledOptions.map((option, idx) => {
              let bg = "#fff";
              let color = "#111";
              let border = "1px solid #d1d5db";

              if (showAnswer) {
                if (option === currentQuestion.answer) {
                  bg = "#22c55e"; color = "#fff"; border = "1px solid #16a34a";
                } else if (option === selected) {
                  bg = "#ef4444"; color = "#fff"; border = "1px solid #dc2626";
                } else {
                  bg = "#f3f4f6"; color = "#6b7280";
                }
              }

              return (
                <button
                  key={idx}
                  style={{ ...styles.optionBtn, background: bg, color, border }}
                  onClick={() => handleAnswer(option)}
                  disabled={showAnswer || timeLeft === 0}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showAnswer && (
            <div style={styles.feedback}>
              <p style={{ marginBottom: 8 }}>
                {selected === currentQuestion.answer
                  ? "✅ ¡Correcto!"
                  : selected
                    ? `❌ Incorrecto. Respuesta correcta: ${currentQuestion.answer}`
                    : `⏱️ Tiempo agotado! La respuesta correcta era: ${currentQuestion.answer}`}
              </p>
              {currentQuestion.note && <p style={styles.note}>{currentQuestion.note}</p>}
              <div style={styles.references}>
                <strong>Fuente{currentQuestion.references.length > 1 ? "s" : ""} de consulta</strong>
                {currentQuestion.references.map((reference) => (
                  <a key={reference.url} style={styles.referenceLink} href={reference.url} target="_blank" rel="noreferrer">{reference.label}</a>
                ))}
              </div>
              <button style={styles.btnPrimary} onClick={nextQuestion}>
                Siguiente
              </button>
            </div>
          )}
        </div>

        {/* Score */}
        <div style={styles.row}>
          <span style={styles.small}>Puntaje: {score}</span>
          <span style={{ ...styles.small, color: timeLeft <= 10 ? "#dc2626" : "#111" }}>
            Tiempo restante: {timeLeft}s
          </span>
        </div>
      </div>
      </div>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

// FIX 3: Typed as Record<string, CSSProperties> so TypeScript validates every
//         property (including textAlign: "left") against CSSProperties,
//         preventing the "string not assignable" error on spread.
const styles: Record<string, CSSProperties> = {
  screen: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: 16,
    fontFamily: "system-ui, sans-serif",
  },
  container: { maxWidth: 560, margin: "0 auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 1px 3px rgba(0,0,0,.1)",
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: "#111" },
  subtitle: { fontSize: 13, color: "#6b7280", margin: 0, fontStyle: "italic" },
  body: { fontSize: 16, marginBottom: 16, color: "#111" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  small: { fontSize: 13, fontWeight: 600, color: "#111" },
  question: { fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111" },
  optionsGrid: { display: "grid", gap: 8 },
  optionBtn: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    textAlign: "left",   // ✅ valid because styles is typed as CSSProperties
    fontSize: 14,
    transition: "background .15s",
  },
  feedback: { marginTop: 16 },
  note: { fontSize: 14, color: "#374151", lineHeight: 1.5, margin: "8px 0" },
  references: { display: "grid", gap: 5, fontSize: 13, margin: "12px 0", overflowWrap: "anywhere" },
  referenceLink: { color: "#1d4ed8", textDecoration: "underline" },
  btnPrimary: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 20px",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
  },
  btnOutline: {
    background: "#fff",
    color: "#111",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    padding: "8px 16px",
    cursor: "pointer",
    fontSize: 14,
  },
};
