import { Text } from '@mantine/core';
import { calculateStatus } from '../lib/calculateStatus';
import { calculateTurns, calculateWinner } from '../lib/calculateWinner';
import type { Player, PlayerNames, Squares } from '../lib/types';
import Square from './Square';
import styles from './Board.module.css';

interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  players: PlayerNames;
  onPlay: (nextSquares: Squares) => void;
  disabled?: boolean;
}

export default function Board({
  xIsNext,
  squares,
  players,
  onPlay,
  disabled = false,
}: BoardProps) {
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const nextPlayer: Player = xIsNext ? 'X' : 'O';
  const status = calculateStatus(winner, turns, nextPlayer, players);

  function handleClick(index: number) {
    if (disabled || winner || squares[index]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[index] = nextPlayer;
    onPlay(nextSquares);
  }

  return (
    <div>
      <Text fw={600} className={styles.status}>
        {status}
      </Text>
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
