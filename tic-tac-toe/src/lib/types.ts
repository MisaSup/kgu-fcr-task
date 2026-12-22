export type Player = 'X' | 'O'

export type SquareValue = Player | null

export type Squares = SquareValue[]

export type RoundCount = 1 | 3 | 5

export type RoundOutcome = Player | 'draw'

export interface MatchSettings {
  player1: string
  player2: string
  rounds: RoundCount
}
