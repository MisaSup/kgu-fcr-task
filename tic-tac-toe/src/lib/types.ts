export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Squares = SquareValue[];

export interface PlayerNames {
  X: string;
  O: string;
}

export interface MatchScore {
  X: number;
  O: number;
}

export interface MatchSettings {
  playerX: string;
  playerO: string;
  totalRounds: number;
}
