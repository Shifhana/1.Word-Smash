"use client";

import { useState } from "react";

type LetterTileProps = {
  letter: string;
  disabled: boolean;
  onClick: () => void;
};

// A single clickable letter tile — 46 × 46 px per Figma spec.
// Plays a quick "pop" scale animation when tapped.
export function LetterTile({ letter, disabled, onClick }: LetterTileProps) {
  const [popping, setPopping] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    setPopping(true);
    onClick();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onAnimationEnd={() => setPopping(false)}
      disabled={disabled}
      className={`flex size-[46px] items-center justify-center rounded-lg border-2 text-[20px] font-extrabold shadow-[0px_4px_6px_0px_rgba(0,0,0,0.05)] transition ${
        popping ? "animate-tile-pop" : ""
      } ${
        disabled
          ? "cursor-not-allowed border-[#ebebeb] bg-white text-[#c8c8c8]"
          : "cursor-pointer border-[#ebebeb] bg-white text-[#3c3c3c] hover:border-[#ff648b] hover:bg-pink-50"
      }`}
    >
      {letter}
    </button>
  );
}
