"use client";

import { SudokuCell } from "./SudokuCell";
import type { Board } from "@/types/sudoku";
import type { MemoBoard } from "@/types/sudoku";

interface SudokuGridProps {
  board: Board;
  given: boolean[];
  selectedIndex: number | null;
  memoBoard: MemoBoard;
  memoMode: boolean;
  onSelectCell: (index: number) => void;
}

export function SudokuGrid({
  board,
  given,
  selectedIndex,
  memoBoard,
  memoMode,
  onSelectCell,
}: SudokuGridProps) {
  return (
    <div className="grid grid-cols-9 gap-0 max-w-[min(90vmin,28rem)] mx-auto bg-grid p-0.5 rounded-sm shadow-sm">
      {board.map((value, i) => (
        <SudokuCell
          key={i}
          index={i}
          value={value}
          given={given[i]}
          selected={selectedIndex === i}
          memo={memoBoard[i] ?? []}
          memoMode={memoMode}
          onClick={() => onSelectCell(i)}
        />
      ))}
    </div>
  );
}
