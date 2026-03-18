import type { WordItem } from "@types/word";

/**
 * Hardcoded word list. Clue area uses image; fallbackClue shown if image fails to load.
 */
export const WORDS: WordItem[] = [
  { word: "CAT", image: "/images/cat.png", fallbackClue: "🐱" },
  { word: "DOG", image: "/images/dog.png", fallbackClue: "🐶" },
  { word: "SUN", image: "/images/sun.png", fallbackClue: "☀️" },
  { word: "HAT", image: "/images/hat.png", fallbackClue: "🎩" },
  { word: "BUS", image: "/images/bus.png", fallbackClue: "🚌" },
  { word: "CAR", image: "/images/car.png", fallbackClue: "🚗" }
];
