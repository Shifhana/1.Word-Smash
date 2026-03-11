"use client";

import { FormEvent, useState } from "react";

type ParentWordFormProps = {
  // Called when the parent wants to add a new word.
  // The page component will handle actually saving the word.
  onAddWord: (word: string, clue: string) => void;
};

// This form lets a parent add a new word and optional clue.
// It does simple validation and then calls `onAddWord` when the word is valid.
export function ParentWordForm({ onAddWord }: ParentWordFormProps) {
  // Local state for the word text field
  const [wordInput, setWordInput] = useState("");

  // Local state for the optional clue field
  const [clueInput, setClueInput] = useState("");

  // Local state for a simple validation message, shown under the form
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    // Trim spaces and convert to uppercase as required
    const rawWord = wordInput.trim().toUpperCase();

    // Basic validation: only A–Z letters and length 3–5
    const lettersOnly = /^[A-Z]+$/;

    if (!rawWord) {
      setErrorMessage("Please enter a word.");
      return;
    }

    if (!lettersOnly.test(rawWord)) {
      setErrorMessage("Word must use only A–Z letters.");
      return;
    }

    if (rawWord.length < 3 || rawWord.length > 5) {
      setErrorMessage("Word must be 3–5 letters long.");
      return;
    }

    // If we reach here, the word is valid.
    // Call the parent handler to actually store the word.
    onAddWord(rawWord, clueInput.trim());

    // Clear the form and message to get ready for the next word
    setWordInput("");
    setClueInput("");
    setErrorMessage(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl bg-white p-4 shadow"
    >
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-800">
          Word (3–5 letters)
        </label>
        <input
          type="text"
          value={wordInput}
          onChange={(event) => setWordInput(event.target.value)}
          placeholder="CAT"
          className="rounded-lg border border-slate-300 px-3 py-2 text-lg tracking-[0.35em] uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-slate-800">
          Clue (emoji or short text)
        </label>
        <input
          type="text"
          value={clueInput}
          onChange={(event) => setClueInput(event.target.value)}
          placeholder="🐱 or small cat"
          className="rounded-lg border border-slate-300 px-3 py-2 text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <button
        type="submit"
        className="mt-1 w-full rounded-lg bg-blue-600 px-4 py-2 text-lg font-semibold text-white shadow hover:bg-blue-700"
      >
        Add Word
      </button>

      {errorMessage && (
        <p className="text-sm font-medium text-red-600">{errorMessage}</p>
      )}
    </form>
  );
}

