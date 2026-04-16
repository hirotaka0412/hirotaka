import type { Direction } from '../hooks/useGameLoop';
import { CellType } from './maps';
import type { MapLayout } from './maps';

export interface GhostEntity {
  id: string;
  row: number;
  col: number;
  color: string;
  direction: Direction;
  targetRow: number;
  targetCol: number;
}

export const GHOST_COLORS = {
  BLINKY: '#ff0000',
  PINKY: '#ffb8ff',
  INKY: '#00ffff',
  CLYDE: '#ffb852',
};

const getDistance = (r1: number, c1: number, r2: number, c2: number) => {
  return Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(c1 - c2, 2));
};

export const getNextGhostMove = (
  ghost: GhostEntity,
  pacman: { row: number, col: number, direction: Direction },
  blinky: { row: number, col: number } | null,
  map: MapLayout
): Direction => {
  const directions: Direction[] = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
  const opposites: Record<Direction, Direction> = {
    'UP': 'DOWN',
    'DOWN': 'UP',
    'LEFT': 'RIGHT',
    'RIGHT': 'LEFT',
    'NONE': 'NONE'
  };

  // ターゲットの決定
  let targetRow = pacman.row;
  let targetCol = pacman.col;

  if (ghost.color === GHOST_COLORS.PINKY) {
    if (pacman.direction === 'UP') targetRow -= 4;
    else if (pacman.direction === 'DOWN') targetRow += 4;
    else if (pacman.direction === 'LEFT') targetCol -= 4;
    else if (pacman.direction === 'RIGHT') targetCol += 4;
  } else if (ghost.color === GHOST_COLORS.INKY && blinky) {
    let pRow = pacman.row;
    let pCol = pacman.col;
    if (pacman.direction === 'UP') pRow -= 2;
    else if (pacman.direction === 'DOWN') pRow += 2;
    else if (pacman.direction === 'LEFT') pCol -= 2;
    else if (pacman.direction === 'RIGHT') pCol += 2;
    targetRow = pRow + (pRow - blinky.row);
    targetCol = pCol + (pCol - blinky.col);
  } else if (ghost.color === GHOST_COLORS.CLYDE) {
    const dist = getDistance(ghost.row, ghost.col, pacman.row, pacman.col);
    if (dist < 8) {
      targetRow = map.length - 1;
      targetCol = 0;
    }
  }

  let bestDir: Direction = ghost.direction;
  let minDistance = Infinity;
  let validMoves: Direction[] = [];

  directions.forEach(dir => {
    let nr = ghost.row;
    let nc = ghost.col;
    if (dir === 'UP') nr--;
    else if (dir === 'DOWN') nr++;
    else if (dir === 'LEFT') nc--;
    else if (dir === 'RIGHT') nc++;

    // トンネル対応
    if (nc < 0) nc = map[0].length - 1;
    else if (nc >= map[0].length) nc = 0;

    if (map[nr] && map[nr][nc] !== CellType.Wall) {
      validMoves.push(dir);
      
      // 原則として逆走はしない
      if (dir === opposites[ghost.direction] && validMoves.length > 1) return;

      const dist = getDistance(nr, nc, targetRow, targetCol);
      if (dist < minDistance) {
        minDistance = dist;
        bestDir = dir;
      }
    }
  });

  // もし現在の方向が壁にぶつかる、または逆走しか道がない場合
  if (!validMoves.includes(bestDir) || (bestDir === opposites[ghost.direction] && validMoves.length > 1)) {
    bestDir = validMoves.filter(d => d !== opposites[ghost.direction])[0] || validMoves[0] || 'NONE';
  }

  return bestDir;
};
