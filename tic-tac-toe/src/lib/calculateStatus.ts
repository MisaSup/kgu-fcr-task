import type { Squares, Settings } from './types'
import { calculateWinner } from './calculateWinner'

export function calculateStatus(board: Squares, settings: Settings, score: { X: number; O: number }) {
  const winner = calculateWinner(board)
  const draw = !winner && board.every(Boolean)
  const points = { ...score }
  if (winner) points[winner]++
  const finished = winner && points[winner] > settings.rounds / 2
  const next = board.filter(Boolean).length % 2 === 0 ? 'X' : 'O'
  let message = 'Ходит ' + settings[next] + ' · ' + next
  if (draw) message = 'Ничья. Переиграйте раунд'
  if (winner) message = (finished ? 'Победа в матче' : 'Победа в раунде') + ' · ' + settings[winner]
  return { winner, draw, points, finished, message }
}
