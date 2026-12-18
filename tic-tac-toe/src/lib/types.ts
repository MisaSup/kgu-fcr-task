export type Player = "X" | "O";
export type SquareValue = Player | null;
export type Squares = SquareValue[];
export type Score = Record<Player, number>;

export interface Settings {
  xName: string;
  oName: string;
  rounds: number;
}
