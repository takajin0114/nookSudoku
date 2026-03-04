import { getSudoku } from "sudoku-gen";
import type { Board, CellValue, Difficulty, SudokuPuzzle } from "@/types/sudoku";

/** sudoku-gen の難易度名 */
const DIFFICULTY_MAP: Difficulty[] = ["easy", "medium", "hard", "expert"];

export function generatePuzzle(difficulty: Difficulty): {
  board: Board;
  solution: Board;
  given: boolean[];
} {
  const result = getSudoku(difficulty) as SudokuPuzzle;
  const board = puzzleStringToBoard(result.puzzle);
  const solution = puzzleStringToBoard(result.solution);
  const given = result.puzzle.split("").map((c) => c !== "-");
  return { board, solution, given };
}

function puzzleStringToBoard(s: string): Board {
  return s.split("").map((c) => (c === "-" ? 0 : (Number(c) as CellValue))) as Board;
}

export function getRandomDifficulty(): Difficulty {
  return DIFFICULTY_MAP[Math.floor(Math.random() * DIFFICULTY_MAP.length)];
}
