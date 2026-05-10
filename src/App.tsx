import { useState } from 'react';
import GameBoard from './components/GameBoard';
import PacMan from './components/PacMan';
import Ghost from './components/Ghost';
import ScoreBoard from './components/ScoreBoard';
import CameraControls from './components/CameraControls';
import { useGameLoop } from './hooks/useGameLoop';
import type { Difficulty } from './hooks/useGameLoop';
import { CLASSIC_MAP } from './utils/maps';
import './styles/game.css';

function GameContent({ difficulty, isCameraMode, onBack }: { difficulty: Difficulty; isCameraMode: boolean; onBack: () => void }) {
  const { map, pacman, ghosts, direction, score, gameOver, isFrightened, dotsRemaining, setNextDirection } = useGameLoop(CLASSIC_MAP, difficulty);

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
        <div className="side-panel">
          <ScoreBoard currentScore={score} />
          {isCameraMode && (
            <div className="camera-section">
              <h3>Camera Control</h3>
              <CameraControls onDirectionChange={setNextDirection} />
              <p className="hint">Point your index finger and move it!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [isCameraMode, setIsCameraMode] = useState(false);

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
          
          <div className="mode-toggle">
            <label>
              <input 
                type="checkbox" 
                checked={isCameraMode} 
                onChange={(e) => setIsCameraMode(e.target.checked)} 
              />
              Use Camera Control (Experimental)
            </label>
          </div>

          <div className="controls-hint">
            <p>Arrows or WASD to move</p>
            {isCameraMode && <p>Camera mode enabled: Use your finger!</p>}
          </div>
        </div>
      ) : (
        <GameContent difficulty={difficulty} isCameraMode={isCameraMode} onBack={() => setDifficulty(null)} />
      )}
      
      <div className="game-footer">
        <p>© 2026 Pac-Man Clone</p>
      </div>
    </div>
  );
}

export default App;
