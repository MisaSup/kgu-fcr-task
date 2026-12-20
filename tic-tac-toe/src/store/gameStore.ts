import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import type { Player, Squares } from '../lib/types';

type Updater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array(9).fill(null);

export const useGameStore = create(
  combine(
    {
      history: [createEmptyBoard()] as Squares[],
      currentMove: 0,
      playerNames: { X: 'Игрок 1', O: 'Игрок 2' } as Record<Player, string>,
      totalRounds: 3,
      currentRound: 1,
      scores: { X: 0, O: 0 } as Record<Player, number>,
      roundFinished: false,
      matchWinner: null as Player | null,
    },
    (set) => ({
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
      recordRoundResult: (winner: Player | null) => {
        set((state) => {
          if (state.roundFinished || state.matchWinner) {
            return state;
          }
          if (!winner) {
            return { roundFinished: true };
          }
          const updatedScores: Record<Player, number> = {
            ...state.scores,
            [winner]: state.scores[winner] + 1,
          };
          const winsNeeded = Math.ceil(state.totalRounds / 2);
          const matchWinner =
            updatedScores[winner] >= winsNeeded ? winner : null;

          return {
            scores: updatedScores,
            roundFinished: true,
            matchWinner,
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
      startNewMatch: (
        playerNames?: Record<Player, string>,
        totalRounds?: number
      ) => {
        set((state) => ({
          history: [createEmptyBoard()],
          currentMove: 0,
          currentRound: 1,
          scores: { X: 0, O: 0 },
          roundFinished: false,
          matchWinner: null,
          playerNames: playerNames ?? state.playerNames,
          totalRounds: totalRounds ?? state.totalRounds,
        }));
      },
    })
  )
);
