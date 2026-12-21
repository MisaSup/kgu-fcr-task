import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import { calculateTurns } from '../lib/calculateStatus';
import { calculateWinner } from '../lib/calculateWinner';
import type { MatchSettings, RoundResult, Squares, SquareValue } from '../lib/types';

type Updater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array<SquareValue>(9).fill(null);

const initialState = {
  history: [createEmptyBoard()] as Squares[],
  currentMove: 0,
  playerXName: 'Игрок 1',
  playerOName: 'Игрок 2',
  totalRounds: 3,
  currentRound: 1,
  scoreX: 0,
  scoreO: 0,
  roundEnded: false,
  roundResult: null as RoundResult,
};

export const useGameStore = create(
  combine(initialState, (set, get) => ({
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

    playMove: (nextSquares: Squares) => {
      const { history, currentMove, roundEnded, scoreX, scoreO } = get();
      if (roundEnded) {
        return;
      }

      const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
      const winner = calculateWinner(nextSquares);
      const turnsLeft = calculateTurns(nextSquares);

      if (winner) {
        set({
          history: nextHistory,
          currentMove: nextHistory.length - 1,
          roundEnded: true,
          roundResult: winner,
          scoreX: winner === 'X' ? scoreX + 1 : scoreX,
          scoreO: winner === 'O' ? scoreO + 1 : scoreO,
        });
        return;
      }

      if (turnsLeft === 0) {
        set({
          history: nextHistory,
          currentMove: nextHistory.length - 1,
          roundEnded: true,
          roundResult: 'draw',
        });
        return;
      }

      set({
        history: nextHistory,
        currentMove: nextHistory.length - 1,
      });
    },

    nextRound: () => {
      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: state.currentRound + 1,
        roundEnded: false,
        roundResult: null,
      }));
    },

    replayRound: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundEnded: false,
        roundResult: null,
      });
    },

    startNewMatch: () => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scoreX: 0,
        scoreO: 0,
        roundEnded: false,
        roundResult: null,
      });
    },

    updateSettings: (settings: MatchSettings) => {
      set({
        playerXName: settings.playerXName,
        playerOName: settings.playerOName,
        totalRounds: settings.totalRounds,
        history: [createEmptyBoard()],
        currentMove: 0,
        currentRound: 1,
        scoreX: 0,
        scoreO: 0,
        roundEnded: false,
        roundResult: null,
      });
    },
  }))
);
