import { calculateWinner } from '../lib/calculateWinner';
import type { Squares } from '../lib/types';
import Square from './Square';
import styles from './Board.module.css';

type BoardProps = {
    xIsNext: boolean;
    squares: Squares;
    onPlay: (nextSquares: Squares) => void;
    disabled?: boolean;
};

const Board = ({ xIsNext, squares, onPlay, disabled = false }: BoardProps) => {
    const winner = calculateWinner(squares);
    const isLocked = disabled || Boolean(winner) || squares.every(Boolean);

    const handleClick = (index: number) => {
        if (squares[index] || isLocked) {
            return;
        }

        const nextSquares = squares.slice();
        nextSquares[index] = xIsNext ? 'X' : 'O';
        onPlay(nextSquares);
    };

    return (
        <div className={styles.board}>
            {squares.map((value, index) => (
                <Square
                    key={index}
                    value={value}
                    disabled={isLocked || Boolean(value)}
                    onSquareClick={() => handleClick(index)}
                />
            ))}
        </div>
    );
};

export default Board;
