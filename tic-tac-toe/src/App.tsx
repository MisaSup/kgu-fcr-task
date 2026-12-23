import { useState } from "react";

type Cell = "X" | "O" | null;

type SquareProps = {
  value: Cell;
  onClick: () => void;
};

function Square({ value, onClick }: SquareProps) {
  return (
    <button className="square" type="button" onClick={onClick}>
      {value}
    </button>
  );
}

type BoardProps = {
  cells: Cell[];
  isXNext: boolean;
  onMove: (cells: Cell[]) => void;
};

function Board({ cells, isXNext, onMove }: BoardProps) {
  const winner = findWinner(cells);

  function handleClick(index: number) {
    // Если игра окончена или клетка уже занята, ход не выполняется.
    if (winner || cells[index] !== null) {
      return;
    }

    const nextCells = cells.slice();
    nextCells[index] = isXNext ? "X" : "O";

    onMove(nextCells);
  }

  let status: string;

  if (winner) {
    status = `Победитель: ${winner}`;
  } else if (cells.every((cell) => cell !== null)) {
    status = "Ничья!";
  } else {
    status = `Следующий ход: ${isXNext ? "X" : "O"}`;
  }

  return (
    <div>
      <div className="status">{status}</div>

      {[0, 1, 2].map((row) => (
        <div className="board-row" key={row}>
          {[0, 1, 2].map((column) => {
            const index = row * 3 + column;

            return (
              <Square
                key={index}
                value={cells[index]}
                onClick={() => handleClick(index)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function findWinner(cells: Cell[]): Cell {
  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [first, second, third] of winningLines) {
    if (
      cells[first] !== null &&
      cells[first] === cells[second] &&
      cells[first] === cells[third]
    ) {
      return cells[first];
    }
  }

  return null;
}

function App() {
  const [history, setHistory] = useState<Cell[][]>([
    Array<Cell>(9).fill(null),
  ]);
  const [currentMove, setCurrentMove] = useState(0);

  const currentCells = history[currentMove];
  const isXNext = currentMove % 2 === 0;

  function handleMove(nextCells: Cell[]) {
    // При возвращении к старому ходу последующая история заменяется.
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextCells,
    ];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move: number) {
    setCurrentMove(move);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board
          cells={currentCells}
          isXNext={isXNext}
          onMove={handleMove}
        />
      </div>

      <div className="game-info">
        <ol>
          {history.map((_, move) => {
            const description =
              move === 0 ? "К началу игры" : `Перейти к ходу №${move}`;

            return (
              <li key={move}>
                <button type="button" onClick={() => jumpTo(move)}>
                  {description}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default App;