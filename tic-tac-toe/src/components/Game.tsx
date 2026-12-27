import { useState } from "react";
import {
  Button,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Board } from "./Board";
import { SettingsModal } from "./SettingsModal";
import { useGameStore } from "../store/gameStore";
import { calculateWinner } from "../lib/calculateWinner";
import type { Player, Squares } from "../lib/types";
import styles from "./Game.module.css";

export type GameConfig = {
  player1: string;
  player2: string;
  totalRounds: 1 | 3 | 5;
};

const DEFAULT_CONFIG: GameConfig = {
  player1: "Игрок 1",
  player2: "Игрок 2",
  totalRounds: 3,
};

type Scores = Record<Player, number>;
type LastResult = Player | "draw" | null;

export const Game = () => {
  const history = useGameStore((state) => state.history);
  const currentMove = useGameStore((state) => state.currentMove);
  const setHistory = useGameStore((state) => state.setHistory);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const resetGame = useGameStore((state) => state.reset);

  const [opened, { open, close }] = useDisclosure(false);
  const [config, setConfig] = useState<GameConfig>(DEFAULT_CONFIG);
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0 });
  const [currentRound, setCurrentRound] = useState(1);
  const [matchOver, setMatchOver] = useState(false);
  const [lastResult, setLastResult] = useState<LastResult>(null);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winsNeeded = Math.ceil(config.totalRounds / 2);

  const handlePlay = (nextSquares: Squares) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    // результат текущего раунда фиксируем один раз
    if (lastResult !== null) return;

    const winner = calculateWinner(nextSquares);
    const isDraw =
      !winner && nextSquares.every((value) => value !== null);

    if (winner) {
      setLastResult(winner);
      const nextScores: Scores = {
        ...scores,
        [winner]: scores[winner] + 1,
      };
      setScores(nextScores);

      if (nextScores[winner] >= winsNeeded) {
        setMatchOver(true);
      }
    } else if (isDraw) {
      setLastResult("draw");
    }
  };

  const handleNextRound = () => {
    // Победа → следующий раунд; ничья → этот же раунд переигрывается
    if (lastResult === "X" || lastResult === "O") {
      setCurrentRound((round) => round + 1);
    }
    setLastResult(null);
    resetGame();
  };

  const handleNewMatch = () => {
    setScores({ X: 0, O: 0 });
    setCurrentRound(1);
    setMatchOver(false);
    setLastResult(null);
    resetGame();
  };

  const handleConfigSave = (nextConfig: GameConfig) => {
    setConfig(nextConfig);
    setScores({ X: 0, O: 0 });
    setCurrentRound(1);
    setMatchOver(false);
    setLastResult(null);
    resetGame();
    close();
  };

  const isRoundOver = lastResult !== null;

  return (
    <main className={styles.game}>
      <Group justify="space-between" mb="md">
        <Title order={3}>Крестики-нолики</Title>
        <Button variant="light" onClick={open}>
          Настройки
        </Button>
      </Group>

      <Stack gap={4} mb="md">
        <Text size="sm" c="dimmed">
          Раунд {currentRound} · до {winsNeeded}{" "} {winsNeeded === 1 ? "победы" : "побед"}
        </Text>
        <Group gap="lg">
          <Text fw={600}>
            {config.player1} (X): {scores.X}
          </Text>
          <Text fw={600}>
            {config.player2} (O): {scores.O}
          </Text>
        </Group>
      </Stack>

      <Board
        xIsNext={xIsNext}
        squares={currentSquares}
        onPlay={handlePlay}
      />

      {isRoundOver && !matchOver && (
        <Button fullWidth mt="md" onClick={handleNextRound}>
          {lastResult === "draw"
            ? "Переиграть раунд"
            : "Следующий раунд"}
        </Button>
      )}

      {matchOver && (
        <Button fullWidth mt="md" color="teal" onClick={handleNewMatch}>
          Новый матч
        </Button>
      )}

      <Stack gap={4} mt="lg">
        <Text size="sm" c="dimmed">
          История ходов
        </Text>
        {history.map((_, move) => (
          <Button
            key={move}
            variant={move === currentMove ? "filled" : "subtle"}
            size="compact-sm"
            onClick={() => setCurrentMove(move)}
          >
            {move === 0 ? "К началу" : `Ход #${move}`}
          </Button>
        ))}
      </Stack>

      <SettingsModal
        opened={opened}
        onClose={close}
        initialConfig={config}
        onSave={handleConfigSave}
      />
    </main>
  );
};