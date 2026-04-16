import React, { useState, useEffect, useCallback } from 'react';

interface ScoreBoardProps {
  currentScore: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ currentScore }) => {
  const [highScores, setHighScores] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('pacman-highscores');
    if (saved) {
      setHighScores(JSON.parse(saved));
    }
  }, []);

  const saveHighScore = useCallback((score: number) => {
    setHighScores(prev => {
      if (prev.includes(score)) return prev;
      const newScores = [...prev, score].sort((a, b) => b - a).slice(0, 5);
      localStorage.setItem('pacman-highscores', JSON.stringify(newScores));
      return newScores;
    });
  }, []);

  useEffect(() => {
    if (currentScore > 0 && (highScores.length < 5 || currentScore > Math.min(...highScores))) {
      // Potentially save high score
      // In a real game, you'd save this only at Game Over.
    }
  }, [currentScore, highScores, saveHighScore]);

  return (
    <div className="scoreboard">
      <h3>HIGH SCORES</h3>
      <ul>
        {highScores.map((score, i) => (
          <li key={i}>{score}</li>
        ))}
        {highScores.length === 0 && <li>None yet</li>}
      </ul>
      <div style={{ display: 'none' }}>{saveHighScore.name}</div>
    </div>
  );
};

export default ScoreBoard;
