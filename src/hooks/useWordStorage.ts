import { useEffect, useState } from "react";
import type { Word } from "@types/word";

// Key used to store words in localStorage
const STORAGE_KEY = "word-smash-words";

// Initial sample words for the "Load Sample Words" button
const SAMPLE_WORDS: Word[] = [
  { id: "CAT", word: "CAT", clue: "🐱" },
  { id: "DOG", word: "DOG", clue: "🐶" },
  { id: "SUN", word: "SUN", clue: "☀️" },
  { id: "HAT", word: "HAT", clue: "🎩" },
  { id: "MAP", word: "MAP", clue: "🗺️" },
  { id: "BAT", word: "BAT", clue: "🦇" }
];

// This custom hook is responsible for:
// - Reading the saved words from localStorage on the client
// - Providing helper functions to add, update, delete, and load sample words
export function useWordStorage() {
  // `words` holds all current words.
  // It starts as an empty array until we can safely read from localStorage in the browser.
  const [words, setWords] = useState<Word[]>([]);

  // `hasLoaded` helps us know when we've finished reading from localStorage.
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load words from localStorage once when the component using this hook mounts.
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: Word[] = JSON.parse(stored);
        setWords(parsed);
      } catch {
        // If something goes wrong while parsing, just start fresh.
        setWords([]);
      }
    }

    setHasLoaded(true);
  }, []);

  // Helper to write the latest words to localStorage
  const persist = (nextWords: Word[]) => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextWords));
  };

  // Add a new word to the list
  const addWord = (word: Omit<Word, "id">) => {
    const id = `${word.word}-${Date.now()}`;
    const nextWords: Word[] = [...words, { ...word, id }];
    setWords(nextWords);
    persist(nextWords);
  };

  // Update an existing word by id
  const updateWord = (id: string, updated: Omit<Word, "id">) => {
    const nextWords = words.map((w) =>
      w.id === id ? { ...w, word: updated.word, clue: updated.clue } : w
    );
    setWords(nextWords);
    persist(nextWords);
  };

  // Delete a word by id
  const deleteWord = (id: string) => {
    const nextWords = words.filter((w) => w.id !== id);
    setWords(nextWords);
    persist(nextWords);
  };

  // Replace current words with the sample list
  const loadSampleWords = () => {
    const withFreshIds = SAMPLE_WORDS.map((word) => ({
      ...word,
      id: `${word.word}-${Date.now()}-${Math.random()}`
    }));
    setWords(withFreshIds);
    persist(withFreshIds);
  };

  // Optional helper to clear all words, used by "Play Again" if desired
  const resetWords = () => {
    setWords([]);
    persist([]);
  };

  return {
    words,
    hasLoaded,
    addWord,
    updateWord,
    deleteWord,
    loadSampleWords,
    resetWords
  };
}

