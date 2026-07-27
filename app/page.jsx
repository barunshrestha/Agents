"use client";

import { useMemo, useState } from "react";
import { calculateWinner, getNextPlayer, isDraw } from "./gameLogic";

export default function Home() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const winner = useMemo(() => calculateWinner(board), [board]);
  const nextPlayer = getNextPlayer(board);
  const gameIsDraw = isDraw(board);
  const isGameOver = Boolean(winner) || gameIsDraw;

  const status = winner
    ? `Player ${winner.player} wins!`
    : gameIsDraw
      ? "It's a draw!"
      : `Player ${nextPlayer}'s turn`;

  function handleCellClick(index) {
    if (board[index] || isGameOver) {
      return;
    }

    setBoard((currentBoard) =>
      currentBoard.map((cell, cellIndex) =>
        cellIndex === index ? nextPlayer : cell,
      ),
    );
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
  }

  return (
    <main className="page-shell">
      <section className="game-card" aria-labelledby="game-title">
        <p className="eyebrow">Simple browser game</p>
        <h1 id="game-title">Tic Tac Toe</h1>
        <p className="intro">
          Take turns placing X and O. First player to connect three cells wins.
        </p>

        <div className="status-panel" role="status" aria-live="polite">
          {status}
        </div>

        <div className="board" aria-label="Tic Tac Toe board">
          {board.map((cell, index) => {
            const isWinningCell = winner?.winningCells.includes(index);
            const label = cell
              ? `Cell ${index + 1}, ${cell}`
              : `Cell ${index + 1}, empty`;

            return (
              <button
                className={isWinningCell ? "cell winning-cell" : "cell"}
                type="button"
                key={index}
                aria-label={label}
                onClick={() => handleCellClick(index)}
                disabled={Boolean(cell) || isGameOver}
              >
                {cell}
              </button>
            );
          })}
        </div>

        <button className="reset-button" type="button" onClick={resetGame}>
          Reset game
        </button>
      </section>
    </main>
  );
}
