import React, { useState } from "react";
import "./App.css";

function NumberGuessingGame() {
  const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 10) + 1);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("🎯 I’m thinking of a number between 1 and 10... can you guess it?");
  const [guessedCorrectly, setGuessedCorrectly] = useState(false);

  const handleGuess = () => {
    const numericGuess = parseInt(guess, 10);
    if (isNaN(numericGuess)) {
      setMessage("⚠️ Please enter a valid number.");
      return;
    }

    setAttempts(prev => prev + 1);

    if (numericGuess === randomNumber) {
      setMessage(`✅ Correct! You guessed the number in ${attempts + 1} tries 🎉`);
      setGuessedCorrectly(true);
    } else if (numericGuess < randomNumber) {
      setMessage("📉 Too low! Try again.");
    } else {
      setMessage("📈 Too high! Try again.");
    }
    setGuess("");
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 10) + 1);
    setGuess("");
    setAttempts(0);
    setMessage("🎯 I’m thinking of a number between 1 and 10... can you guess it?");
    setGuessedCorrectly(false);
  };

  return (
    <div className="game-card">
      <h1>🎮 Number Guessing Game</h1>
      <p className={`message ${guessedCorrectly ? "correct" : "wrong"}`}>{message}</p>

      {!guessedCorrectly && (
        <div>
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Enter your guess"
          />
          <button className="guess" onClick={handleGuess}>Guess</button>
        </div>
      )}

      {guessedCorrectly && (
        <button className="reset" onClick={resetGame}>🔄 Play Again</button>
      )}

      <p className="attempts">Attempts: {attempts}</p>
    </div>
  );
}

export default NumberGuessingGame;
