export const PLAYERS = {
  X: "X",
  O: "O",
};

export const HUMAN_PLAYER = PLAYERS.X;
export const AI_PLAYER = PLAYERS.O;

export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function calculateWinner(board) {
  for (const [first, second, third] of WINNING_LINES) {
    const player = board[first];

    if (player && player === board[second] && player === board[third]) {
      return {
        player,
        winningCells: [first, second, third],
      };
    }
  }

  return null;
}

export function getNextPlayer(board) {
  const xMoves = board.filter((cell) => cell === PLAYERS.X).length;
  const oMoves = board.filter((cell) => cell === PLAYERS.O).length;

  return xMoves <= oMoves ? PLAYERS.X : PLAYERS.O;
}

export function isDraw(board) {
  return board.every(Boolean) && !calculateWinner(board);
}

export function getAvailableMoves(board) {
  return board.reduce((moves, cell, index) => {
    if (!cell) {
      moves.push(index);
    }

    return moves;
  }, []);
}

export function chooseAiMove(
  board,
  aiPlayer = AI_PLAYER,
  humanPlayer = HUMAN_PLAYER,
) {
  if (
    calculateWinner(board) ||
    isDraw(board) ||
    getNextPlayer(board) !== aiPlayer
  ) {
    return null;
  }

  let bestMove = null;
  let bestScore = Number.NEGATIVE_INFINITY;

  for (const move of getAvailableMoves(board)) {
    const nextBoard = placeMove(board, move, aiPlayer);
    const score = scoreBoard(nextBoard, false, aiPlayer, humanPlayer, 1);

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}

function scoreBoard(board, isAiTurn, aiPlayer, humanPlayer, depth) {
  const winner = calculateWinner(board);

  if (winner?.player === aiPlayer) {
    return 10 - depth;
  }

  if (winner?.player === humanPlayer) {
    return depth - 10;
  }

  if (isDraw(board)) {
    return 0;
  }

  const currentPlayer = isAiTurn ? aiPlayer : humanPlayer;
  const startingScore = isAiTurn
    ? Number.NEGATIVE_INFINITY
    : Number.POSITIVE_INFINITY;

  return getAvailableMoves(board).reduce((bestScore, move) => {
    const nextBoard = placeMove(board, move, currentPlayer);
    const score = scoreBoard(
      nextBoard,
      !isAiTurn,
      aiPlayer,
      humanPlayer,
      depth + 1,
    );

    return isAiTurn
      ? Math.max(bestScore, score)
      : Math.min(bestScore, score);
  }, startingScore);
}

function placeMove(board, move, player) {
  return board.map((cell, index) => (index === move ? player : cell));
}
