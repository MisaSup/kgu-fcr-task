import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { calculateStatus, playerName } from "../lib/calculateStatus";
import { calculateWinner } from "../lib/calculateWinner";
import { scoreWithCurrentRound, useGameStore } from "../store/gameStore";
import Board from "./Board";
import SettingsModal from "./SettingsModal";
import styles from "./Game.module.css";

export default function Game() {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const savedScore = useGameStore((state) => state.score);
  const settings = useGameStore((state) => state.settings);
  const play = useGameStore((state) => state.play);
  const jumpTo = useGameStore((state) => state.setCurrentMove);
  const nextRound = useGameStore((state) => state.nextRound);
  const newMatch = useGameStore((state) => state.newMatch);
  const [settingsOpen, { open, close }] = useDisclosure(false);

  const board = history[currentMove];
  const finalBoard = history[history.length - 1];
  const score = scoreWithCurrentRound(savedScore, finalBoard);
  const winsNeeded = Math.floor(settings.rounds / 2) + 1;
  const matchWinner = score.X >= winsNeeded ? "X" : score.O >= winsNeeded ? "O" : null;
  const showRoundActions = currentMove === history.length - 1;
  const roundWon = calculateWinner(board) !== null;
  const draw = !roundWon && board.every(Boolean);
  const status = showRoundActions && matchWinner
    ? `Победитель матча: ${playerName(matchWinner, settings)} (${matchWinner})`
    : calculateStatus(board, currentMove % 2 === 0 ? "X" : "O", settings);

  return (
    <main className={styles.game}>
      <Stack gap="lg">
        <Group justify="space-between">
          <Title order={1}>Крестики-нолики</Title>
          <Button variant="light" onClick={open}>Настройки</Button>
        </Group>
        <Group justify="space-between">
          <Text>Раунд {savedScore.X + savedScore.O + 1} из {settings.rounds}</Text>
          <Text fw={600}>Счёт: {settings.xName} (X) {score.X} : {score.O} {settings.oName} (O)</Text>
        </Group>
        <div className={styles.layout}>
          <Stack>
            <Text role="status" fw={600}>{status}</Text>
            <Board xIsNext={currentMove % 2 === 0} squares={board} onPlay={play} />
            {showRoundActions && matchWinner && (
              <Button onClick={() => newMatch(settings)}>Новый матч</Button>
            )}
            {showRoundActions && !matchWinner && (roundWon || draw) && (
              <Button onClick={nextRound}>{draw ? "Переиграть раунд" : "Следующий раунд"}</Button>
            )}
          </Stack>
          <Stack gap="xs">
            <Title order={2} size="h4">История ходов</Title>
            <ol className={styles.history}>
              {history.map((_, move) => (
                <li key={move}>
                  <Button variant={move === currentMove ? "filled" : "subtle"} size="compact-sm"
                    aria-current={move === currentMove ? "step" : undefined}
                    onClick={() => jumpTo(move)}>
                    {move === 0 ? "Начало раунда" : `Перейти к ходу ${move}`}
                  </Button>
                </li>
              ))}
            </ol>
          </Stack>
        </div>
      </Stack>
      {settingsOpen && (
        <SettingsModal opened settings={settings} onClose={close} onSubmit={(next) => {
          newMatch(next);
          close();
        }} />
      )}
    </main>
  );
}
