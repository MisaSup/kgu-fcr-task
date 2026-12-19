import { calculateStatus, calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { Player, PlayerNames, Squares } from '../lib/types';
import styles from './Board.module.css';
import Square from './Square';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
  playerNames: PlayerNames;
}

export default function Board({
  xIsNext,
  squares,
  onPlay,
  playerNames,
}: BoardProps) {
  const player: Player = xIsNext ? 'X' : 'O';
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const status = calculateStatus(winner, turns, player, playerNames);

  function handleClick(index: number) {
    if (winner || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = player;
    onPlay(nextSquares);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.status}>{status}</div>
      <div className={styles.board}>
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </div>
  );
}
