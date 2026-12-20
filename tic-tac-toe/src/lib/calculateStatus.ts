import { calculateWinner } from './calculateWinner'
import type { Squares } from './types'

export function calculateStatus(squares: Squares, xIsNext: boolean): string {
  const winner = calculateWinner(squares)
  if (winner) {
    return `Winner: ${winner}`
  }
  if (squares.every((square) => square !== null)) {
    return 'Draw'
  }
  return `Next player: ${xIsNext ? 'X' : 'O'}`
}
