export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Squares = SquareValue[];

export type RoundResult = Player | 'draw' | null;

export type Score = Record<Player, number>;

export type GameSettings = {
  playerX: string;
  playerO: string;
  totalRounds: number;
};
