import { create } from "zustand";
import { combine } from "zustand/middleware";
import { calculateWinner } from "../lib/calculateWinner";
import type { Score, Settings, Squares } from "../lib/types";

interface GameState {
  settings: Settings;
  score: Score;
  history: Squares[];
  currentMove: number;
}

type MoveUpdate = number | ((currentMove: number) => number);

function startRound(): Pick<GameState, "history" | "currentMove"> {
  return { history: [Array(9).fill(null)], currentMove: 0 };
}

const initialState: GameState = {
  settings: { xName: "Игрок 1", oName: "Игрок 2", rounds: 1 },
  score: { X: 0, O: 0 },
  ...startRound(),
};

export function scoreWithCurrentRound(score: Score, squares: Squares): Score {
  const winner = calculateWinner(squares);
  return winner ? { ...score, [winner]: score[winner] + 1 } : score;
}

export const useGameStore = create(combine(initialState, (set) => ({
  play: (next: Squares) => set((state) => ({
    history: [...state.history.slice(0, state.currentMove + 1), next],
    currentMove: state.currentMove + 1,
  })),
  setCurrentMove: (update: MoveUpdate) => set((state) => {
    const move = typeof update === "function" ? update(state.currentMove) : update;
    return move >= 0 && move < state.history.length ? { currentMove: move } : state;
  }),
  nextRound: () => set((state) => {
    const finalBoard = state.history[state.history.length - 1];
    if (state.currentMove !== state.history.length - 1 ||
        (!calculateWinner(finalBoard) && !finalBoard.every(Boolean))) return state;

    const score = scoreWithCurrentRound(state.score, finalBoard);
    const winsNeeded = Math.floor(state.settings.rounds / 2) + 1;
    if (score.X >= winsNeeded || score.O >= winsNeeded) return state;
    return { score, ...startRound() };
  }),
  newMatch: (settings: Settings) => set({
    settings,
    score: { X: 0, O: 0 },
    ...startRound(),
  }),
})));
