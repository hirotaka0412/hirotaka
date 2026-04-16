import React from 'react';
import '../styles/game.css';

interface PacManProps {
  row: number;
  col: number;
  direction: string;
}

const PacMan: React.FC<PacManProps> = ({ row, col, direction }) => {
  const rotation = {
    'RIGHT': 0,
    'DOWN': 90,
    'LEFT': 180,
    'UP': 270,
  }[direction] || 0;

  return (
    <div 
      className="pacman" 
      style={{
        position: 'absolute',
        top: `calc(${row} * var(--cell-size) + 4px)`,
        left: `calc(${col} * var(--cell-size) + 4px)`,
        transform: `rotate(${rotation}deg)`,
        transition: 'all 0.1s linear'
      }}
    >
      <div className="pacman-body">
        <div className="pacman-mouth"></div>
      </div>
    </div>
  );
};

export default PacMan;
