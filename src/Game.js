import React, { useState, useEffect } from "react";
import questions from "./QuestionData";
import "./Game.css";

function Game({ user, goHome, onLogout }) {
  // ---------------- STATES ----------------
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameOver, setGameOver] = useState(false);

  // ---------------- TIMER ----------------
  useEffect(() => {
    if (gameOver) return;

    if (timeLeft === 0) {
      nextQuestion();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameOver]);

  // ---------------- CHECK ANSWER ----------------
  const checkAnswer = (option) => {
    if (option === questions[currentQ].answer) {
      setScore((prev) => prev + 10);
    }
    nextQuestion();
  };

  // ---------------- NEXT QUESTION ----------------
  const nextQuestion = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((prev) => prev + 1);
      setTimeLeft(15);
    } else {
      setGameOver(true);
    }
  };

  // ---------------- RESTART GAME ----------------
  const restartGame = () => {
    setCurrentQ(0);
    setScore(0);
    setTimeLeft(15);
    setGameOver(false);
  };

  // ---------------- GAME OVER SCREEN ----------------
  if (gameOver) {
    return (
      <div className="game">
        <h1>🎉 Game Over</h1>
        <h2>{user}'s Final Score: {score}</h2>

        <button onClick={restartGame}>
          🔄 Play Again
        </button>

        <br /><br />

        <button onClick={goHome}>
          🏠 Back to Home
        </button>

        <br /><br />

        <button onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    );
  }

  // ---------------- GAME SCREEN ----------------
  return (
    <div className="game">
      <h2>Welcome, {user} 👋</h2>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={goHome}>🏠 Home</button>
        <button onClick={onLogout} style={{ marginLeft: "10px" }}>
          Logout
        </button>
      </div>

      <h3>
        Question {currentQ + 1} / {questions.length}
      </h3>

      <h3>Score: {score}</h3>
      <h3>⏳ Time Left: {timeLeft}s</h3>

      <h1>{questions[currentQ].question}</h1>

      <div className="options">
        {questions[currentQ].options.map((opt, index) => (
          <button
            key={index}
            onClick={() => checkAnswer(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Game;