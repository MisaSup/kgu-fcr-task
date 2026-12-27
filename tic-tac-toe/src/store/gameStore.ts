import { create } from "zustand";
import { combine } from "zustand/middleware";
import type { Squares } from "../lib/types";

type Updater<T> = T | ((prev: T) => T);

const resolveUpdater = <T,>(value: Updater<T>, prev: T): T =>
  typeof value === "function" ? (value as (prev: T) => T)(prev) : value;

const emptyBoard = (): Squares => Array<null>(9).fill(null);

export const useGameStore = create(
  combine(
    {
      history: [emptyBoard()] as Squares[],
      currentMove: 0,
    },
    (set) => ({
      setHistory: (nextHistory: Updater<Squares[]>) =>
        set((state) => ({
          history: resolveUpdater(nextHistory, state.history),
        })),

      setCurrentMove: (nextMove: Updater<number>) =>
        set((state) => ({
          currentMove: resolveUpdater(nextMove, state.currentMove),
        })),

      reset: () =>
        set({
          history: [emptyBoard()],
          currentMove: 0,
        }),
    }),
  ),
);