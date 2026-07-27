"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AI_PLAYER,
  calculateWinner,
  chooseAiMove,
  getNextPlayer,
  HUMAN_PLAYER,
  isDraw,
} from "./gameLogic";

const AI_MOVE_DELAY_MS = 450;

export default function Home() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [aiThinking, setAiThinking] = useState(false);
  const winner = useMemo(() => calculateWinner(board), [board]);
  const nextPlayer = getNextPlayer(board);
  const gameIsDraw = isDraw(board);
  const isGameOver = Boolean(winner) || gameIsDraw;
  const isAiTurn = nextPlayer === AI_PLAYER && !isGameOver;

  const status = winner
    ? winner.player === HUMAN_PLAYER
      ? "You win!"
      : "AI wins!"
    : gameIsDraw
      ? "It's a draw!"
      : isAiTurn || aiThinking
        ? "AI is thinking..."
        : "Your turn. You are X.";

  useEffect(() => {
    if (!isAiTurn) {
      setAiThinking(false);
      return;
    }

    setAiThinking(true);

    const moveTimer = window.setTimeout(() => {
      setBoard((currentBoard) => {
        const aiMove = chooseAiMove(currentBoard);

        if (aiMove === null) {
          return currentBoard;
        }

        return currentBoard.map((cell, cellIndex) =>
          cellIndex === aiMove ? AI_PLAYER : cell,
        );
      });
      setAiThinking(false);
    }, AI_MOVE_DELAY_MS);

    return () => window.clearTimeout(moveTimer);
  }, [isAiTurn]);

  function handleCellClick(index) {
    if (board[index] || isGameOver || isAiTurn || aiThinking) {
      return;
    }

    setBoard((currentBoard) =>
      currentBoard.map((cell, cellIndex) =>
        cellIndex === index ? HUMAN_PLAYER : cell,
      ),
    );
  }

  function resetGame() {
    setAiThinking(false);
    setBoard(Array(9).fill(null));
  }

  return (
    <main className="page-shell">
      <section className="game-card" aria-labelledby="game-title">
        <p className="eyebrow">Simple browser game</p>
        <h1 id="game-title">Tic Tac Toe</h1>
        <p className="intro">
          You are X. Challenge the AI as O and try to connect three cells first.
        </p>

        <div className="players" aria-label="Players">
          <span>You: {HUMAN_PLAYER}</span>
          <span>AI: {AI_PLAYER}</span>
        </div>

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
                disabled={Boolean(cell) || isGameOver || isAiTurn || aiThinking}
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
