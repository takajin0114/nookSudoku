"use client";

import type { Difficulty } from "@/types/sudoku";

const LABELS: Record<Difficulty, string> = {
  easy: "かんたん",
  medium: "ふつう",
  hard: "むずかしい",
  expert: "エキスパート",
};

interface DifficultySelectProps {
  value: Difficulty;
  onChange: (d: Difficulty) => void;
  onNewPuzzle: () => void;
}

export function DifficultySelect({ value, onChange, onNewPuzzle }: DifficultySelectProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
      <span className="text-sm text-memo">難易度:</span>
      {(Object.keys(LABELS) as Difficulty[]).map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => onChange(d)}
          className={`px-3 py-1.5 rounded text-sm border transition-colors ${
            value === d
              ? "border-ink bg-ink text-paper"
              : "border-grid bg-cell text-ink hover:bg-highlight"
          }`}
        >
          {LABELS[d]}
        </button>
      ))}
      <button
        type="button"
        onClick={onNewPuzzle}
        className="px-4 py-1.5 rounded text-sm border border-grid bg-cell text-ink hover:bg-highlight font-medium"
      >
        新しいパズル
      </button>
    </div>
  );
}
