import { useMemo } from 'react';
import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { calculateStatus, calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import { getPlayerName, useGameStore } from '../store/gameStore';
import Board from './Board';
import SettingsModal from './SettingsModal';
import styles from './Game.module.css';

export default function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const playerX = useGameStore((state) => state.playerX);
  const playerO = useGameStore((state) => state.playerO);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scoreX = useGameStore((state) => state.scoreX);
  const scoreO = useGameStore((state) => state.scoreO);
  const roundOutcome = useGameStore((state) => state.roundOutcome);

  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const finishRound = useGameStore((state) => state.finishRound);
  const nextRound = useGameStore((state) => state.nextRound);
  const replayRound = useGameStore((state) => state.replayRound);
  const resetMatch = useGameStore((state) => state.resetMatch);
  const applySettings = useGameStore((state) => state.applySettings);

  const [opened, { open, close }] = useDisclosure(false);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winner = calculateWinner(currentSquares);
  const turns = calculateTurns(currentSquares);

  const winsNeeded = Math.floor(totalRounds / 2) + 1;
  const matchWinner =
    scoreX >= winsNeeded ? playerX : scoreO >= winsNeeded ? playerO : null;

  const nextPlayerLabel = `${xIsNext ? playerX : playerO} (${xIsNext ? 'X' : 'O'})`;
  const roundWinnerName = winner
    ? getPlayerName(winner, playerX, playerO)
    : null;

  const status = matchWinner
    ? `Победитель матча: ${matchWinner}!`
    : calculateStatus(winner, turns, nextPlayerLabel, roundWinnerName);

  const initialSettings = useMemo(
    () => ({ playerX, playerO, totalRounds }),
    [playerX, playerO, totalRounds],
  );

  function handlePlay(nextSquares: Squares) {
    if (roundOutcome !== null || matchWinner !== null) {
      return;
    }

    const nextHistory = history.slice(0, currentMove + 1).concat([nextSquares]);
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const nextWinner = calculateWinner(nextSquares);
    if (nextWinner) {
      finishRound(nextWinner);
    } else if (calculateTurns(nextSquares) === 0) {
      finishRound('draw');
    }
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  return (
    <div className={styles.container}>
      <Stack gap="lg">
        <Group justify="space-between" align="center" wrap="wrap">
          <div>
            <Title order={2}>Крестики-нолики</Title>
            <Text size="sm" c="dimmed">
              Раунд {currentRound} из {totalRounds} (матч до {winsNeeded} побед)
            </Text>
          </div>
          <Group gap="xs">
            <Button variant="light" onClick={open}>
              Настройки
            </Button>
            <Button variant="default" onClick={resetMatch}>
              Новый матч
            </Button>
          </Group>
        </Group>

        <Group gap="md" wrap="wrap">
          <Text fw={600}>
            {playerX} (X): {scoreX}
          </Text>
          <Text c="dimmed">—</Text>
          <Text fw={600}>
            {playerO} (O): {scoreO}
          </Text>
        </Group>

        <div className={styles.layout}>
          <div className={styles.boardSection}>
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
              status={status}
              disabled={roundOutcome !== null || matchWinner !== null}
            />

            {matchWinner ? (
              <Button color="teal" onClick={resetMatch}>
                Новый матч
              </Button>
            ) : roundOutcome === 'draw' ? (
              <Button color="orange" onClick={replayRound}>
                Переиграть раунд
              </Button>
            ) : roundOutcome !== null ? (
              <Button onClick={nextRound}>Следующий раунд</Button>
            ) : null}
          </div>

          <div className={styles.historySection}>
            <Text fw={600} size="sm">
              История ходов
            </Text>
            <ol className={styles.historyList}>
              {history.map((_squares, move) => {
                const description =
                  move > 0 ? `Перейти к ходу #${move}` : 'К началу раунда';
                return (
                  <li key={move}>
                    <Button
                      size="xs"
                      variant={move === currentMove ? 'filled' : 'subtle'}
                      onClick={() => jumpTo(move)}
                    >
                      {description}
                    </Button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Stack>

      <SettingsModal
        opened={opened}
        onClose={close}
        initialValues={initialSettings}
        onSubmit={applySettings}
      />
    </div>
  );
}
