import { Text } from '@mantine/core';
import { calculateStatus } from '../lib/calculateStatus';
import { calculateTurns, calculateWinner } from '../lib/calculateWinner';
import type { Player, Squares } from '../lib/types';
import { Square } from './Square';
import styles from './Board.module.css';

type BoardProps = {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
  playerNames: Record<Player, string>;
  isRoundOver: boolean;
};

export function Board({
  xIsNext,
  squares,
  onPlay,
  playerNames,
  isRoundOver,
}: BoardProps) {
  const player: Player = xIsNext ? 'X' : 'O';
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const status = calculateStatus({ winner, turns, player, playerNames });

  function handleClick(index: number) {
    if (isRoundOver || winner || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = player;
    onPlay(nextSquares);
  }

  return (
    <div className={styles.wrapper}>
      <Text fw={500} size="md">
        {status}
      </Text>
      <div className={styles.board}>
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
            disabled={isRoundOver || Boolean(winner) || Boolean(square)}
          />
        ))}
      </div>
    </div>
  );
}
