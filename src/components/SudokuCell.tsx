"use client";

import type { CellValue } from "@/types/sudoku";

interface SudokuCellProps {
  value: CellValue;
  given: boolean;
  selected: boolean;
  memo: (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9)[];
  memoMode: boolean;
  onClick: () => void;
  index: number;
}

const SUB_GRID = [
  [0, 1, 2, 9, 10, 11, 18, 19, 20],
  [3, 4, 5, 12, 13, 14, 21, 22, 23],
  [6, 7, 8, 15, 16, 17, 24, 25, 26],
  [27, 28, 29, 36, 37, 38, 45, 46, 47],
  [30, 31, 32, 39, 40, 41, 48, 49, 50],
  [33, 34, 35, 42, 43, 44, 51, 52, 53],
  [54, 55, 56, 63, 64, 65, 72, 73, 74],
  [57, 58, 59, 66, 67, 68, 75, 76, 77],
  [60, 61, 62, 69, 70, 71, 78, 79, 80],
];

function getSubGridIndex(i: number): number {
  for (let g = 0; g < 9; g++) {
    if (SUB_GRID[g].includes(i)) return g;
  }
  return 0;
}

export function SudokuCell({
  value,
  given,
  selected,
  memo,
  memoMode,
  onClick,
  index,
}: SudokuCellProps) {
  const row = Math.floor(index / 9);
  const col = index % 9;
  const subGrid = getSubGridIndex(index);
  const thickRight = col === 2 || col === 5;
  const thickBottom = row === 2 || row === 5;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        aspect-square w-full min-w-0 border border-grid
        flex items-center justify-center
        text-lg sm:text-xl font-medium
        transition-colors duration-75
        select-none
        ${thickRight ? "border-r-2 border-r-ink" : ""}
        ${thickBottom ? "border-b-2 border-b-ink" : ""}
        ${given ? "bg-cell text-ink font-semibold" : "bg-cell text-user"}
        ${selected ? "bg-selected ring-1 ring-inset ring-ink" : ""}
        ${!selected && !given ? "hover:bg-highlight" : ""}
      `}
      style={{ borderRightWidth: thickRight ? 2 : 1, borderBottomWidth: thickBottom ? 2 : 1 }}
    >
      {value !== 0 ? (
        <span>{value}</span>
      ) : memoMode && memo.length > 0 ? (
        <span className="text-[10px] sm:text-xs text-memo grid grid-cols-3 grid-rows-3 w-full h-full p-0.5 items-center justify-items-center">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) =>
            memo.includes(n as 1) ? (
              <span key={n}>{n}</span>
            ) : (
              <span key={n} className="invisible">
                -
              </span>
            )
          )}
        </span>
      ) : null}
    </button>
  );
}
