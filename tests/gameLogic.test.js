import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateWinner,
  getNextPlayer,
  isDraw,
  PLAYERS,
} from "../app/gameLogic.js";

test("detects a winning row", () => {
  const board = [
    PLAYERS.X,
    PLAYERS.X,
    PLAYERS.X,
    null,
    PLAYERS.O,
    null,
    PLAYERS.O,
    null,
    null,
  ];

  assert.deepEqual(calculateWinner(board), {
    player: PLAYERS.X,
    winningCells: [0, 1, 2],
  });
});

test("detects a draw when the full board has no winner", () => {
  const board = [
    PLAYERS.X,
    PLAYERS.O,
    PLAYERS.X,
    PLAYERS.X,
    PLAYERS.O,
    PLAYERS.O,
    PLAYERS.O,
    PLAYERS.X,
    PLAYERS.X,
  ];

  assert.equal(calculateWinner(board), null);
  assert.equal(isDraw(board), true);
});

test("selects X first and alternates turns", () => {
  assert.equal(getNextPlayer(Array(9).fill(null)), PLAYERS.X);
  assert.equal(
    getNextPlayer([PLAYERS.X, null, null, null, null, null, null, null, null]),
    PLAYERS.O,
  );
});
