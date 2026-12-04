import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import type { GameSettings, Player, RoundResult, Score, Squares } from '../lib/types';

type Updater<T> = T | ((prev: T) => T);

type GameState = {
  history: Squares[];
  currentMove: number;
  playerX: string;
  playerO: string;
  totalRounds: number;
  roundNumber: number;
  score: Score;
  roundResult: RoundResult;
};

const createEmptyBoard = (): Squares => Array<null>(9).fill(null);

const initialState: GameState = {
  history: [createEmptyBoard()],
  currentMove: 0,
  playerX: 'Игрок 1',
  playerO: 'Игрок 2',
  totalRounds: 3,
  roundNumber: 1,
  score: { X: 0, O: 0 },
  roundResult: null,
};

export const useGameStore = create(
  combine(initialState, (set) => ({
    setHistory: (nextHistory: Updater<Squares[]>) => {
      set((state) => ({
        history:
          typeof nextHistory === 'function'
            ? nextHistory(state.history)
            : nextHistory,
      }));
    },

    setCurrentMove: (nextCurrentMove: Updater<number>) => {
      set((state) => ({
        currentMove:
          typeof nextCurrentMove === 'function'
            ? nextCurrentMove(state.currentMove)
            : nextCurrentMove,
      }));
    },

    finishRound: (result: Player | 'draw') => {
      set((state) => {
        if (state.roundResult !== null) {
          return state;
        }
        if (result === 'draw') {
          return { roundResult: 'draw' };
        }
        return {
          roundResult: result,
          score: {
            ...state.score,
            [result]: state.score[result] + 1,
          },
        };
      });
    },

    nextRound: () => {
      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundResult: null,
        roundNumber:
          state.roundResult === 'draw' ? state.roundNumber : state.roundNumber + 1,
      }));
    },

    startNewMatch: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundNumber: 1,
        score: { X: 0, O: 0 },
        roundResult: null,
      });
    },

    applySettings: (settings: GameSettings) => {
      set({
        playerX: settings.playerX,
        playerO: settings.playerO,
        totalRounds: settings.totalRounds,
        history: [createEmptyBoard()],
        currentMove: 0,
        roundNumber: 1,
        score: { X: 0, O: 0 },
        roundResult: null,
      });
    },
  })),
);
