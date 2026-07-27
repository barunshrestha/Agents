import assert from "node:assert/strict";
import test from "node:test";

import {
  AI_PLAYER,
  calculateWinner,
  chooseAiMove,
  getNextPlayer,
  HUMAN_PLAYER,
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

test("AI takes an immediate winning move", () => {
  const board = [
    AI_PLAYER,
    AI_PLAYER,
    null,
    HUMAN_PLAYER,
    HUMAN_PLAYER,
    null,
    HUMAN_PLAYER,
    null,
    null,
  ];

  assert.equal(chooseAiMove(board), 2);
});

test("AI blocks the player's immediate winning move", () => {
  const board = [
    HUMAN_PLAYER,
    HUMAN_PLAYER,
    null,
    AI_PLAYER,
    null,
    null,
    null,
    null,
    null,
  ];

  assert.equal(chooseAiMove(board), 2);
});

test("AI does not move when it is the player's turn", () => {
  const board = [
    HUMAN_PLAYER,
    AI_PLAYER,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ];

  assert.equal(chooseAiMove(board), null);
});
