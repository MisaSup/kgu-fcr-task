import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Board } from "./Board";
import { SettingsModal } from "./SettingsModal";
import { useGameStore } from "./store";
import { status, winner } from "./logic";
import styles from "./Game.module.css";
export function Game() {
  const [opened, { open, close }] = useDisclosure(false);
  const history = useGameStore((s) => s.history);
  const move = useGameStore((s) => s.currentMove);
  const names = useGameStore((s) => s.settings);
  const score = useGameStore((s) => s.score);
  const { start, advance, jump, play } = useGameStore.getState();
  const cells = history[move],
    win = winner(cells);
  const finished = win && score[win] + 1 > names.rounds / 2;
  return (
    <main className={styles.game}>
      <Button onClick={open} variant="outline">
        Настройки
      </Button>
      <SettingsModal opened={opened} close={close} />
      <strong>
        {names.X} (X) {score.X + Number(win === "X")} :{" "}
        {score.O + Number(win === "O")} (O) {names.O}
      </strong>
      <span>
        Раунд {1 + score.X + score.O} · до {Math.ceil(names.rounds / 2)} побед
      </span>
      <div aria-live="polite">
        {finished
          ? "Победитель матча: " + names[win]
          : status(cells, move % 2 ? "O" : "X", names)}
      </div>
      <Board squares={cells} play={play} />
      {finished ? (
        <Button onClick={() => start(names)}>Новый матч</Button>
      ) : win || !cells.includes(null) ? (
        <Button onClick={advance}>
          {win ? "Следующий раунд" : "Переиграть раунд"}
        </Button>
      ) : null}
      <nav className={styles.history}>
        {history.map((_, i) => (
          <Button
            key={i}
            size="xs"
            variant={move === i ? "filled" : "light"}
            onClick={() => jump(i)}
          >
            {i ? "Ход " + i : "В начало"}
          </Button>
        ))}
      </nav>
    </main>
  );
}
