import { Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import { useGameStore } from '../store/gameStore';
import Board from './Board';
import styles from './Game.module.css';
import SettingsModal from './SettingsModal';

export default function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const playerNames = useGameStore((state) => state.playerNames);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scores = useGameStore((state) => state.scores);
  const roundFinished = useGameStore((state) => state.roundFinished);

  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const finishRound = useGameStore((state) => state.finishRound);
  const nextRound = useGameStore((state) => state.nextRound);
  const resetMatch = useGameStore((state) => state.resetMatch);
  const applySettings = useGameStore((state) => state.applySettings);

  const [opened, { open, close }] = useDisclosure(false);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const winsNeeded = Math.ceil(totalRounds / 2);
  const matchWinner =
    scores.X >= winsNeeded ? 'X' : scores.O >= winsNeeded ? 'O' : null;

  const roundWinner = calculateWinner(currentSquares);
  const turnsLeft = calculateTurns(currentSquares);
  const isDraw = !roundWinner && turnsLeft === 0;

  function handlePlay(nextSquares: Squares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const winner = calculateWinner(nextSquares);
    const remainingTurns = calculateTurns(nextSquares);
    if (winner || remainingTurns === 0) {
      finishRound(winner);
    }
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((_squares, move) => {
    const description = move > 0 ? `Ход #${move}` : 'К началу раунда';
    return (
      <li key={move}>
        <Button
          type="button"
          size="xs"
          variant={move === currentMove ? 'filled' : 'light'}
          onClick={() => jumpTo(move)}
        >
          {description}
        </Button>
      </li>
    );
  });

  return (
    <div className={styles.container}>
      <Stack gap="lg">
        <Group justify="space-between" align="center">
          <Title order={2}>Крестики-нолики</Title>
          <Button type="button" variant="light" onClick={open}>
            Настройки
          </Button>
        </Group>

        <Paper withBorder p="md" radius="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Stack gap={2}>
              <Text fw={600} size="sm">
                Раунд {currentRound} · до {winsNeeded} побед (из {totalRounds})
              </Text>
              <Text size="md" fw={700}>
                {playerNames.X} (X) {scores.X} : {scores.O} {playerNames.O} (O)
              </Text>
            </Stack>

            {matchWinner && (
              <Group gap="sm">
                <Text fw={700} c="teal">
                  Победитель матча: {playerNames[matchWinner]} ({matchWinner})
                </Text>
                <Button type="button" onClick={resetMatch}>
                  Новый матч
                </Button>
              </Group>
            )}

            {!matchWinner && roundFinished && (
              <Button type="button" onClick={() => nextRound(isDraw)}>
                {isDraw ? 'Переиграть раунд' : 'Следующий раунд'}
              </Button>
            )}
          </Group>
        </Paper>

        <div className={styles.gameArea}>
          <div className={styles.boardSection}>
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
              playerNames={playerNames}
            />
          </div>

          <div className={styles.infoSection}>
            <Text fw={600} size="sm">
              История ходов
            </Text>
            <ol className={styles.moves}>{moves}</ol>
          </div>
        </div>
      </Stack>

      <SettingsModal
        opened={opened}
        onClose={close}
        playerNames={playerNames}
        totalRounds={totalRounds}
        onSave={applySettings}
      />
    </div>
  );
}
