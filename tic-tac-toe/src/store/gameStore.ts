import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import type { MatchSettings, Player, Scores, Squares } from '../lib/types';

type ValueOrUpdater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array<null>(9).fill(null);

interface GameState {
  history: Squares[];
  currentMove: number;
  player1Name: string;
  player2Name: string;
  totalRounds: number;
  currentRound: number;
  scores: Scores;
  roundFinished: boolean;
}

const initialState: GameState = {
  history: [createEmptyBoard()],
  currentMove: 0,
  player1Name: 'Игрок 1',
  player2Name: 'Игрок 2',
  totalRounds: 3,
  currentRound: 1,
  scores: { X: 0, O: 0 },
  roundFinished: false,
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

    finishRoundWithWinner: (winner: Player) => {
      set((state) => {
        if (state.roundFinished) {
          return state;
        }
        return {
          scores: {
            ...state.scores,
            [winner]: state.scores[winner] + 1,
          },
          roundFinished: true,
        };
      });
    },

    nextRound: () => {
      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: state.currentRound + 1,
        roundFinished: false,
      }));
    },

    replayRound: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundFinished: false,
      });
    },

    startNewMatch: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundFinished: false,
      });
    },

    applySettings: (settings: MatchSettings) => {
      set({
        player1Name: settings.player1Name.trim(),
        player2Name: settings.player2Name.trim(),
        totalRounds: settings.totalRounds,
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scores: { X: 0, O: 0 },
        roundFinished: false,
      });
    },
  })),
);
