import React from 'react';
import '../styles/game.css';

interface GhostProps {
  row: number;
  col: number;
  color: string;
  isFrightened: boolean;
}

const Ghost: React.FC<GhostProps> = ({ row, col, color, isFrightened }) => {
  return (
    <div 
      className="ghost" 
      style={{
        position: 'absolute',
        top: `calc(${row} * var(--cell-size) + 4px)`,
        left: `calc(${col} * var(--cell-size) + 4px)`,
        transition: 'all 0.15s linear'
      }}
    >
      <div 
        className="ghost-body"
        style={{
          backgroundColor: isFrightened ? '#0000ff' : color,
          boxShadow: `0 0 10px ${isFrightened ? '#0000ff' : color}`,
        }}
      >
        <div className="ghost-eyes">
          <div className="eye left"></div>
          <div className="eye right"></div>
        </div>
      </div>
    </div>
  );
};

export default Ghost;
