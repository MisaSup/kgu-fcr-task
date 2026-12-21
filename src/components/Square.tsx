import type { SquareValue } from '../lib/types';
import styles from './Square.module.css';

interface SquareProps {
  value: SquareValue;
  disabled?: boolean;
  onSquareClick: () => void;
}

export function Square({ value, disabled = false, onSquareClick }: SquareProps) {
  const className =
    value === 'O' ? `${styles.square} ${styles.squareO}` : styles.square;

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
