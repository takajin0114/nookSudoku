"use client";

import { useCallback, useState } from "react";
import { Pencil } from "lucide-react";
import { SudokuGrid } from "@/components/SudokuGrid";
import { NumberPad } from "@/components/NumberPad";
import { DifficultySelect } from "@/components/DifficultySelect";
import { generatePuzzle } from "@/lib/sudoku";
import type { Board, CellValue, Difficulty, MemoBoard } from "@/types/sudoku";

function createEmptyMemos(): MemoBoard {
  return Array.from({ length: 81 }, () => []);
}

function initPuzzle() {
  const { board, solution, given } = generatePuzzle("medium");
  return { board, solution, given };
}

export default function Home() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [puzzle, setPuzzle] = useState(initPuzzle);
  const board = puzzle.board;
  const setBoard = useCallback(
    (updater: Board | ((prev: Board) => Board)) => {
      setPuzzle((p) => ({
        ...p,
        board: typeof updater === "function" ? updater(p.board) : updater,
      }));
    },
    []
  );
  const given = puzzle.given;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [memoBoard, setMemoBoard] = useState<MemoBoard>(createEmptyMemos);
  const [memoMode, setMemoMode] = useState(false);

  const startNewPuzzle = useCallback(() => {
    const { board: b, solution: s, given: g } = generatePuzzle(difficulty);
    setPuzzle({ board: b, solution: s, given: g });
    setMemoBoard(createEmptyMemos());
    setSelectedIndex(null);
  }, [difficulty]);

  const handleSelectCell = useCallback((index: number) => {
    if (given[index]) return;
    setSelectedIndex(index);
  }, [given]);

  const handleNumber = useCallback(
    (n: number) => {
      if (selectedIndex === null) return;
      const v = n as CellValue;
      if (memoMode) {
        setMemoBoard((prev) => {
          const next = prev.map((arr) => [...arr]);
          const cell = next[selectedIndex];
          const num = v as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
          if (cell.includes(num)) {
            next[selectedIndex] = cell.filter((x) => x !== num);
          } else {
            next[selectedIndex] = [...cell, num].sort((a, b) => a - b) as (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9)[];
          }
          return next;
        });
      } else {
        setBoard((prev) => {
          const next = [...prev];
          next[selectedIndex] = v;
          return next;
        });
        setMemoBoard((prev) => {
          const next = prev.map((arr) => [...arr]);
          next[selectedIndex] = [];
          return next;
        });
      }
    },
    [selectedIndex, memoMode, setBoard]
  );

  const handleDelete = useCallback(() => {
    if (selectedIndex === null) return;
    if (given[selectedIndex]) return;
    setBoard((prev) => {
      const next = [...prev];
      next[selectedIndex] = 0;
      return next;
    });
    setMemoBoard((prev) => {
      const next = prev.map((arr) => [...arr]);
      next[selectedIndex] = [];
      return next;
    });
  }, [selectedIndex, given, setBoard]);

  return (
    <main className="min-h-screen flex flex-col py-6 px-4 pb-24">
      <header className="text-center mb-2">
        <h1 className="text-2xl font-semibold text-ink tracking-tight">nook Sudoku</h1>
      </header>

      <DifficultySelect
        value={difficulty}
        onChange={setDifficulty}
        onNewPuzzle={startNewPuzzle}
      />

      <div className="flex-1 flex flex-col items-center mt-6">
        <SudokuGrid
          board={board}
          given={given}
          selectedIndex={selectedIndex}
          memoBoard={memoBoard}
          memoMode={memoMode}
          onSelectCell={handleSelectCell}
        />

        <button
          type="button"
          onClick={() => setMemoMode((m) => !m)}
          className={`mt-4 flex items-center gap-2 px-4 py-2 rounded border text-sm transition-colors ${
            memoMode ? "border-ink bg-ink text-paper" : "border-grid bg-cell text-ink hover:bg-highlight"
          }`}
        >
          <Pencil size={18} />
          {memoMode ? "メモモード ON" : "メモモード OFF"}
        </button>

        <NumberPad onNumber={handleNumber} onDelete={handleDelete} memoMode={memoMode} />
      </div>
    </main>
  );
}
