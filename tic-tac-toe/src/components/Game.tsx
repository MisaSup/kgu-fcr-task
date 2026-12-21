import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import { useGameStore } from '../store/gameStore';
import Board from './Board';
import SettingsModal from './SettingsModal';
import styles from './Game.module.css';

export default function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const player1Name = useGameStore((state) => state.player1Name);
  const player2Name = useGameStore((state) => state.player2Name);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scores = useGameStore((state) => state.scores);
  const roundFinished = useGameStore((state) => state.roundFinished);
  const finishRoundWithWinner = useGameStore((state) => state.finishRoundWithWinner);
  const nextRound = useGameStore((state) => state.nextRound);
  const replayRound = useGameStore((state) => state.replayRound);
  const startNewMatch = useGameStore((state) => state.startNewMatch);
  const applySettings = useGameStore((state) => state.applySettings);

  const [settingsOpened, { open: openSettings, close: closeSettings }] =
    useDisclosure(false);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const latestSquares = history[history.length - 1];
  const roundWinner = calculateWinner(latestSquares);
  const isDraw = !roundWinner && calculateTurns(latestSquares) === 0;

  const winsNeeded = Math.ceil(totalRounds / 2);
  const matchWinner =
    scores.X >= winsNeeded ? 'X' : scores.O >= winsNeeded ? 'O' : null;

  const playerNames = {
    X: player1Name,
    O: player2Name,
  };

  function handlePlay(nextSquares: Squares) {
    if (roundFinished || matchWinner) {
      return;
    }

    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const winner = calculateWinner(nextSquares);
    if (winner) {
      finishRoundWithWinner(winner);
    }
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  return (
    <div className={styles.page}>
      <Stack gap="lg">
        <Group justify="space-between" align="center">
          <Title order={2}>Крестики-нолики</Title>
          <Button variant="light" onClick={openSettings}>
            Настройки
          </Button>
        </Group>

        <Stack gap={4}>
          <Text fw={600}>
            Раунд {currentRound} (до {winsNeeded}{' '}
            {winsNeeded === 1 ? 'победы' : 'побед'} из {totalRounds})
          </Text>
          <Text>
            {player1Name} (X): {scores.X} - {scores.O} : {player2Name} (O)
          </Text>
          {matchWinner && (
            <Text fw={700} c="blue">
              Матч выиграл: {playerNames[matchWinner]} ({matchWinner})!
            </Text>
          )}
        </Stack>

        <div className={styles.layout}>
          <Stack gap="md">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
              playerNames={playerNames}
              disabled={roundFinished || Boolean(matchWinner)}
            />

            <Group>
              {matchWinner ? (
                <Button onClick={startNewMatch}>Новый матч</Button>
              ) : roundFinished ? (
                <Button onClick={nextRound}>Следующий раунд</Button>
              ) : isDraw ? (
                <Button onClick={replayRound}>Переиграть раунд</Button>
              ) : null}
            </Group>
          </Stack>

          <Stack gap="xs">
            <Text fw={600}>История ходов</Text>
            <ol className={styles.movesList}>
              {history.map((_, move) => {
                const label =
                  move > 0 ? `Перейти к ходу #${move}` : 'К началу раунда';
                return (
                  <li key={move}>
                    <Button
                      size="xs"
                      variant={move === currentMove ? 'filled' : 'subtle'}
                      onClick={() => jumpTo(move)}
                    >
                      {label}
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
        initialValues={{ player1Name, player2Name, totalRounds }}
        onSubmit={applySettings}
      />
    </div>
  );
}
