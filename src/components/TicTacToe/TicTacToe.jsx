import React, { useState, useCallback } from "react";
import Grid from "./Grid";
import Scoreboard from "../Scoreboard";

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], cells: [a, b, c] };
    }
  }
  return null;
}

function freshBoard() {
  return Array(9).fill(null);
}

export default function TicTacToe({ navigate, storage }) {
  const [board, setBoard] = useState(freshBoard);
  const [turn, setTurn] = useState("X");
  const [winInfo, setWinInfo] = useState(null); // { winner, cells }
  const [isDraw, setIsDraw] = useState(false);

  const ttt = storage.getGame("ticTacToe");

  const handleCellClick = useCallback(
    (i) => {
      if (board[i] || winInfo || isDraw) return;

      const next = [...board];
      next[i] = turn;
      setBoard(next);

      const result = checkWinner(next);
      if (result) {
        setWinInfo(result);
        if (result.winner === "X") {
          storage.setGame("ticTacToe", { wins: (ttt.wins || 0) + 1 });
        } else {
          storage.setGame("ticTacToe", { losses: (ttt.losses || 0) + 1 });
        }
        return;
      }

      if (next.every(Boolean)) {
        setIsDraw(true);
        storage.setGame("ticTacToe", { draws: (ttt.draws || 0) + 1 });
        return;
      }

      setTurn((t) => (t === "X" ? "O" : "X"));
    },
    [board, turn, winInfo, isDraw, ttt, storage]
  );

  const resetGame = () => {
    setBoard(freshBoard());
    setTurn("X");
    setWinInfo(null);
    setIsDraw(false);
  };

  const latest = storage.getGame("ticTacToe");

  const statusText = winInfo
    ? `${winInfo.winner} Wins! 🎉`
    : isDraw
    ? "It's a Draw! 🤝"
    : `${turn}'s turn`;

  const statusColor = winInfo
    ? winInfo.winner === "X"
      ? "text-indigo-600"
      : "text-orange-500"
    : isDraw
    ? "text-gray-500"
    : turn === "X"
    ? "text-indigo-600"
    : "text-orange-500";

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-1 text-sm text-gray-500 bg-white border border-gray-200 px-3 py-2 rounded-lg active:scale-95 transition-transform"
        >
          ← Home
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold text-gray-900">
          Tic-Tac-Toe
        </h1>
        <button
          onClick={resetGame}
          className="text-sm bg-indigo-600 text-white px-3 py-2 rounded-lg active:scale-95 transition-transform"
        >
          Reset
        </button>
      </div>

      {/* Scoreboard */}
      <Scoreboard
        stats={[
          { label: "Wins (X)", value: latest.wins || 0, color: "text-indigo-600" },
          { label: "Draws",    value: latest.draws || 0 },
          { label: "Wins (O)", value: latest.losses || 0, color: "text-orange-500" },
        ]}
      />

      {/* Status */}
      <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 flex items-center justify-between mb-1 shadow-sm">
        <span className={`font-semibold text-base ${statusColor}`}>
          {statusText}
        </span>
        {!winInfo && !isDraw && (
          <div className="flex gap-1">
            <span className={`w-2.5 h-2.5 rounded-full ${turn === "X" ? "bg-indigo-600" : "bg-gray-200"}`} />
            <span className={`w-2.5 h-2.5 rounded-full ${turn === "O" ? "bg-orange-500" : "bg-gray-200"}`} />
          </div>
        )}
      </div>

      {/* Grid */}
      <Grid
        board={board}
        winCells={winInfo?.cells || []}
        onCellClick={handleCellClick}
      />

      {(winInfo || isDraw) && (
        <button
          onClick={resetGame}
          className="w-full mt-2 bg-indigo-600 text-white font-semibold py-3 rounded-xl active:scale-95 transition-transform"
        >
          Play Again
        </button>
      )}
    </div>
  );
}
