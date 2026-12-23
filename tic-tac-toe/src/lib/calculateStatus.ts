import type { Player, PlayerNames } from './types';

export function calculateStatus(
  winner: Player | null,
  turns: number,
  nextPlayer: Player,
  players: PlayerNames,
): string {
  if (winner) {
    return `Победитель раунда: ${players[winner]} (${winner})`;
  }
  if (turns === 0) {
    return 'Ничья — раунд переигрывается';
  }
  return `Ход игрока: ${players[nextPlayer]} (${nextPlayer})`;
}
