import type { Squares } from "../lib/types";
import { calculateWinner } from "../lib/calculateWinner";
import { calculateStatus, formatStatus } from "../lib/calculateStatus";
import { Square } from "./Square";
import styles from "./Board.module.css";

type BoardProps = {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
};

export const Board = ({ xIsNext, squares, onPlay }: BoardProps) => {
  const handleClick = (index: number) => {
    if (calculateWinner(squares) || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  };

  const statusText = formatStatus(calculateStatus(squares, xIsNext));

  return (
    <>
      <div className={styles.status}>{statusText}</div>
      <div className={styles.board}>
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </>
  );
};