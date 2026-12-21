import { useMemo } from 'react';
import { Badge, Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { MatchSettings, Player } from '../lib/types';
import { useGameStore } from '../store/gameStore';
import { Board } from './Board';
import styles from './Game.module.css';
import { SettingsModal } from './SettingsModal';

export function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const playerXName = useGameStore((state) => state.playerXName);
  const playerOName = useGameStore((state) => state.playerOName);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scoreX = useGameStore((state) => state.scoreX);
  const scoreO = useGameStore((state) => state.scoreO);
  const roundEnded = useGameStore((state) => state.roundEnded);
  const roundResult = useGameStore((state) => state.roundResult);

  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const playMove = useGameStore((state) => state.playMove);
  const nextRound = useGameStore((state) => state.nextRound);
  const replayRound = useGameStore((state) => state.replayRound);
  const startNewMatch = useGameStore((state) => state.startNewMatch);
  const updateSettings = useGameStore((state) => state.updateSettings);

  const [settingsOpened, { open: openSettings, close: closeSettings }] =
    useDisclosure(false);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winsNeeded = Math.ceil(totalRounds / 2);

  const matchWinner: Player | null =
    scoreX >= winsNeeded ? 'X' : scoreO >= winsNeeded ? 'O' : null;

  const playerNames = useMemo(
    () => ({ X: playerXName, O: playerOName }),
    [playerXName, playerOName]
  );

  const modalInitialValues = useMemo<MatchSettings>(
    () => ({ playerXName, playerOName, totalRounds }),
    [playerXName, playerOName, totalRounds]
  );

  return (
    <div className={styles.container}>
      <Stack gap="lg">
        <Group justify="space-between" align="center" wrap="wrap">
          <Title order={1}>Крестики-нолики</Title>
          <Button variant="light" onClick={openSettings}>
            Настройки матча
          </Button>
        </Group>

        <Paper withBorder p="md" radius="md">
          <Stack gap="xs">
            <Group justify="space-between" align="center" wrap="wrap">
              <Badge size="lg" variant="light">
                Раунд {currentRound} из {totalRounds} (до {winsNeeded}{' '}
                {winsNeeded === 1 ? 'победы' : 'побед'})
              </Badge>
              <Text fw={600}>
                {playerXName} (X): {scoreX} — {scoreO} : {playerOName} (O)
              </Text>
            </Group>

            {matchWinner && (
              <Text fw={700} c="teal" size="lg">
                Победитель матча: {playerNames[matchWinner]} ({matchWinner})!
              </Text>
            )}
          </Stack>
        </Paper>

        <div className={styles.layout}>
          <Stack align="center" gap="md">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              playerNames={playerNames}
              isLocked={roundEnded}
              onPlay={playMove}
            />

            <Group justify="center">
              {matchWinner ? (
                <Button color="teal" onClick={startNewMatch}>
                  Новый матч
                </Button>
              ) : roundEnded ? (
                roundResult === 'draw' ? (
                  <Button color="orange" onClick={replayRound}>
                    Переиграть раунд
                  </Button>
                ) : (
                  <Button onClick={nextRound}>Следующий раунд</Button>
                )
              ) : null}
            </Group>
          </Stack>

          <Paper withBorder p="md" radius="md" miw={220}>
            <Stack gap="sm">
              <Title order={4}>История ходов</Title>
              <ol className={styles.historyList}>
                {history.map((_squares, move) => {
                  const description =
                    move > 0 ? `Перейти к ходу #${move}` : 'К началу раунда';
                  return (
                    <li key={move}>
                      <Button
                        size="xs"
                        variant={move === currentMove ? 'filled' : 'subtle'}
                        onClick={() => setCurrentMove(move)}
                      >
                        {description}
                      </Button>
                    </li>
                  );
                })}
              </ol>
            </Stack>
          </Paper>
        </div>
      </Stack>

      <SettingsModal
        opened={settingsOpened}
        initialValues={modalInitialValues}
        onClose={closeSettings}
        onSubmit={updateSettings}
      />
    </div>
  );
}
