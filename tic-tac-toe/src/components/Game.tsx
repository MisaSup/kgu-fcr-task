import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { calculateTurns, calculateWinner } from '../lib/calculateWinner';
import type { Player } from '../lib/types';
import { useGameStore } from '../store/gameStore';
import Board from './Board';
import SettingsModal from './SettingsModal';
import styles from './Game.module.css';

export default function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const players = useGameStore((state) => state.players);
  const totalRounds = useGameStore((state) => state.totalRounds);
  const currentRound = useGameStore((state) => state.currentRound);
  const scores = useGameStore((state) => state.scores);
  const playMove = useGameStore((state) => state.playMove);
  const jumpTo = useGameStore((state) => state.jumpTo);
  const nextRound = useGameStore((state) => state.nextRound);
  const resetMatch = useGameStore((state) => state.resetMatch);
  const applySettings = useGameStore((state) => state.applySettings);

  const [opened, { open, close }] = useDisclosure(false);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const roundWinner = calculateWinner(currentSquares);
  const turns = calculateTurns(currentSquares);
  const isDraw = !roundWinner && turns === 0;
  const isRoundOver = Boolean(roundWinner) || isDraw;

  const winsNeeded = Math.floor(totalRounds / 2) + 1;
  const matchWinner: Player | null =
    scores.X >= winsNeeded
      ? 'X'
      : scores.O >= winsNeeded
        ? 'O'
        : null;

  return (
    <Stack gap="lg" className={styles.container}>
      <Group justify="space-between" align="center">
        <Title order={2}>Крестики-нолики</Title>
        <Button variant="light" onClick={open}>
          Настройки
        </Button>
      </Group>

      <Stack gap={4}>
        <Text fw={500}>
          Раунд {currentRound} · до {winsNeeded}{' '}
          {winsNeeded === 1 ? 'победы' : 'побед'} (из {totalRounds})
        </Text>
        <Text>
          Счёт: {players.X} (X) — <strong>{scores.X}</strong> :{' '}
          <strong>{scores.O}</strong> — {players.O} (O)
        </Text>
        {matchWinner && (
          <Text fw={700} c="green">
            Победитель матча: {players[matchWinner]} ({matchWinner})!
          </Text>
        )}
      </Stack>

      <div className={styles.boardArea}>
        <Stack gap="md">
          <Board
            xIsNext={xIsNext}
            squares={currentSquares}
            players={players}
            onPlay={playMove}
            disabled={Boolean(matchWinner)}
          />

          {matchWinner ? (
            <Button onClick={resetMatch}>Новый матч</Button>
          ) : (
            isRoundOver && (
              <Button onClick={nextRound}>
                {isDraw ? 'Переиграть раунд' : 'Следующий раунд'}
              </Button>
            )
          )}
        </Stack>

        <Stack gap="xs" className={styles.history}>
          <Text fw={600}>История ходов</Text>
          {history.map((_squares, move) => (
            <Button
              key={move}
              size="xs"
              variant={move === currentMove ? 'filled' : 'default'}
              onClick={() => jumpTo(move)}
            >
              {move > 0 ? `Ход #${move}` : 'К началу раунда'}
            </Button>
          ))}
        </Stack>
      </div>

      <SettingsModal
        opened={opened}
        onClose={close}
        initialValues={{
          playerX: players.X,
          playerO: players.O,
          totalRounds,
        }}
        onSave={applySettings}
      />
    </Stack>
  );
}
