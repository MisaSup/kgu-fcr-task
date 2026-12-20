import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Board } from './Board';
import { SettingsModal } from './SettingsModal';
import { useGameStore } from '../store/gameStore';
import { calculateWinner } from '../lib/calculateWinner';
import { calculateStatus } from '../lib/calculateStatus';
import type { Squares } from '../lib/types';
import styles from './Game.module.css';

export function Game() {
  const [opened, { open, close }] = useDisclosure(false);

  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const playerNames = useGameStore((state) => state.playerNames);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scores = useGameStore((state) => state.scores);
  const roundFinished = useGameStore((state) => state.roundFinished);
  const matchWinner = useGameStore((state) => state.matchWinner);

  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const recordRoundResult = useGameStore((state) => state.recordRoundResult);
  const nextRound = useGameStore((state) => state.nextRound);
  const startNewMatch = useGameStore((state) => state.startNewMatch);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winner = calculateWinner(currentSquares);
  const isDraw = !winner && currentSquares.every((sq) => sq !== null);
  const status = calculateStatus(currentSquares, xIsNext, playerNames);
  const winsNeeded = Math.ceil(totalRounds / 2);

  function handlePlay(nextSquares: Squares) {
    if (roundFinished || matchWinner) {
      return;
    }

    const nextHistory = history.slice(0, currentMove + 1).concat([nextSquares]);
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const moveWinner = calculateWinner(nextSquares);
    const moveIsDraw = !moveWinner && nextSquares.every((sq) => sq !== null);
    if (moveWinner || moveIsDraw) {
      recordRoundResult(moveWinner);
    }
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  return (
    <div className={styles.game}>
      <Group justify="space-between" w="100%" maw={640}>
        <Title order={2}>Крестики-нолики</Title>
        <Button variant="light" onClick={open}>
          Настройки
        </Button>
      </Group>

      <Stack gap={6} align="center">
        <Text fw={600}>
          Раунд {currentRound} из {totalRounds} (победа при {winsNeeded})
        </Text>
        <Text>
          Счёт: {playerNames.X} (X) {scores.X} — {scores.O} {playerNames.O} (O)
        </Text>
        <Text size="lg" fw={500}>
          {matchWinner
            ? `Матч выиграл: ${playerNames[matchWinner]} (${matchWinner})!`
            : status}
        </Text>
      </Stack>

      <div className={styles.boardSection}>
        <Stack align="center" gap="md">
          <Board
            xIsNext={xIsNext}
            squares={currentSquares}
            onPlay={handlePlay}
          />

          {roundFinished && !matchWinner && (
            <Button onClick={() => nextRound(isDraw)}>
              {isDraw ? 'Переиграть раунд' : 'Следующий раунд'}
            </Button>
          )}

          {matchWinner && (
            <Button color="green" onClick={() => startNewMatch()}>
              Новый матч
            </Button>
          )}
        </Stack>

        <Stack gap="xs" miw={180}>
          <Text fw={600}>История ходов</Text>
          {history.map((_, move) => {
            const label =
              move > 0 ? `Перейти к ходу #${move}` : 'К началу раунда';
            return (
              <Button
                key={move}
                variant={move === currentMove ? 'filled' : 'subtle'}
                size="xs"
                onClick={() => jumpTo(move)}
              >
                {label}
              </Button>
            );
          })}
        </Stack>
      </div>

      <SettingsModal
        opened={opened}
        onClose={close}
        initialNames={playerNames}
        initialRounds={totalRounds}
        onSave={({ playerNames: names, totalRounds: rounds }) =>
          startNewMatch(names, rounds)
        }
      />
    </div>
  );
}
