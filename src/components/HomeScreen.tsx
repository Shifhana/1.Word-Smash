"use client";

type HomeScreenProps = {
  // Called when the user wants to start the play flow.
  onStartPlaying: () => void;
  // Called when the user wants to go to Parent Mode.
  onParentMode: () => void;
};

// Simple home screen that acts as the main entry point
// for both children (Start Playing) and parents (Parent Mode).
export function HomeScreen({
  onStartPlaying,
  onParentMode
}: HomeScreenProps) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Word Smash
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          A tiny word-learning game for young children and parents.
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <button
          type="button"
          onClick={onStartPlaying}
          className="rounded-xl bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow hover:bg-blue-700"
        >
          Start Playing
        </button>
        <button
          type="button"
          onClick={onParentMode}
          className="rounded-xl border border-slate-300 px-8 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          Parent Mode
        </button>
      </div>
    </section>
  );
}

