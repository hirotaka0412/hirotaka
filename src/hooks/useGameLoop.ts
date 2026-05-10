import { useState, useEffect, useCallback } from 'react';
import { CellType } from '../utils/maps';
import type { MapLayout } from '../utils/maps';
import { GHOST_COLORS, getNextGhostMove } from '../utils/ai';
import type { GhostEntity } from '../utils/ai';

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'NONE';

interface Position {
  row: number;
  col: number;
}

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export const DIFFICULTY_CONFIG = {
  EASY: { ghostSpeed: 300, pacmanSpeed: 200, frightenedDuration: 10000 },
  MEDIUM: { ghostSpeed: 220, pacmanSpeed: 200, frightenedDuration: 8000 },
  HARD: { ghostSpeed: 160, pacmanSpeed: 160, frightenedDuration: 5000 },
} as const;

const INITIAL_GHOSTS: GhostEntity[] = [
  { id: 'blinky', row: 9, col: 9, color: GHOST_COLORS.BLINKY, direction: 'LEFT', targetRow: 0, targetCol: 0 },
  { id: 'pinky', row: 9, col: 8, color: GHOST_COLORS.PINKY, direction: 'UP', targetRow: 0, targetCol: 0 },
  { id: 'inky', row: 9, col: 10, color: GHOST_COLORS.INKY, direction: 'RIGHT', targetRow: 0, targetCol: 0 },
  { id: 'clyde', row: 8, col: 9, color: GHOST_COLORS.CLYDE, direction: 'DOWN', targetRow: 0, targetCol: 0 },
];

export const useGameLoop = (initialMap: MapLayout, difficulty: Difficulty) => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const [map, setMap] = useState<MapLayout>(initialMap);
  const [pacman, setPacman] = useState<Position>({ row: 15, col: 9 });
  const [ghosts, setGhosts] = useState<GhostEntity[]>(INITIAL_GHOSTS);
  const [direction, setDirection] = useState<Direction>('NONE');
  const [nextDirection, setNextDirection] = useState<Direction>('NONE');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isFrightened, setIsFrightened] = useState(false);
  const [dotsRemaining, setDotsRemaining] = useState(() => {
    return initialMap.flat().filter(cell => cell === CellType.Dot || cell === CellType.PowerPellet).length;
  });

  const movePacman = useCallback(() => {
    if (gameOver) return;
    let nextRow = pacman.row;
    let nextCol = pacman.col;
    let currentDir = direction;

    if (nextDirection !== 'NONE' && nextDirection !== direction) {
      let turnRow = pacman.row;
      let turnCol = pacman.col;
      if (nextDirection === 'UP') turnRow--;
      else if (nextDirection === 'DOWN') turnRow++;
      else if (nextDirection === 'LEFT') turnCol--;
      else if (nextDirection === 'RIGHT') turnCol++;

      if (map[turnRow] && map[turnRow][turnCol] !== CellType.Wall) {
        currentDir = nextDirection;
        setDirection(nextDirection);
        setNextDirection('NONE');
        nextRow = turnRow;
        nextCol = turnCol;
      }
    }

    if (currentDir === 'NONE') return;

    if (nextRow === pacman.row && nextCol === pacman.col) {
      let contRow = pacman.row;
      let contCol = pacman.col;
      if (currentDir === 'UP') contRow--;
      else if (currentDir === 'DOWN') contRow++;
      else if (currentDir === 'LEFT') contCol--;
      else if (currentDir === 'RIGHT') contCol++;

      if (map[contRow] && map[contRow][contCol] !== CellType.Wall) {
        nextRow = contRow;
        nextCol = contCol;
      } else {
        setDirection('NONE');
      }
    }

    if (nextCol < 0) nextCol = map[0].length - 1;
    else if (nextCol >= map[0].length) nextCol = 0;

    const cellValue = map[nextRow][nextCol];
    if (cellValue === CellType.Dot || cellValue === CellType.PowerPellet) {
      const newMap = [...map.map(row => [...row])];
      newMap[nextRow][nextCol] = CellType.Empty;
      setMap(newMap);
      setScore(prev => prev + (cellValue === CellType.Dot ? 10 : 50));
      setDotsRemaining(prev => prev - 1);
      
      if (cellValue === CellType.PowerPellet) {
        setIsFrightened(true);
        setTimeout(() => setIsFrightened(false), config.frightenedDuration);
      }
    }
    setPacman({ row: nextRow, col: nextCol });
  }, [pacman, direction, nextDirection, map, gameOver, config.frightenedDuration]);

  const moveGhosts = useCallback(() => {
    if (gameOver || direction === 'NONE') return;
    const blinky = ghosts.find(g => g.id === 'blinky') || null;
    const newGhosts = ghosts.map(ghost => {
      const nextDir = getNextGhostMove(ghost, { ...pacman, direction }, blinky, map);
      let gr = ghost.row;
      let gc = ghost.col;
      if (nextDir === 'UP') gr--;
      else if (nextDir === 'DOWN') gr++;
      else if (nextDir === 'LEFT') gc--;
      else if (nextDir === 'RIGHT') gc++;
      if (gc < 0) gc = map[0].length - 1;
      else if (gc >= map[0].length) gc = 0;
      return { ...ghost, row: gr, col: gc, direction: nextDir };
    });
    setGhosts(newGhosts);

    newGhosts.forEach(ghost => {
      if (ghost.row === pacman.row && ghost.col === pacman.col) {
        if (isFrightened) {
          setScore(prev => prev + 200);
          setGhosts(prev => prev.map(g => g.id === ghost.id ? { ...g, row: 9, col: 9 } : g));
        } else {
          setGameOver(true);
        }
      }
    });
  }, [pacman, direction, map, gameOver, ghosts, isFrightened]);

  useEffect(() => {
    const interval = setInterval(movePacman, config.pacmanSpeed);
    return () => clearInterval(interval);
  }, [movePacman, config.pacmanSpeed]);

  useEffect(() => {
    const interval = setInterval(moveGhosts, config.ghostSpeed);
    return () => clearInterval(interval);
  }, [moveGhosts, config.ghostSpeed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w': setNextDirection('UP'); break;
        case 'ArrowDown':
        case 's': setNextDirection('DOWN'); break;
        case 'ArrowLeft':
        case 'a': setNextDirection('LEFT'); break;
        case 'ArrowRight':
        case 'd': setNextDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return { map, pacman, ghosts, direction, score, gameOver, isFrightened, dotsRemaining, setNextDirection };
};
