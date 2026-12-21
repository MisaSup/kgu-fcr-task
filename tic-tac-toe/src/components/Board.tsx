import { Text } from '@mantine/core';
import { calculateStatus, calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { PlayerNames, Squares } from '../lib/types';
import Square from './Square';
import styles from './Board.module.css';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
  playerNames: PlayerNames;
  disabled?: boolean;
}

export default function Board({
  xIsNext,
  squares,
  onPlay,
  playerNames,
  disabled = false,
}: BoardProps) {
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const player = xIsNext ? 'X' : 'O';
  const status = calculateStatus(winner, turns, player, playerNames);

  function handleClick(index: number) {
    if (disabled || squares[index] || winner) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = player;
    onPlay(nextSquares);
  }

  return (
    <div className={styles.wrapper}>
      <Text fw={600}>{status}</Text>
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
