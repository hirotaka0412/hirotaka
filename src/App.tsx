import { useState } from 'react';
import GameBoard from './components/GameBoard';
import PacMan from './components/PacMan';
import Ghost from './components/Ghost';
import ScoreBoard from './components/ScoreBoard';
import { useGameLoop } from './hooks/useGameLoop';
import type { Difficulty } from './hooks/useGameLoop';
import { CLASSIC_MAP } from './utils/maps';
import './styles/game.css';

function GameContent({ difficulty, onBack }: { difficulty: Difficulty; onBack: () => void }) {
  const { map, pacman, ghosts, direction, score, gameOver, isFrightened, dotsRemaining } = useGameLoop(CLASSIC_MAP, difficulty);

  return (
    <>
      <div className="game-header">
        <h1>PAC-MAN ({difficulty})</h1>
        <div className="score">SCORE: {score}</div>
      </div>
      
      <div className="game-layout">
        <div style={{ position: 'relative' }}>
          <GameBoard map={map}>
            <PacMan row={pacman.row} col={pacman.col} direction={direction} />
            {ghosts.map(ghost => (
              <Ghost 
                key={ghost.id} 
                row={ghost.row} 
                col={ghost.col} 
                color={ghost.color} 
                isFrightened={isFrightened} 
              />
            ))}
          </GameBoard>
          
          {(gameOver || dotsRemaining === 0) && (
            <div className="game-over-overlay">
              <h2 style={{ color: dotsRemaining === 0 ? '#00ff00' : '#ff0000' }}>
                {dotsRemaining === 0 ? 'YOU WIN!' : 'GAME OVER'}
              </h2>
              <p>Final Score: {score}</p>
              <div className="overlay-buttons">
                <button onClick={() => window.location.reload()}>RESTART</button>
                <button onClick={onBack} className="secondary">MENU</button>
              </div>
            </div>
          )}
        </div>
        <ScoreBoard currentScore={score} />
      </div>
    </>
  );
}

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  return (
    <div className="game-container">
      {!difficulty ? (
        <div className="start-screen">
          <h1>PAC-MAN</h1>
          <p>Select Difficulty</p>
          <div className="difficulty-buttons">
            <button onClick={() => setDifficulty('EASY')}>EASY</button>
            <button onClick={() => setDifficulty('MEDIUM')}>MEDIUM</button>
            <button onClick={() => setDifficulty('HARD')}>HARD</button>
          </div>
          <div className="controls-hint">
            <p>Arrows or WASD to move</p>
          </div>
        </div>
      ) : (
        <GameContent difficulty={difficulty} onBack={() => setDifficulty(null)} />
      )}
      
      <div className="game-footer">
        <p>© 2026 Pac-Man Clone</p>
      </div>
    </div>
  );
}

export default App;
