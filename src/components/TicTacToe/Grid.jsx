import React from "react";
import Cell from "./Cell";

/**
 * TTT Grid
 * Props:
 *   board: Array(9) of "X" | "O" | null
 *   winCells: number[]
 *   onCellClick: (index: number) => void
 */
export default function Grid({ board, winCells, onCellClick }) {
  return (
    <div className="grid grid-cols-3 gap-2 my-4">
      {board.map((cell, i) => (
        <Cell
          key={i}
          value={cell}
          isWinner={winCells.includes(i)}
          onClick={() => onCellClick(i)}
        />
      ))}
    </div>
  );
}
