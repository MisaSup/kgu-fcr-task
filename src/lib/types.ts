export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Squares = SquareValue[];
export type RoundResult = Player | 'draw' | null;

export interface PlayerNames {
  X: string;
  O: string;
}

export interface MatchSettings {
  playerXName: string;
  playerOName: string;
  totalRounds: number;
}
