import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { calculateTurns, calculateWinner } from '../lib/calculateWinner';
import type { Player, Squares } from '../lib/types';
import { useGameStore } from '../store/gameStore';
import { Board } from './Board';
import { SettingsModal } from './SettingsModal';
import styles from './Game.module.css';

export function Game() {
  const [settingsOpened, { open: openSettings, close: closeSettings }] =
    useDisclosure(false);

  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const playerX = useGameStore((state) => state.playerX);
  const playerO = useGameStore((state) => state.playerO);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const roundNumber = useGameStore((state) => state.roundNumber);
  const score = useGameStore((state) => state.score);
  const roundResult = useGameStore((state) => state.roundResult);

  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const finishRound = useGameStore((state) => state.finishRound);
  const nextRound = useGameStore((state) => state.nextRound);
  const startNewMatch = useGameStore((state) => state.startNewMatch);
  const applySettings = useGameStore((state) => state.applySettings);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const playerNames: Record<Player, string> = { X: playerX, O: playerO };

  const winsNeeded = Math.floor(totalRounds / 2) + 1;
  const matchWinner: Player | null =
    score.X >= winsNeeded ? 'X' : score.O >= winsNeeded ? 'O' : null;

  function handlePlay(nextSquares: Squares) {
    if (roundResult !== null) {
      return;
    }

    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const winner = calculateWinner(nextSquares);
    if (winner) {
      finishRound(winner);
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
        <Group justify="space-between" align="center">
          <Title order={2}>Крестики-нолики</Title>
          <Button variant="light" onClick={openSettings}>
            Настройки
          </Button>
        </Group>

        <Stack gap={4}>
          <Text size="sm" c="dimmed">
            Раунд {roundNumber} из {totalRounds} (до {winsNeeded}{' '}
            {winsNeeded === 1 ? 'победы' : 'побед'})
          </Text>
          <Group gap="md">
            <Text fw={600}>
              {playerX} (X): {score.X}
            </Text>
            <Text c="dimmed">—</Text>
            <Text fw={600}>
              {playerO} (O): {score.O}
            </Text>
          </Group>
          {matchWinner && (
            <Text fw={700} c="teal" size="lg">
              Победитель матча: {playerNames[matchWinner]} ({matchWinner})
            </Text>
          )}
        </Stack>

        <div className={styles.layout}>
          <Stack gap="md" align="flex-start">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
              playerNames={playerNames}
              isRoundOver={roundResult !== null}
            />

            {roundResult !== null && (
              <Button onClick={matchWinner ? startNewMatch : nextRound}>
                {matchWinner
                  ? 'Новый матч'
                  : roundResult === 'draw'
                    ? 'Переиграть раунд'
                    : 'Следующий раунд'}
              </Button>
            )}
          </Stack>

          <Stack gap="xs">
            <Title order={4}>История ходов</Title>
            <ol className={styles.historyList}>
              {history.map((_, move) => {
                const description =
                  move > 0 ? `К ходу #${move}` : 'К началу раунда';
                return (
                  <li key={move}>
                    <Button
                      size="xs"
                      variant={move === currentMove ? 'filled' : 'default'}
                      onClick={() => jumpTo(move)}
                    >
                      {description}
                    </Button>
                  </li>
                );
              })}
            </ol>
          </Stack>
        </div>
      </Stack>

      <SettingsModal
        opened={settingsOpened}
        onClose={closeSettings}
        initialSettings={{ playerX, playerO, totalRounds }}
        onSave={applySettings}
      />
    </div>
  );
}
