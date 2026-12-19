import type { SquareValue } from '../lib/types';
import styles from './Square.module.css';

interface SquareProps {
  value: SquareValue;
  onSquareClick: () => void;
}

export default function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button className={styles.square} type="button" onClick={onSquareClick}>
      {value}
    </button>
  );
}
