"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

type CompletionCardProps = {
  totalWords: number;
  correctCount: number;
  onPlayAgain: () => void;
  onBackHome: () => void;
};

function triggerCompletionConfetti() {
  const defaults = { origin: { y: 0.55 }, zIndex: 9999 };

  confetti({ ...defaults, particleCount: 80, spread: 70, angle: 60, startVelocity: 40 });
  confetti({ ...defaults, particleCount: 80, spread: 70, angle: 120, startVelocity: 40 });

  setTimeout(() => {
    confetti({ ...defaults, particleCount: 60, spread: 120, angle: 90, startVelocity: 30 });
  }, 250);
}

export function CompletionCard({
  totalWords,
  correctCount,
  onPlayAgain,
  onBackHome
}: CompletionCardProps) {
  const hasFired = useRef(false);

  useEffect(() => {
    if (hasFired.current) return;
    hasFired.current = true;
    triggerCompletionConfetti();
  }, []);

  return (
    <section className="animate-completion-enter mx-auto flex w-full max-w-[622px] flex-col items-center gap-6 rounded-2xl bg-[#fdfdfd] p-8 text-center shadow-[0px_6px_13px_0px_rgba(0,0,0,0.1)]">

      {/* Trophy */}
      <div className="animate-heading-bounce text-5xl" aria-hidden>
        🏆
      </div>

      {/* Personalized celebration */}
      <p className="animate-heading-bounce text-[16px] font-semibold text-[#9b8e9b]" style={{ animationDelay: "100ms" }}>
        Amazing, Amreen! 🌟
      </p>

      <h2 className="animate-heading-bounce text-[24px] font-extrabold text-[#3c3c3c]">
        Great job! 🎉
      </h2>

      {/* Result summary */}
      <p className="text-[15px] font-bold text-[#7a7a7a]">
        {correctCount}/{totalWords} words correct!
      </p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onPlayAgain}
          className="flex h-[46px] items-center justify-center rounded-xl border border-[#ff7dd2] bg-[#ff7dd2] px-8 text-[16px] font-extrabold text-white shadow-[0px_4px_0px_0px_#ff648b] transition-all hover:bg-[#ff648b] active:translate-y-[2px] active:shadow-[0px_2px_0px_0px_#ff648b]"
        >
          Play Again
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="flex h-[46px] items-center justify-center rounded-xl border-2 border-[#e9e7e8] bg-[#fffdfe] px-8 text-[16px] font-extrabold text-[#ff648b] shadow-[0px_2px_0px_0px_#e7e4e7] transition-all hover:bg-pink-50 active:translate-y-[1px] active:shadow-none"
        >
          Home
        </button>
      </div>
    </section>
  );
}
