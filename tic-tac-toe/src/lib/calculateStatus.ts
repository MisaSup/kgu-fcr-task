import type { Player } from './types';

type StatusParams = {
  winner: Player | null;
  turns: number;
  player: Player;
  playerNames: Record<Player, string>;
};

export function calculateStatus({
  winner,
  turns,
  player,
  playerNames,
}: StatusParams): string {
  if (!winner && !turns) {
    return 'Ничья';
  }
  if (winner) {
    return `Победитель: ${playerNames[winner]} (${winner})`;
  }
  return `Следующий ход: ${playerNames[player]} (${player})`;
}
