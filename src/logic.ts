import type { Cells, Mark } from "./types";
export function winner(cells: Cells) {
  for (const [a, b, c] of [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]) {
    if (cells[a] && cells[a] === cells[b] && cells[b] === cells[c])
      return cells[a];
  }
  return null;
}
export function status(cells: Cells, next: Mark, names = { X: "X", O: "O" }) {
  const win = winner(cells);
  return win
    ? "Победитель: " + names[win]
    : cells.includes(null)
      ? "Ход: " + names[next]
      : "Ничья";
}
