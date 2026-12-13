import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import Square from './Square';
import styles from './Board.module.css';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
  status: string;
  disabled?: boolean;
}

export default function Board({
  xIsNext,
  squares,
  onPlay,
  status,
  disabled = false,
}: BoardProps) {
  function handleClick(i: number) {
    if (disabled || calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.status}>{status}</div>
      <div className={styles.grid}>
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}
