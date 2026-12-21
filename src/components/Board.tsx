import { Text } from '@mantine/core';
import { calculateStatus, calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { PlayerNames, Squares } from '../lib/types';
import styles from './Board.module.css';
import { Square } from './Square';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  playerNames: PlayerNames;
  isLocked?: boolean;
  onPlay: (nextSquares: Squares) => void;
}

export function Board({
  xIsNext,
  squares,
  playerNames,
  isLocked = false,
  onPlay,
}: BoardProps) {
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const nextPlayer = xIsNext ? 'X' : 'O';
  const status = calculateStatus(winner, turns, nextPlayer, playerNames);

  function handleClick(index: number): void {
    if (isLocked || winner || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = nextPlayer;
    onPlay(nextSquares);
  }

  return (
    <div className={styles.wrapper}>
      <Text fw={600} size="lg" ta="center">
        {status}
      </Text>
      <div className={styles.grid}>
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            disabled={isLocked || winner !== null || square !== null}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </div>
  );
}
