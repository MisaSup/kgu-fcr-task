import { useState } from 'react'

type Player = 'X' | 'O'
type Cell = Player | null
type Position = readonly Cell[]

const emptyBoard: Position = Array<Cell>(9).fill(null)
const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function winningLine(squares: Position) {
  return lines.find(([a, b, c]) =>
    squares[a] && squares[a] === squares[b] && squares[a] === squares[c]
  )
}

type SquareProps = {
  index: number
  value: Cell
  highlighted: boolean
  disabled: boolean
  onSelect: () => void
}

function Square({ index, value, highlighted, disabled, onSelect }: SquareProps) {
  return (
    <button
      className={highlighted ? 'square winning' : 'square'}
      aria-label={`Клетка ${index + 1}, ${value ?? 'пусто'}`}
      disabled={disabled}
      onClick={onSelect}
    >
      {value && <span data-mark={value}>{value}</span>}
    </button>
  )
}

type BoardProps = {
  squares: Position
  nextPlayer: Player
  onPlay: (position: Position) => void
}

function Board({ squares, nextPlayer, onPlay }: BoardProps) {
  const line = winningLine(squares)
  const winner = line && squares[line[0]]
  const finished = Boolean(winner) || squares.every(Boolean)

  function play(index: number) {
    if (finished || squares[index]) return
    const next = squares.slice()
    next[index] = nextPlayer
    onPlay(next)
  }

  return (
    <section className="game-board" aria-label="Игровое поле">
      <div className="status" role="status">
        {winner ? 'Победитель' : finished ? 'Ничья' : 'Сейчас ходит'}
        {(winner || !finished) && (
          <strong data-mark={winner ?? nextPlayer}>{winner ?? nextPlayer}</strong>
        )}
      </div>
      <div className="board">
        {[0, 3, 6].map(start => (
          <div className="board-row" key={start}>
            {[start, start + 1, start + 2].map(index => (
              <Square
                key={index}
                index={index}
                value={squares[index]}
                highlighted={line?.includes(index) ?? false}
                disabled={finished || squares[index] !== null}
                onSelect={() => play(index)}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [history, setHistory] = useState<Position[]>([emptyBoard])
  const [currentMove, setCurrentMove] = useState(0)
  const nextPlayer = currentMove % 2 === 0 ? 'X' : 'O'

  function handlePlay(position: Position) {
    const nextHistory = [...history.slice(0, currentMove + 1), position]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function reset() {
    setHistory([emptyBoard])
    setCurrentMove(0)
  }

  return (
    <main>
      <header>
        <h1>Крестики-нолики</h1>
        <button className="reset" onClick={reset} disabled={history.length === 1}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
            strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" />
          </svg>
          Новая игра
        </button>
      </header>
      <div className="game">
        <Board squares={history[currentMove]} nextPlayer={nextPlayer} onPlay={handlePlay} />
        <section className="game-info">
          <h2>История ходов</h2>
          <ol>
            {history.map((position, move) => {
              const cell = move && position.findIndex((value, i) => value !== history[move - 1][i])
              const mark = position[cell]
              return (
                <li key={move}>
                  <button
                    aria-current={move === currentMove ? 'step' : undefined}
                    onClick={() => setCurrentMove(move)}
                  >
                    {move === 0 ? 'Начало игры' : (
                      <>
                        <strong data-mark={mark}>{mark}</strong>
                        Ход {move}
                        <span>Клетка {cell + 1}</span>
                      </>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </main>
  )
}
