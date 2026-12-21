import { useState } from 'react'

type Player = 'X' | 'O'
type SquareValue = Player | null
type Squares = SquareValue[]

const WINNING_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const calculateWinner = (squares: Squares): Player | null => {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    const first = squares[a]

    if (first && first === squares[b] && first === squares[c]) {
      return first
    }
  }

  return null
}

type SquareProps = {
  value: SquareValue
  onSquareClick: () => void
}

const Square = ({ value, onSquareClick }: SquareProps) => {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  )
}

type BoardProps = {
  xIsNext: boolean
  squares: Squares
  onPlay: (nextSquares: Squares) => void
}

const Board = ({ xIsNext, squares, onPlay }: BoardProps) => {
  const winner = calculateWinner(squares)
  const status = winner
    ? `Победитель: ${winner}`
    : `Следующий ход: ${xIsNext ? 'X' : 'O'}`

  const handleClick = (index: number) => {
    if (squares[index] || winner) {
      return
    }

    const nextSquares = squares.slice()
    nextSquares[index] = xIsNext ? 'X' : 'O'
    onPlay(nextSquares)
  }

  const renderSquare = (index: number) => {
    return <Square value={squares[index]} onSquareClick={() => handleClick(index)} />
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </>
  )
}

const Game = () => {
  const [history, setHistory] = useState<Squares[]>([Array<SquareValue>(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  const handlePlay = (nextSquares: Squares) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  const jumpTo = (nextMove: number) => {
    setCurrentMove(nextMove)
  }

  const moves = history.map((_squares, move) => {
    const description = move > 0 ? `Перейти к ходу #${move}` : 'Перейти к началу игры'

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  )
}

const App = () => {
  return <Game />
}

export default App
