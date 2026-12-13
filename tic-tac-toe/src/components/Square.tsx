import type { SquareValue } from '../lib/types';
import styles from './Square.module.css';

interface SquareProps {
  value: SquareValue;
  onSquareClick: () => void;
  disabled?: boolean;
}

export default function Square({
  value,
  onSquareClick,
  disabled = false,
}: SquareProps) {
  return (
    <button
      className={styles.square}
      type="button"
      onClick={onSquareClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
}
