import { Button } from "@mantine/core";
import type { SquareValue } from "../lib/types";
import styles from "./Square.module.css";

interface Props {
  index: number;
  value: SquareValue;
  onClick: () => void;
  disabled: boolean;
}

export default function Square({ index, value, onClick, disabled }: Props) {
  return (
    <Button type="button" variant="default" onClick={onClick} disabled={disabled}
      className={styles.square} data-player={value ?? undefined}
      aria-label={`Клетка ${index + 1}: ${value ?? "пусто"}`}>
      {value}
    </Button>
  );
}
