import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import { calculateWinner } from '../lib/calculateWinner';
import type {
    MatchSettings,
    Player,
    RoundResult,
    Scores,
    SquareValue,
    Squares,
} from '../lib/types';

const defaultSettings: MatchSettings = {
    playerXName: 'Игрок 1',
    playerOName: 'Игрок 2',
    rounds: 3,
};

const emptyBoard = (): Squares => Array<SquareValue>(9).fill(null);

const createInitialState = () => ({
    history: [emptyBoard()] as Squares[],
    currentMove: 0,
    settings: defaultSettings,
    scores: { X: 0, O: 0 } as Scores,
    round: 1,
    roundResult: null as RoundResult | null,
    matchWinner: null as Player | null,
});

export const useGameStore = create(
    combine(createInitialState(), (set, get) => ({
        play: (nextSquares: Squares) => {
            const { history, currentMove, roundResult, settings, scores } = get();

            if (roundResult) {
                return;
            }

            const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
            const winner = calculateWinner(nextSquares);
            const isDraw = !winner && nextSquares.every(Boolean);
            const nextRoundResult: RoundResult | null = winner ?? (isDraw ? 'draw' : null);
            const nextScores: Scores = winner
                ? { ...scores, [winner]: scores[winner] + 1 }
                : scores;
            const neededWins = Math.floor(settings.rounds / 2) + 1;

            set({
                history: nextHistory,
                currentMove: nextHistory.length - 1,
                roundResult: nextRoundResult,
                scores: nextScores,
                matchWinner:
                    winner && nextScores[winner] >= neededWins ? winner : null,
            });
        },
        jumpTo: (nextMove: number) => {
            set({ currentMove: nextMove });
        },
        startMatch: (settings: MatchSettings) => {
            set({ ...createInitialState(), settings });
        },
        startNextRound: () => {
            set((state) => {
                if (!state.roundResult) {
                    return {};
                }

                return {
                    history: [emptyBoard()],
                    currentMove: 0,
                    roundResult: null,
                    round: state.roundResult === 'draw' ? state.round : state.round + 1,
                };
            });
        },
        newMatch: () => {
            set({ ...createInitialState(), settings: get().settings });
        },
    })),
);
