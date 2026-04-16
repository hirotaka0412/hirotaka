import React from 'react';
import { CellType } from '../utils/maps';
import type { MapLayout } from '../utils/maps';
import '../styles/game.css';

interface GameBoardProps {
  map: MapLayout;
  children?: React.ReactNode;
}

const GameBoard: React.FC<GameBoardProps> = ({ map, children }) => {
  const rows = map.length;
  const cols = map[0].length;

  return (
    <div 
      className="game-board" 
      style={{ 
        gridTemplateColumns: `repeat(${cols}, var(--cell-size))`,
        gridTemplateRows: `repeat(${rows}, var(--cell-size))`
      }}
    >
      {map.map((row, rowIndex) => 
        row.map((cell, colIndex) => {
          let className = 'cell';
          if (cell === CellType.Wall) className += ' wall';
          else if (cell === CellType.Dot) className += ' dot';
          else if (cell === CellType.PowerPellet) className += ' power-pellet';
          
          return (
            <div 
              key={`${rowIndex}-${colIndex}`} 
              className={className}
            />
          );
        })
      )}
      {children}
    </div>
  );
};

export default GameBoard;
