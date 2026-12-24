import { useState } from 'react';

type Player = 'X' | 'O';
type SquareValue = Player | null;
type Squares = SquareValue[];
type SquareProps = { value: SquareValue; onSquareClick: () => void; position: number };
type BoardProps = { xIsNext: boolean; squares: Squares; onPlay: (nextSquares: Squares) => void };

function Square({ value, onSquareClick, position }: SquareProps) {
  return <button className="square" onClick={onSquareClick} aria-label={`Клетка ${position}: ${value ?? 'пусто'}`}>{value}</button>;
}

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(index: number) {
    if (calculateWinner(squares) || squares[index]) return;
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const status = winner ? `Победитель: ${winner}`
    : squares.every(Boolean) ? 'Ничья' : `Следующий игрок: ${xIsNext ? 'X' : 'O'}`;

  return (
    <div>
      <div className="status" role="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} position={1} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} position={2} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} position={3} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} position={4} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} position={5} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} position={6} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} position={7} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} position={8} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} position={9} />
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState<Squares[]>([Array<SquareValue>(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: Squares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  return (
    <main>
      <h1>Крестики-нолики</h1>
      <div className="game">
        <div className="game-board">
          <Board xIsNext={currentMove % 2 === 0} squares={currentSquares} onPlay={handlePlay} />
        </div>
        <div className="game-info">
          <ol>{history.map((_, move) => <li key={move}>
            <button onClick={() => setCurrentMove(move)} aria-current={move === currentMove ? 'step' : undefined}>
              {move ? `Перейти к ходу #${move}` : 'К началу игры'}
            </button>
          </li>)}</ol>
        </div>
      </div>
    </main>
  );
}

function calculateWinner(squares: Squares): Player | null {
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
  }
  return null;
}
