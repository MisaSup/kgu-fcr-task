import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import { calculateWinner } from '../lib/calculateWinner';
import type {
  MatchScore,
  MatchSettings,
  PlayerNames,
  Squares,
  SquareValue,
} from '../lib/types';

type ValueOrUpdater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array<SquareValue>(9).fill(null);

interface GameState {
  history: Squares[];
  currentMove: number;
  players: PlayerNames;
  totalRounds: number;
  currentRound: number;
  scores: MatchScore;
  roundScored: boolean;
}

const initialState: GameState = {
  history: [createEmptyBoard()],
  currentMove: 0,
  players: {
    X: 'Игрок 1',
    O: 'Игрок 2',
  },
  totalRounds: 3,
  currentRound: 1,
  scores: {
    X: 0,
    O: 0,
  },
  roundScored: false,
};

export const useGameStore = create(
  combine(initialState, (set) => ({
    setHistory: (nextHistory: ValueOrUpdater<Squares[]>) => {
      set((state) => ({
        history:
          typeof nextHistory === 'function'
            ? nextHistory(state.history)
            : nextHistory,
      }));
    },
    setCurrentMove: (nextCurrentMove: ValueOrUpdater<number>) => {
      set((state) => ({
        currentMove:
          typeof nextCurrentMove === 'function'
            ? nextCurrentMove(state.currentMove)
            : nextCurrentMove,
      }));
    },
    playMove: (nextSquares: Squares) => {
      set((state) => {
        const nextHistory = [
          ...state.history.slice(0, state.currentMove + 1),
          nextSquares,
        ];
        const winner = calculateWinner(nextSquares);

        if (winner && !state.roundScored) {
          return {
            history: nextHistory,
            currentMove: nextHistory.length - 1,
            scores: {
              ...state.scores,
              [winner]: state.scores[winner] + 1,
            },
            roundScored: true,
          };
        }

        return {
          history: nextHistory,
          currentMove: nextHistory.length - 1,
        };
      });
    },
    jumpTo: (nextMove: number) => {
      set({ currentMove: nextMove });
    },
    nextRound: () => {
      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: state.roundScored
          ? state.currentRound + 1
          : state.currentRound,
        roundScored: false,
      }));
    },
    resetMatch: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundScored: false,
      });
    },
    applySettings: ({ playerX, playerO, totalRounds }: MatchSettings) => {
      set({
        players: { X: playerX.trim(), O: playerO.trim() },
        totalRounds,
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundScored: false,
      });
    },
  })),
);
