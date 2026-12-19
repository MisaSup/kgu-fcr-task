import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import type { Player, PlayerNames, Scores, Squares } from '../lib/types';

export type StateUpdater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array<null>(9).fill(null);

interface GameState {
  history: Squares[];
  currentMove: number;
  playerNames: PlayerNames;
  totalRounds: number;
  currentRound: number;
  scores: Scores;
  roundFinished: boolean;
}

const initialState: GameState = {
  history: [createEmptyBoard()],
  currentMove: 0,
  playerNames: {
    X: 'Игрок 1',
    O: 'Игрок 2',
  },
  totalRounds: 3,
  currentRound: 1,
  scores: {
    X: 0,
    O: 0,
  },
  roundFinished: false,
};

export const useGameStore = create(
  combine(initialState, (set) => ({
    setHistory: (nextHistory: StateUpdater<Squares[]>) => {
      set((state) => ({
        history:
          typeof nextHistory === 'function'
            ? nextHistory(state.history)
            : nextHistory,
      }));
    },
    setCurrentMove: (nextCurrentMove: StateUpdater<number>) => {
      set((state) => ({
        currentMove:
          typeof nextCurrentMove === 'function'
            ? nextCurrentMove(state.currentMove)
            : nextCurrentMove,
      }));
    },
    finishRound: (winner: Player | null) => {
      set((state) => {
        if (state.roundFinished) {
          return state;
        }
        return {
          roundFinished: true,
          scores: winner
            ? {
                ...state.scores,
                [winner]: state.scores[winner] + 1,
              }
            : state.scores,
        };
      });
    },
    nextRound: (isDraw: boolean) => {
      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundFinished: false,
        currentRound: isDraw ? state.currentRound : state.currentRound + 1,
      }));
    },
    resetMatch: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundFinished: false,
      });
    },
    applySettings: (playerNames: PlayerNames, totalRounds: number) => {
      set({
        playerNames,
        totalRounds,
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundFinished: false,
      });
    },
  })),
);
