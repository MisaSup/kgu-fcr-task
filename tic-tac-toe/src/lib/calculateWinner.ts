import type { Player, Squares } from "./types";

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function calculateWinner(squares: Squares): Player | null {
  for (const [a, b, c] of lines) {
    const player = squares[a];
    if (player && player === squares[b] && player === squares[c]) return player;
  }
  return null;
}
