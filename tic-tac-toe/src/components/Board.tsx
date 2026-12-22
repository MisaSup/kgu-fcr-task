import { calculateWinner } from '../lib/calculateWinner'
import type { Squares } from '../lib/types'
import Square from './Square'
import styles from './Board.module.css'

interface BoardProps {
  xIsNext: boolean
  squares: Squares
  onPlay: (nextSquares: Squares) => void
}

export default function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return
    }
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    onPlay(nextSquares)
  }

  return (
    <div className={styles.board}>
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onSquareClick={() => handleClick(index)}
        />
      ))}
    </div>
  )
}
