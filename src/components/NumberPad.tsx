"use client";

import { Delete } from "lucide-react";

interface NumberPadProps {
  onNumber: (n: number) => void;
  onDelete: () => void;
  memoMode: boolean;
}

export function NumberPad({ onNumber, onDelete, memoMode }: NumberPadProps) {
  return (
    <div className="flex flex-col gap-2 max-w-[min(90vmin,28rem)] mx-auto mt-4">
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onNumber(n)}
            className="aspect-square rounded border border-grid bg-cell text-ink text-xl font-medium hover:bg-highlight active:bg-selected transition-colors"
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={onDelete}
          className="col-span-2 aspect-square rounded border border-grid bg-cell text-ink flex items-center justify-center hover:bg-highlight active:bg-selected transition-colors"
          aria-label="削除"
        >
          <Delete size={24} strokeWidth={2} />
        </button>
      </div>
      {memoMode && (
        <p className="text-center text-sm text-memo">メモモード：候補数字を入力します</p>
      )}
    </div>
  );
}
