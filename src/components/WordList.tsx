"use client";

import { useState } from "react";
import type { Word } from "@types/word";

type WordListProps = {
  // All saved words to show.
  words: Word[];
  // Called when the parent wants to update a word.
  onUpdateWord: (id: string, word: string, clue: string) => void;
  // Called when the parent wants to delete a word.
  onDeleteWord: (id: string) => void;
  // Called when the "Load Sample Words" button is pressed.
  onLoadSampleWords: () => void;
};

type EditableRowProps = {
  word: Word;
  onUpdate: (id: string, word: string, clue: string) => void;
  onDelete: (id: string) => void;
};

// Small helper component to keep each row's editing logic simple.
function EditableRow({ word, onUpdate, onDelete }: EditableRowProps) {
  // Local state to track whether this row is currently being edited.
  const [isEditing, setIsEditing] = useState(false);

  // Local state for the editable values.
  const [editWord, setEditWord] = useState(word.word);
  const [editClue, setEditClue] = useState(word.clue ?? "");

  // Optional small validation message for this row only.
  const [rowError, setRowError] = useState<string | null>(null);

  const handleSave = () => {
    const rawWord = editWord.trim().toUpperCase();
    const lettersOnly = /^[A-Z]+$/;

    if (!rawWord) {
      setRowError("Word cannot be empty.");
      return;
    }

    if (!lettersOnly.test(rawWord)) {
      setRowError("Use only A–Z letters.");
      return;
    }

    if (rawWord.length < 3 || rawWord.length > 5) {
      setRowError("Word must be 3–5 letters.");
      return;
    }

    // If everything is valid, call the parent update handler.
    onUpdate(word.id, rawWord, editClue.trim());
    setRowError(null);
    setIsEditing(false);
  };

  return (
    <li className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          {isEditing ? (
            <>
              <input
                type="text"
                value={editWord}
                onChange={(event) => setEditWord(event.target.value)}
                className="w-28 rounded-md border border-slate-300 px-2 py-1 text-lg tracking-[0.35em] uppercase outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
              />
              <input
                type="text"
                value={editClue}
                onChange={(event) => setEditClue(event.target.value)}
                className="w-32 rounded-md border border-slate-300 px-2 py-1 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
              />
            </>
          ) : (
            <>
              <span className="text-xl font-semibold tracking-[0.35em]">
                {word.word}
              </span>
              {word.clue && (
                <span className="text-base text-slate-700">{word.clue}</span>
              )}
            </>
          )}
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-md bg-green-600 px-3 py-1 text-sm font-semibold text-white hover:bg-green-700"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  // Reset local state to original values if user cancels.
                  setEditWord(word.word);
                  setEditClue(word.clue ?? "");
                  setRowError(null);
                  setIsEditing(false);
                }}
                className="rounded-md bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-800 hover:bg-slate-300"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="rounded-md bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-800 hover:bg-slate-300"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(word.id)}
                className="rounded-md bg-red-600 px-3 py-1 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {rowError && (
        <p className="text-xs font-medium text-red-600">{rowError}</p>
      )}
    </li>
  );
}

// Main list component that renders all saved words and a "Load Sample Words" button.
export function WordList({
  words,
  onUpdateWord,
  onDeleteWord,
  onLoadSampleWords
}: WordListProps) {
  return (
    <section className="space-y-3 rounded-xl bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Saved Words</h2>
        <button
          type="button"
          onClick={onLoadSampleWords}
          className="rounded-lg bg-purple-600 px-3 py-1.5 text-sm font-semibold text-white shadow hover:bg-purple-700"
        >
          Load Sample Words
        </button>
      </div>

      {words.length === 0 ? (
        <p className="text-sm text-slate-600">
          No words yet. Add a word above or load sample words.
        </p>
      ) : (
        <ul className="space-y-2">
          {words.map((word) => (
            <EditableRow
              key={word.id}
              word={word}
              onUpdate={onUpdateWord}
              onDelete={onDeleteWord}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

