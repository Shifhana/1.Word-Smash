"use client";

import { useEffect, useMemo, useState } from "react";
import type { Word } from "@types/word";
import { shuffleArray } from "@utils/shuffle";
import { AnswerSlots } from "./AnswerSlots";
import { LetterTile } from "./LetterTile";
import { CompletionCard } from "./CompletionCard";

type GameScreenProps = {
  // All available words to play with.
  words: Word[];
  // Whether letters should be shuffled or shown in order.
  shuffleMode: boolean;
  // Called when the child finishes all words and clicks "Play Again".
  onPlayAgain: () => void;
  // Called when the child wants to go back home (from the header or completion).
  onBackHome: () => void;
  // Called when there are no words and we want to jump to Parent Mode.
  onGoToParentMode: () => void;
};

// This component now acts as the main Game Screen.
// It contains:
// - a small top utility area (Back Home + basic context)
// - the word play experience (clue, answer slots, tiles, actions)
// - a completion card at the end
export function GameScreen({
  words,
  shuffleMode,
  onPlayAgain,
  onBackHome,
  onGoToParentMode
}: GameScreenProps) {
  // Index of the current word in the `words` array (0-based).
  const [currentIndex, setCurrentIndex] = useState(0);

  // Letters the child has currently selected for this word, in order.
  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);

  // Track which tiles are disabled (already used).
  // We store a boolean for each letter index in the shuffled letters array.
  const [disabledTiles, setDisabledTiles] = useState<boolean[]>([]);

  // Number of words the child has answered correctly so far.
  const [correctCount, setCorrectCount] = useState(0);

  // Message to show under the buttons ("Correct! 🎉" or error/try again).
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Whether the current word has been answered correctly.
  // Controls enabling of the "Next Word" button.
  const [isCurrentWordCorrect, setIsCurrentWordCorrect] = useState(false);

  // Convenience: the current word object, or undefined if no words.
  const currentWord: Word | undefined = words[currentIndex];

  // Letters for the current word.
  // If shuffleMode is on, we shuffle them. Otherwise we keep the original order.
  const shuffledLetters: string[] = useMemo(() => {
    if (!currentWord) {
      return [];
    }

    // For each new word we create a fresh list of its letters.
    const letters = currentWord.word.split("");
    return shuffleMode ? shuffleArray(letters) : letters;
  }, [currentWord, shuffleMode]);

  // Whenever we move to a new word, reset selection and tile state.
  useEffect(() => {
    setSelectedLetters([]);
    setDisabledTiles(Array(shuffledLetters.length).fill(false));
    setFeedbackMessage(null);
    setIsCurrentWordCorrect(false);
  }, [shuffledLetters]);

  // Handle clicking a letter tile at index `tileIndex` in the shuffledLetters array.
  const handleTileClick = (tileIndex: number) => {
    if (!currentWord) return;

    // Do not allow more letters than the word length.
    if (selectedLetters.length >= currentWord.word.length) {
      return;
    }

    const letter = shuffledLetters[tileIndex];

    // Add the letter to the selected letters.
    setSelectedLetters((prev) => [...prev, letter]);

    // Disable this tile so it cannot be used again.
    setDisabledTiles((prev) =>
      prev.map((isDisabled, index) =>
        index === tileIndex ? true : isDisabled
      )
    );

    // Clear previous feedback when they start selecting again.
    setFeedbackMessage(null);
  };

  // Remove the last selected letter and re-enable its tile.
  const handleRemoveLast = () => {
    if (selectedLetters.length === 0) return;

    const lastLetter = selectedLetters[selectedLetters.length - 1];

    setSelectedLetters((prev) => prev.slice(0, prev.length - 1));

    // Re-enable the first matching disabled tile for that letter.
    setDisabledTiles((prev) => {
      const next = [...prev];

      for (let i = 0; i < shuffledLetters.length; i += 1) {
        if (shuffledLetters[i] === lastLetter && next[i]) {
          next[i] = false;
          break;
        }
      }

      return next;
    });

    setFeedbackMessage(null);
    setIsCurrentWordCorrect(false);
  };

  // Clear all selected letters and enable all tiles.
  const handleClear = () => {
    setSelectedLetters([]);
    setDisabledTiles(Array(shuffledLetters.length).fill(false));
    setFeedbackMessage(null);
    setIsCurrentWordCorrect(false);
  };

  // Check the current answer when the child presses the "Check" button.
  const handleCheck = () => {
    if (!currentWord) return;

    // Must use all letters before checking.
    if (selectedLetters.length !== currentWord.word.length) {
      setFeedbackMessage("Use all the letters");
      setIsCurrentWordCorrect(false);
      return;
    }

    const answer = selectedLetters.join("");

    if (answer === currentWord.word) {
      setFeedbackMessage("Correct! 🎉");

      // If this is the first time they got this word correct, increment count.
      if (!isCurrentWordCorrect) {
        setCorrectCount((prev) => prev + 1);
      }
      setIsCurrentWordCorrect(true);
    } else {
      setFeedbackMessage("Nice try! Try again.");
      setIsCurrentWordCorrect(false);
    }
  };

  // Move to the next word after a correct answer.
  const handleNextWord = () => {
    if (!isCurrentWordCorrect) {
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  // Whether we have finished all words.
  const isComplete = currentIndex >= words.length;

  // If there are no words at all, show a friendly empty state with a CTA to Parent Mode.
  if (words.length === 0) {
    return (
      <section className="rounded-2xl bg-white p-6 text-center shadow">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Play</h2>
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            Back Home
          </button>
        </div>
        <p className="mb-3 text-sm text-slate-700">
          Add a few words in Parent Mode before starting the game.
        </p>
        <button
          type="button"
          onClick={onGoToParentMode}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
        >
          Go to Parent Mode
        </button>
      </section>
    );
  }

  // If all words have been completed, show the completion card.
  if (isComplete) {
    return (
      <CompletionCard
        totalWords={words.length}
        correctCount={correctCount}
        onPlayAgain={() => {
          // Let the parent reset any outer state if needed.
          onPlayAgain();
          // Reset inner game state to start from the beginning.
          setCurrentIndex(0);
          setCorrectCount(0);
          setSelectedLetters([]);
          setDisabledTiles([]);
          setFeedbackMessage(null);
          setIsCurrentWordCorrect(false);
        }}
        onBackHome={onBackHome}
      />
    );
  }

  // Safety guard: if we somehow do not have a current word, show nothing.
  if (!currentWord) {
    return null;
  }

  const progressText = `Word ${currentIndex + 1} / ${words.length} · Correct: ${correctCount}`;

  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow">
      {/* Top utility area: back home and progress */}
      <div className="mb-1 flex items-center justify-between text-xs text-slate-700">
        <button
          type="button"
          onClick={onBackHome}
          className="rounded-lg border border-slate-300 px-3 py-1 font-semibold text-slate-800 hover:bg-slate-100"
        >
          Back Home
        </button>
        <span>{progressText}</span>
      </div>

      {/* Clue area */}
      <div className="flex flex-col items-center gap-1 text-center">
        <div className="min-h-[2rem] text-3xl">
          {currentWord.clue ?? "?"}
        </div>
        <p className="text-xs font-medium text-slate-600">
          Tap the letters to spell the word.
        </p>
      </div>

      {/* Middle section: answer slots */}
      <AnswerSlots
        length={currentWord.word.length}
        selectedLetters={selectedLetters}
      />

      {/* Bottom section: letter tiles */}
      <div className="flex flex-wrap justify-center gap-3">
        {shuffledLetters.map((letter, index) => (
          <LetterTile
            key={`${letter}-${index}`}
            letter={letter}
            disabled={disabledTiles[index]}
            onClick={() => handleTileClick(index)}
          />
        ))}
      </div>

      {/* Buttons and feedback message */}
      <div className="mt-4 flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={handleRemoveLast}
            className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-300"
          >
            Remove Last
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-300"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            Check
          </button>
          <button
            type="button"
            onClick={handleNextWord}
            disabled={!isCurrentWordCorrect}
            className={`rounded-lg px-4 py-2 text-sm font-semibold shadow ${
              isCurrentWordCorrect
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "cursor-not-allowed bg-slate-200 text-slate-500"
            }`}
          >
            Next Word
          </button>
        </div>

        {feedbackMessage && (
          <p className="text-base font-medium text-slate-800">
            {feedbackMessage}
          </p>
        )}
      </div>
    </section>
  );
}

