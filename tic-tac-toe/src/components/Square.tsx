import type { SquareValue } from '../lib/types';
import styles from './Square.module.css';

type SquareProps = {
    value: SquareValue;
    onSquareClick: () => void;
    disabled?: boolean;
};

const Square = ({ value, onSquareClick, disabled = false }: SquareProps) => {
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
};

export default Square;
