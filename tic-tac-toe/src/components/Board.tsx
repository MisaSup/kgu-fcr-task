import type { Squares } from '../lib/types'
import { calculateWinner } from '../lib/calculateWinner'
import { Square } from './Square'
import styles from './Board.module.css'

type Props = { xIsNext: boolean; squares: Squares; onPlay: (next: Squares) => void }

export function Board({ xIsNext, squares, onPlay }: Props) {
  function play(i: number) {
    if (squares[i] || calculateWinner(squares)) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className={styles.board}>
      {squares.map((value, i) => (
        <Square key={i} index={i} value={value} onClick={() => play(i)} />
      ))}
    </div>
  )
}
