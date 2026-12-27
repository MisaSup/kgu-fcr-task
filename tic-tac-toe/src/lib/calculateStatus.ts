import type { Player, Squares } from "./types";
import { calculateWinner } from "./calculateWinner";

export type GameStatus =
  | { kind: "win"; winner: Player }
  | { kind: "draw" }
  | { kind: "next"; nextPlayer: Player };

export const calculateStatus = (
  squares: Squares,
  xIsNext: boolean,
): GameStatus => {
  const winner = calculateWinner(squares);
  if (winner) return { kind: "win", winner };
  if (squares.every((value) => value !== null)) return { kind: "draw" };
  return { kind: "next", nextPlayer: xIsNext ? "X" : "O" };
};

export const formatStatus = (status: GameStatus): string => {
  switch (status.kind) {
    case "win":
      return `Победитель: ${status.winner}`;
    case "draw":
      return "Ничья";
    case "next":
      return `Следующий ход: ${status.nextPlayer}`;
  }
};