/** セル1マス: 0=空き, 1-9=数字 */
export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/** 9x9 = 81要素の盤面（行優先） */
export type Board = CellValue[];

/** メモ（候補数字）: 各セルは 1-9 の配列 */
export type MemoBoard = (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9)[][];

export type Difficulty = "easy" | "medium" | "hard" | "expert";

export interface SudokuPuzzle {
  puzzle: string; // 81文字、'-' が空き
  solution: string;
  difficulty: Difficulty;
}
