import { Square } from './Square';
import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import styles from './Board.module.css';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
}

export function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(index: number) {
    if (calculateWinner(squares) || squares[index]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  return (
    <div className={styles.board}>
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onSquareClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
}
