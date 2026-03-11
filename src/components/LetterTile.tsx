"use client";

type LetterTileProps = {
  // The letter shown on this tile
  letter: string;
  // Whether this tile is currently disabled (already used)
  disabled: boolean;
  // Called when the tile is clicked
  onClick: () => void;
};

// A single clickable letter tile at the bottom of the game view.
// It is a simple button with big text so it is easy for children to tap.
export function LetterTile({ letter, disabled, onClick }: LetterTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-12 w-12 items-center justify-center rounded-xl border text-xl font-bold shadow-sm transition ${
        disabled
          ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
          : "cursor-pointer border-blue-300 bg-white text-slate-900 hover:bg-blue-50"
      }`}
    >
      {letter}
    </button>
  );
}

