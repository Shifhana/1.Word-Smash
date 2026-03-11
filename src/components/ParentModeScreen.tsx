"use client";

import { ParentWordForm } from "./ParentWordForm";
import { WordList } from "./WordList";
import type { Word } from "@types/word";

type ParentModeScreenProps = {
  // All saved words to manage.
  words: Word[];
  // Handlers for word operations (connected to useWordStorage in the page).
  onAddWord: (word: string, clue: string) => void;
  onUpdateWord: (id: string, word: string, clue: string) => void;
  onDeleteWord: (id: string) => void;
  onLoadSampleWords: () => void;

  // Game settings
  shuffleMode: boolean;
  onToggleShuffleMode: () => void;

  // Navigation
  onBackHome: () => void;
  onStartPlaying: () => void;
};

// Parent Mode groups all configuration for the game:
// - Adding words
// - Editing / deleting words
// - Loading sample words
// - Toggling shuffle mode
// - Moving into the Play Flow
export function ParentModeScreen({
  words,
  onAddWord,
  onUpdateWord,
  onDeleteWord,
  onLoadSampleWords,
  shuffleMode,
  onToggleShuffleMode,
  onBackHome,
  onStartPlaying
}: ParentModeScreenProps) {
  return (
    <section className="space-y-4 rounded-2xl bg-white p-6 shadow">
      {/* Simple header with a way back to the home screen */}
      <header className="mb-2 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Parent Mode</h2>
          <p className="text-xs text-slate-600">
            Add and manage words before your child plays.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
        >
          Back Home
        </button>
      </header>

      {/* Add a Word section */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">Add a Word</h3>
        <ParentWordForm onAddWord={onAddWord} />
      </section>

      {/* Game Settings section */}
      <section className="space-y-2 rounded-xl bg-slate-50 p-4">
        <h3 className="text-sm font-semibold text-slate-900">Game Settings</h3>
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-slate-700">
            <p className="font-medium">Shuffle letters</p>
            <p className="text-xs text-slate-500">
              When on, letters are shown in a random order. Turn off for an
              easier mode.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleShuffleMode}
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
              shuffleMode
                ? "bg-green-600 text-white"
                : "bg-slate-200 text-slate-800"
            }`}
          >
            <span
              className={`inline-block h-3 w-3 rounded-full ${
                shuffleMode ? "bg-white" : "bg-slate-500"
              }`}
            />
            {shuffleMode ? "On" : "Off"}
          </button>
        </div>
      </section>

      {/* Saved Words section */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">Saved Words</h3>
        <WordList
          words={words}
          onUpdateWord={onUpdateWord}
          onDeleteWord={onDeleteWord}
          onLoadSampleWords={onLoadSampleWords}
        />
      </section>

      {/* Start playing CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onStartPlaying}
          className="rounded-xl bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
        >
          Start Playing
        </button>
      </div>
    </section>
  );
}

