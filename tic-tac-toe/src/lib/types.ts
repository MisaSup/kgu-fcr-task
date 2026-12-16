export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Squares = SquareValue[];
export type RoundOutcome = Player | 'draw' | null;

export interface MatchSettings {
  playerX: string;
  playerO: string;
  totalRounds: number;
}
