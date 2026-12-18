import { calculateWinner } from "./calculateWinner";
import type { Player, Settings, Squares } from "./types";

export function playerName(player: Player, settings: Settings): string {
  return player === "X" ? settings.xName : settings.oName;
}

export function calculateStatus(squares: Squares, player: Player, settings: Settings): string {
  const winner = calculateWinner(squares);
  if (winner) return `Победитель раунда: ${playerName(winner, settings)} (${winner})`;
  if (squares.every(Boolean)) return "Ничья. Раунд переигрывается.";
  return `Следующий ход: ${playerName(player, settings)} (${player})`;
}
