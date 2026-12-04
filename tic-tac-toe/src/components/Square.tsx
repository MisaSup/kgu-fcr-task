import type { SquareValue } from '../lib/types';
import styles from './Square.module.css';

type SquareProps = {
  value: SquareValue;
  onSquareClick: () => void;
  disabled?: boolean;
};

export function Square({ value, onSquareClick, disabled }: SquareProps) {
  return (
    <button
      type="button"
      className={styles.square}
      onClick={onSquareClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
}
