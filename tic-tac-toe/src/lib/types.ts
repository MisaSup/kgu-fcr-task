export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Squares = SquareValue[];

export interface PlayerNames {
  X: string;
  O: string;
}

export interface Scores {
  X: number;
  O: number;
}

export interface MatchSettings {
  player1Name: string;
  player2Name: string;
  totalRounds: number;
}
