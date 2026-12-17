import { useState } from 'react'

export type Player = 'X' | 'O'
export type SquareValue = Player | null
export type Squares = SquareValue[]

function calculateWinner(squares: Squares): SquareValue {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ]
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

function Square({ value, onClick }: { value: SquareValue; onClick: () => void }) {
  return <button className="square" onClick={onClick}>{value}</button>
}

type BoardProps = {
  squares: Squares
  xIsNext: boolean
  onPlay: (next: Squares) => void
}

function Board({ squares, xIsNext, onPlay }: BoardProps) {
  const winner = calculateWinner(squares)
  const player = xIsNext ? 'X' : 'O'

  function play(index: number) {
    if (winner || squares[index]) return
    const next = squares.slice()
    next[index] = player
    onPlay(next)
  }

  return (
    <div>
      <div className="status" role="status">
        {winner ? 'Победил ' + winner : squares.every(Boolean) ? 'Ничья' : 'Ходит ' + player}
      </div>
      {[0, 3, 6].map(start => (
        <div className="board-row" key={start}>
          {[start, start + 1, start + 2].map(i => (
            <Square key={i} value={squares[i]} onClick={() => play(i)} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Game() {
  const [history, setHistory] = useState<Squares[]>([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)

  function handlePlay(next: Squares) {
    setHistory([...history.slice(0, currentMove + 1), next])
    setCurrentMove(currentMove + 1)
  }

  return (
    <main className="game">
      <Board squares={history[currentMove]} xIsNext={currentMove % 2 === 0} onPlay={handlePlay} />
      <ol className="game-info">
        {history.map((_, move) => (
          <li key={move}>
            <button disabled={move === currentMove} onClick={() => setCurrentMove(move)}>
              {move ? 'Ход ' + move : 'К началу'}
            </button>
          </li>
        ))}
      </ol>
    </main>
  )
}
