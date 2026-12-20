import type { Player, Squares } from './types';
import { calculateWinner } from './calculateWinner';

export function calculateStatus(
  squares: Squares,
  xIsNext: boolean,
  playerNames: Record<Player, string>
): string {
  const winner = calculateWinner(squares);
  if (winner) {
    return `Победитель раунда: ${playerNames[winner]} (${winner})`;
  }
  if (squares.every((square) => square !== null)) {
    return 'Ничья! Очки не начисляются, раунд переигрывается';
  }
  const nextPlayer: Player = xIsNext ? 'X' : 'O';
  return `Следующий ход: ${playerNames[nextPlayer]} (${nextPlayer})`;
}
