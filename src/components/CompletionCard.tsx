"use client";

type CompletionCardProps = {
  totalWords: number;
  correctCount: number;
  onPlayAgain: () => void;
  onBackHome: () => void;
};

// Small card to celebrate the end of the game and offer next steps.
export function CompletionCard({
  totalWords,
  correctCount,
  onPlayAgain,
  onBackHome
}: CompletionCardProps) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-xl bg-white p-6 text-center shadow">
      <h2 className="text-2xl font-bold text-slate-900">Great job!</h2>
      <p className="text-lg text-slate-700">
        Correct answers:{" "}
        <span className="font-semibold">
          {correctCount} / {totalWords}
        </span>
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onPlayAgain}
          className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
        >
          Play Again
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="rounded-lg border border-slate-300 px-6 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          Back Home
        </button>
      </div>
    </section>
  );
}

