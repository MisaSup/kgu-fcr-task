import type { Player, Squares } from './types';

const WINNING_LINES: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

export const calculateWinner = (squares: Squares): Player | null => {
    for (const line of WINNING_LINES) {
        const [a, b, c] = line;
        const first = squares[a];

        if (first && first === squares[b] && first === squares[c]) {
            return first;
        }
    }

    return null;
};
