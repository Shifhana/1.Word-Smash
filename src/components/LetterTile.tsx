"use client";

import { useState } from "react";

type LetterTileProps = {
  letter: string;
  disabled: boolean;
  onClick: () => void;
};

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
      className={`flex size-[46px] items-center justify-center rounded-lg border-2 text-[20px] font-extrabold shadow-[0px_4px_6px_0px_rgba(0,0,0,0.05)] transition-all duration-100 ${
        popping ? "animate-tile-pop" : ""
      } ${
        disabled
          ? "cursor-not-allowed border-[#ebebeb] bg-white text-[#c8c8c8]"
          : "cursor-pointer border-[#d8d5d6] bg-white text-[#3c3c3c] hover:border-[#ff648b] hover:bg-pink-50 hover:shadow-[0px_4px_8px_0px_rgba(255,100,139,0.12)] active:translate-y-[1px] active:shadow-[0px_2px_3px_0px_rgba(0,0,0,0.04)]"
      }`}
    >
      {letter}
    </button>
  );
}
