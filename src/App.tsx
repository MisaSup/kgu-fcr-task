import { useState } from "react";
export type Mark = "X" | "O";
export type Cells = (Mark | null)[];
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
function Square({
  value,
  onClick,
}: {
  value: Mark | null;
  onClick: () => void;
}) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}
function Board({ cells, play }: { cells: Cells; play: (i: number) => void }) {
  return (
    <>
      {[0, 3, 6].map((start) => (
        <div key={start} className="board-row">
          {cells.slice(start, start + 3).map((value, i) => (
            <Square key={i} value={value} onClick={() => play(start + i)} />
          ))}
        </div>
      ))}
    </>
  );
}
export default function Game() {
  const [history, setHistory] = useState<Cells[]>([Array(9).fill(null)]);
  const [currentMove, jump] = useState(0);
  const cells = history[currentMove],
    next = currentMove % 2 ? "O" : "X";
  function play(i: number) {
    if (cells[i] || winner(cells)) return;
    const updated = cells.slice();
    updated[i] = next;
    setHistory([...history.slice(0, currentMove + 1), updated]);
    jump(currentMove + 1);
  }
  return (
    <main className="game">
      <section className="game-board">
        <div className="status">{status(cells, next)}</div>
        <Board cells={cells} play={play} />
      </section>
      <ol className="game-info">
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => jump(i)}>
              {i ? "К ходу " + i : "В начало"}
            </button>
          </li>
        ))}
      </ol>
    </main>
  );
}
