import type { Player, Squares } from './types';

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function calculateWinner(squares: Squares): Player | null {
  for (const [a, b, c] of WINNING_LINES) {
    const value = squares[a];
    if (value && value === squares[b] && value === squares[c]) {
      return value;
    }
  }
  return null;
}

export function calculateTurns(squares: Squares): number {
  return squares.filter((square) => !square).length;
}
