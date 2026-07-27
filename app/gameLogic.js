export const PLAYERS = {
  X: "X",
  O: "O",
};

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
