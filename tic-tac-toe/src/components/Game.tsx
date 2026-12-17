import { Button, Group, Stack, Text, Title } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useGameStore } from '../store/gameStore'
import { calculateStatus } from '../lib/calculateStatus'
import type { Squares } from '../lib/types'
import { SettingsModal } from './SettingsModal'
import { Board } from './Board'
import styles from './Game.module.css'

export function Game() {
  const history = useGameStore(state => state.history)
  const move = useGameStore(state => state.currentMove)
  const settings = useGameStore(state => state.settings)
  const score = useGameStore(state => state.score)
  const { setHistory, setCurrentMove, newMatch, nextRound } = useGameStore.getState()
  const [opened, { open, close }] = useDisclosure(false)
  const board = history[move]
  const { points, message, winner, draw, finished } = calculateStatus(board, settings, score)

  function play(next: Squares) {
    setHistory(previous => [...previous.slice(0, move + 1), next])
    setCurrentMove(current => current + 1)
  }

  return (
    <Stack component="main" className={styles.game}>
      <Group justify="space-between">
        <Title order={1} size="xl">Крестики-нолики</Title>
        <Button variant="light" onClick={open}>Настройки</Button>
      </Group>
      <Text ta="center" c="dimmed">Раунд {score.X + score.O + 1} из {settings.rounds}</Text>
      <div className={styles.score}>
        <Text fw={600} c="indigo.8">X · {settings.X}</Text>
        <Title order={2}>{points.X} : {points.O}</Title>
        <Text fw={600} ta="right" c="teal.8">{settings.O} · O</Text>
      </div>
      <Text role="status" ta="center">{message}</Text>
      <Board squares={board} xIsNext={move % 2 === 0} onPlay={play} />
      {finished ? (
        <Button onClick={() => newMatch(settings)}>Новый матч</Button>
      ) : (winner || draw) && (
        <Button onClick={() => nextRound(points)}>{draw ? 'Переиграть раунд' : 'Следующий раунд'}</Button>
      )}
      <Text fw={600}>История ходов</Text>
      <Group gap="xs">
        {history.map((_, i) => (
          <Button key={i} size="xs" variant={move === i ? 'filled' : 'light'}
            onClick={() => setCurrentMove(i)}>{i || 'Начало'}</Button>
        ))}
      </Group>
      {opened && <SettingsModal opened={opened} close={close} settings={settings} start={newMatch} />}
    </Stack>
  )
}
