import { Button, Group, Stack, Text, Title } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { calculateStatus } from '../lib/calculateStatus'
import type { MatchSettings } from '../lib/types'
import { useGameStore } from '../store/gameStore'
import Board from './Board'
import SettingsModal from './SettingsModal'
import styles from './Game.module.css'

export default function Game() {
  const [settingsOpened, { open, close }] = useDisclosure(false)

  const history = useGameStore((state) => state.history)
  const currentMove = useGameStore((state) => state.currentMove)
  const playerNames = useGameStore((state) => state.playerNames)
  const totalRounds = useGameStore((state) => state.totalRounds)
  const roundNumber = useGameStore((state) => state.roundNumber)
  const scores = useGameStore((state) => state.scores)
  const roundOutcome = useGameStore((state) => state.roundOutcome)
  const matchWinner = useGameStore((state) => state.matchWinner)
  const play = useGameStore((state) => state.play)
  const jumpTo = useGameStore((state) => state.jumpTo)
  const startNextRound = useGameStore((state) => state.startNextRound)
  const startMatch = useGameStore((state) => state.startMatch)

  const currentSquares = history[currentMove]
  const xIsNext = currentMove % 2 === 0
  const status = calculateStatus(currentSquares, xIsNext)

  const moves = history.map((_squares, move) => ({
    index: move,
    description: move > 0 ? `Go to move #${move}` : 'Go to game start',
  }))

  function handleStartMatch(values: MatchSettings) {
    startMatch(values)
    close()
  }

  return (
    <div className={styles.game}>
      <Stack gap="md">
        <Group justify="space-between" align="center">
          <Title order={2}>Крестики-нолики</Title>
          <Button variant="light" onClick={open}>
            Настройки игры
          </Button>
        </Group>

        <Group gap="xl" align="flex-start" className={styles.layout}>
          <Stack gap="sm">
            <Text fw={600} className={styles.status}>
              {status}
            </Text>
            <Board xIsNext={xIsNext} squares={currentSquares} onPlay={play} />

            {roundOutcome && (
              <Text
                fw={600}
                c={roundOutcome === 'draw' ? 'dimmed' : 'green'}
              >
                {roundOutcome === 'draw'
                  ? 'Ничья в раунде — очки не начислены, раунд переигрывается'
                  : `Раунд завершён: ${playerNames[roundOutcome]} (${roundOutcome}) побеждает`}
              </Text>
            )}

            {matchWinner && (
              <Text fw={700} c="green">
                Победитель матча: {playerNames[matchWinner]} ({matchWinner})
              </Text>
            )}

            {matchWinner ? (
              <Button onClick={open}>Новый матч</Button>
            ) : roundOutcome ? (
              <Button onClick={startNextRound}>Следующий раунд</Button>
            ) : null}
          </Stack>

          <Stack gap="xs" className={styles.info}>
            <Text fw={700}>
              Раунд {roundNumber} из {totalRounds}
            </Text>
            <Text>
              Счёт: {playerNames.X} (X) {scores.X} — {scores.O}{' '}
              {playerNames.O} (O)
            </Text>

            <Text fw={600}>История ходов</Text>
            <ol className={styles.historyList}>
              {moves.map((move) => (
                <li key={move.index}>
                  <Button
                    variant={
                      move.index === currentMove ? 'filled' : 'default'
                    }
                    size="compact-sm"
                    onClick={() => jumpTo(move.index)}
                  >
                    {move.description}
                  </Button>
                </li>
              ))}
            </ol>
          </Stack>
        </Group>
      </Stack>

      {settingsOpened && (
        <SettingsModal
          opened={settingsOpened}
          title={matchWinner ? 'Новый матч' : 'Настройки игры'}
          initialValues={{
            player1: playerNames.X,
            player2: playerNames.O,
            rounds: totalRounds,
          }}
          onClose={close}
          onSubmit={handleStartMatch}
        />
      )}
    </div>
  )
}
