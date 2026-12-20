import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { calculateWinner } from '../lib/calculateWinner'
import type {
  MatchSettings,
  Player,
  RoundCount,
  RoundOutcome,
  Squares,
} from '../lib/types'

type ValueOrUpdater<T> = T | ((prev: T) => T)

function resolveUpdater<T>(value: ValueOrUpdater<T>, prev: T): T {
  return typeof value === 'function' ? (value as (prev: T) => T)(prev) : value
}

function createEmptyBoard(): Squares {
  return Array(9).fill(null)
}

interface GameState {
  history: Squares[]
  currentMove: number
  playerNames: Record<Player, string>
  totalRounds: RoundCount
  roundNumber: number
  scores: Record<Player, number>
  roundOutcome: RoundOutcome | null
  matchWinner: Player | null
}

interface GameActions {
  setHistory: (nextHistory: ValueOrUpdater<Squares[]>) => void
  setCurrentMove: (nextMove: ValueOrUpdater<number>) => void
  play: (nextSquares: Squares) => void
  jumpTo: (move: number) => void
  startNextRound: () => void
  startMatch: (settings: MatchSettings) => void
}

export type GameStore = GameState & GameActions

const initialState: GameState = {
  history: [createEmptyBoard()],
  currentMove: 0,
  playerNames: { X: 'Игрок 1', O: 'Игрок 2' },
  totalRounds: 1,
  roundNumber: 1,
  scores: { X: 0, O: 0 },
  roundOutcome: null,
  matchWinner: null,
}

export const useGameStore = create<GameStore>()(
  combine(initialState, (set, get) => ({
    setHistory: (nextHistory) =>
      set((state) => ({
        history: resolveUpdater(nextHistory, state.history),
      })),

    setCurrentMove: (nextMove) =>
      set((state) => ({
        currentMove: resolveUpdater(nextMove, state.currentMove),
      })),

    play: (nextSquares) => {
      const state = get()
      if (state.roundOutcome !== null || state.matchWinner !== null) {
        return
      }

      const nextHistory = [
        ...state.history.slice(0, state.currentMove + 1),
        nextSquares,
      ]
      const winner = calculateWinner(nextSquares)
      const isDraw =
        winner === null && nextSquares.every((square) => square !== null)

      if (winner) {
        const nextScores: Record<Player, number> = {
          ...state.scores,
          [winner]: state.scores[winner] + 1,
        }
        const winsNeeded = Math.floor(state.totalRounds / 2) + 1

        set({
          history: nextHistory,
          currentMove: nextHistory.length - 1,
          scores: nextScores,
          roundOutcome: winner,
          matchWinner: nextScores[winner] >= winsNeeded ? winner : null,
        })
        return
      }

      set({
        history: nextHistory,
        currentMove: nextHistory.length - 1,
        roundOutcome: isDraw ? 'draw' : null,
      })
    },

    jumpTo: (move) =>
      set((state) => ({
        currentMove: Math.min(Math.max(move, 0), state.history.length - 1),
      })),

    startNextRound: () => {
      const { roundOutcome, matchWinner } = get()
      if (roundOutcome === null || matchWinner !== null) {
        return
      }

      set((state) => ({
        history: [createEmptyBoard()],
        currentMove: 0,
        roundOutcome: null,
        roundNumber:
          roundOutcome === 'draw' ? state.roundNumber : state.roundNumber + 1,
      }))
    },

    startMatch: ({ player1, player2, rounds }) => {
      set({
        history: [createEmptyBoard()],
        currentMove: 0,
        playerNames: { X: player1, O: player2 },
        totalRounds: rounds,
        roundNumber: 1,
        scores: { X: 0, O: 0 },
        roundOutcome: null,
        matchWinner: null,
      })
    },
  })),
)
