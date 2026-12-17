import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import type { Settings, Squares } from '../lib/types'

type Update<T> = T | ((previous: T) => T)

function newRound() {
  const history: Squares[] = [Array(9).fill(null)]
  return { history, currentMove: 0 }
}

const settings: Settings = { X: 'Игрок 1', O: 'Игрок 2', rounds: 3 }

export const useGameStore = create(combine(
  { ...newRound(), settings, score: { X: 0, O: 0 } },
  (set) => ({
    setHistory: (value: Update<Squares[]>) => set(state => ({
      history: typeof value === 'function' ? value(state.history) : value,
    })),
    setCurrentMove: (value: Update<number>) => set(state => ({
      currentMove: typeof value === 'function' ? value(state.currentMove) : value,
    })),
    nextRound: (score: { X: number; O: number }) => set({ ...newRound(), score }),
    newMatch: (settings: Settings) => set({ ...newRound(), settings, score: { X: 0, O: 0 } }),
  }),
))
