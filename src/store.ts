import { create } from "zustand";
import { winner } from "./logic";
import type { Cells, Settings } from "./types";
interface State {
  history: Cells[];
  currentMove: number;
  settings: Settings;
  score: { X: number; O: number };
  start: (settings: Settings) => void;
  play: (i: number) => void;
  jump: (i: number) => void;
  advance: () => void;
}
const empty = () => ({
  history: [Array(9).fill(null) as Cells],
  currentMove: 0,
});
export const useGameStore = create<State>((set) => ({
  ...empty(),
  settings: { X: "Игрок X", O: "Игрок O", rounds: 3 },
  score: { X: 0, O: 0 },
  start: (settings) => set({ ...empty(), score: { X: 0, O: 0 }, settings }),
  jump: (currentMove) => set({ currentMove }),
  play: (i) =>
    set(({ history, currentMove }) => {
      const cells = history[currentMove];
      if (cells[i] || winner(cells)) return {};
      const copy = cells.slice();
      copy[i] = currentMove % 2 ? "O" : "X";
      return {
        history: [...history.slice(0, currentMove + 1), copy],
        currentMove: currentMove + 1,
      };
    }),
  advance: () =>
    set(({ history, currentMove, score }) => {
      const win = winner(history[currentMove]);
      return {
        ...empty(),
        score: win ? { ...score, [win]: score[win] + 1 } : score,
      };
    }),
}));
