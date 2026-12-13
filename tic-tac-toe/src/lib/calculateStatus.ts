import type { Player, Squares } from './types';

export function calculateTurns(squares: Squares): number {
  return squares.filter((square) => !square).length;
}

export function calculateStatus(
  winner: Player | null,
  turns: number,
  nextPlayerName: string,
  winnerName: string | null,
): string {
  if (!winner && !turns) {
    return 'Ничья — раунд переигрывается';
  }
  if (winner && winnerName) {
    return `Победитель раунда: ${winnerName} (${winner})`;
  }
  return `Следующий ход: ${nextPlayerName}`;
}
