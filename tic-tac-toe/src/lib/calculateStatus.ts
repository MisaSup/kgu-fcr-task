import type { Player, PlayerNames, Squares } from './types';

export function calculateTurns(squares: Squares): number {
  return squares.filter((square) => !square).length;
}

export function calculateStatus(
  winner: Player | null,
  turns: number,
  player: Player,
  playerNames?: PlayerNames,
): string {
  const getLabel = (symbol: Player) => {
    const name = playerNames?.[symbol];
    return name ? `${name} (${symbol})` : symbol;
  };

  if (!winner && !turns) {
    return 'Ничья!';
  }

  if (winner) {
    return `Победил в раунде: ${getLabel(winner)}`;
  }

  return `Следующий ход: ${getLabel(player)}`;
}
