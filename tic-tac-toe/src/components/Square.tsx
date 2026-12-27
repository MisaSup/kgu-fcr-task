import type { SquareValue } from "../lib/types";
import styles from "./Square.module.css";

type SquareProps = {
  value: SquareValue;
  onSquareClick: () => void;
};

export const Square = ({ value, onSquareClick }: SquareProps) => {
  return (
    <button className={styles.square} type="button" onClick={onSquareClick}>
      {value}
    </button>
  );
};