export type Player = 'X' | 'O';

export type SquareValue = Player | null;

export type Squares = SquareValue[];

export type RoundResult = Player | 'draw';

export type RoundsCount = 1 | 3 | 5;

export type MatchSettings = {
    playerXName: string;
    playerOName: string;
    rounds: RoundsCount;
};

export type Scores = Record<Player, number>;
