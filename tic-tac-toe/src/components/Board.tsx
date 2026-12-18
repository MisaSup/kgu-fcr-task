import { calculateWinner } from "../lib/calculateWinner";
import type { Squares } from "../lib/types";
import Square from "./Square";
import styles from "./Board.module.css";

interface Props {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (next: Squares) => void;
}

export default function Board({ xIsNext, squares, onPlay }: Props) {
  const winner = calculateWinner(squares);

  function play(index: number) {
    if (winner || squares[index]) return;
    const next = [...squares];
    next[index] = xIsNext ? "X" : "O";
    onPlay(next);
  }

  return (
    <div className={styles.board} role="group" aria-label="Игровая доска">
      {squares.map((value, index) => (
        <Square key={index} index={index} value={value}
          disabled={winner !== null || value !== null} onClick={() => play(index)} />
      ))}
    </div>
  );
}
