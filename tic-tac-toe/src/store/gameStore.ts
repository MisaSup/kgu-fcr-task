import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import type { MatchSettings, Player, RoundOutcome, Squares } from '../lib/types';

type Updater<T> = T | ((prev: T) => T);

const createEmptyBoard = (): Squares => Array<null>(9).fill(null);

export const useGameStore = create(
  combine(
    {
      history: [createEmptyBoard()] as Squares[],
      currentMove: 0,
      playerX: 'Игрок 1',
      playerO: 'Игрок 2',
      totalRounds: 3,
      currentRound: 1,
      scoreX: 0,
      scoreO: 0,
      roundOutcome: null as RoundOutcome,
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
      finishRound: (outcome: Exclude<RoundOutcome, null>) => {
        set((state) => {
          if (state.roundOutcome !== null) {
            return state;
          }
          return {
            roundOutcome: outcome,
            scoreX: outcome === 'X' ? state.scoreX + 1 : state.scoreX,
            scoreO: outcome === 'O' ? state.scoreO + 1 : state.scoreO,
          };
        });
      },
      nextRound: () => {
        set((state) => ({
          history: [createEmptyBoard()],
          currentMove: 0,
          currentRound: state.currentRound + 1,
          roundOutcome: null,
        }));
      },
      replayRound: () => {
        set({
          history: [createEmptyBoard()],
          currentMove: 0,
          roundOutcome: null,
        });
      },
      resetMatch: () => {
        set({
          history: [createEmptyBoard()],
          currentMove: 0,
          currentRound: 1,
          scoreX: 0,
          scoreO: 0,
          roundOutcome: null,
        });
      },
      applySettings: (settings: MatchSettings) => {
        set({
          playerX: settings.playerX,
          playerO: settings.playerO,
          totalRounds: settings.totalRounds,
          history: [createEmptyBoard()],
          currentMove: 0,
          currentRound: 1,
          scoreX: 0,
          scoreO: 0,
          roundOutcome: null,
        });
      },
    }),
  ),
);

export const getPlayerName = (
  player: Player,
  playerX: string,
  playerO: string,
): string => (player === 'X' ? playerX : playerO);
