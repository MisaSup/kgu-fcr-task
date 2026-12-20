import styles from "./Board.module.css";
import { Square } from "./Square";
import type { Cells } from "./types";
export function Board({
  squares,
  play,
}: {
  squares: Cells;
  play: (i: number) => void;
}) {
  return (
    <div className={styles.board}>
      {squares.map((value, i) => (
        <Square key={i} value={value} onClick={() => play(i)} />
      ))}
    </div>
  );
}
