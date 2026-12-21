import type { Player, PlayerNames, Squares } from './types';

export function calculateTurns(squares: Squares): number {
  return squares.filter((square) => square === null).length;
}

export function calculateStatus(
  winner: Player | null,
  turns: number,
  nextPlayer: Player,
  playerNames: PlayerNames
): string {
  if (winner) {
    return `Победитель раунда: ${playerNames[winner]} (${winner})`;
  }
  if (turns === 0) {
    return 'Ничья! Раунд можно переиграть';
  }
  return `Следующий ход: ${playerNames[nextPlayer]} (${nextPlayer})`;
}
