export type Player = 'X' | 'O';

export type SquareValue = Player | null;

export type Squares = SquareValue[];

export type PlayerNames = Record<Player, string>;

export type Scores = Record<Player, number>;
