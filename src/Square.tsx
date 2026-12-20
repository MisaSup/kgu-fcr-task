import type { Mark } from "./types";
import styles from "./Square.module.css";
export function Square({
  value,
  onClick,
}: {
  value: Mark | null;
  onClick: () => void;
}) {
  return (
    <button className={styles.square} onClick={onClick}>
      {value}
    </button>
  );
}
