import { useState } from "react";

type Player = "X" | "O";
type Squares = (Player | null)[];

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function calculateWinner(squares: Squares): Player | null {
  for (const [a, b, c] of lines) {
    const player = squares[a];
    if (player && player === squares[b] && player === squares[c]) return player;
  }
  return null;
}

function Square({ value, index, onClick }: {
  value: Player | null;
  index: number;
  onClick: () => void;
}) {
  return (
    <button type="button" className="square" onClick={onClick}
      aria-label={`Клетка ${index + 1}: ${value ?? "пусто"}`}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }: {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (next: Squares) => void;
}) {
  const winner = calculateWinner(squares);
  const nextPlayer = xIsNext ? "X" : "O";
  const status = winner ? `Победитель: ${winner}`
    : squares.every(Boolean) ? "Ничья" : `Следующий ход: ${nextPlayer}`;

  function play(index: number) {
    if (winner || squares[index]) return;
    const next = [...squares];
    next[index] = nextPlayer;
    onPlay(next);
  }

  return (
    <>
      <div className="status" role="status">{status}</div>
      {[0, 3, 6].map((start) => (
        <div className="board-row" key={start}>
          {[start, start + 1, start + 2].map((index) => (
            <Square key={index} index={index} value={squares[index]} onClick={() => play(index)} />
          ))}
        </div>
      ))}
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState<Squares[]>([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  function handlePlay(next: Squares) {
    const nextHistory = [...history.slice(0, currentMove + 1), next];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  return (
    <main className="game">
      <div className="game-board">
        <Board xIsNext={currentMove % 2 === 0} squares={history[currentMove]} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>
          {history.map((_, move) => (
            <li key={move}>
              <button type="button" aria-current={currentMove === move ? "step" : undefined}
                onClick={() => setCurrentMove(move)}>
                {move === 0 ? "Начало игры" : `Перейти к ходу ${move}`}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
