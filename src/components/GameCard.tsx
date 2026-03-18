"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import type { WordItem } from "@types/word";
import { shuffleArray } from "@utils/shuffle";
import { AnswerSlots } from "./AnswerSlots";
import { LetterTile } from "./LetterTile";
import { CompletionCard } from "./CompletionCard";

function triggerConfetti(targetElement?: HTMLElement | null) {
  const rect = targetElement?.getBoundingClientRect();
  const origin = rect
    ? {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight
      }
    : { x: 0.5, y: 0.48 };

  const defaults = { origin, zIndex: 9999 };

  confetti({
    ...defaults,
    particleCount: 40,
    spread: 48,
    startVelocity: 24,
    scalar: 0.8,
    ticks: 120
  });
  confetti({
    ...defaults,
    particleCount: 22,
    spread: 30,
    angle: 70,
    startVelocity: 22,
    scalar: 0.72,
    ticks: 100
  });
  confetti({
    ...defaults,
    particleCount: 22,
    spread: 30,
    angle: 110,
    startVelocity: 22,
    scalar: 0.72,
    ticks: 100
  });
}

type GameScreenProps = {
  words: WordItem[];
  onPlayAgain: () => void;
  onBackHome: () => void;
};

export function GameScreen({
  words,
  onPlayAgain,
  onBackHome
}: GameScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
  const [disabledTiles, setDisabledTiles] = useState<boolean[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isCurrentWordCorrect, setIsCurrentWordCorrect] = useState(false);
  const [clueImageFailed, setClueImageFailed] = useState(false);
  const [lastFilledIndex, setLastFilledIndex] = useState(-1);
  const [wrongShake, setWrongShake] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const [correctCelebrate, setCorrectCelebrate] = useState(false);
  const [showNextPulse, setShowNextPulse] = useState(false);
  const [starBounce, setStarBounce] = useState(false);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answerAreaRef = useRef<HTMLDivElement | null>(null);
  const prevCorrectRef = useRef(0);

  const currentWord: WordItem | undefined = words[currentIndex];

  useEffect(() => {
    setClueImageFailed(false);
  }, [currentWord]);

  const shuffledLetters: string[] = useMemo(() => {
    if (!currentWord) return [];
    return shuffleArray(currentWord.word.split(""));
  }, [currentWord]);

  useEffect(() => {
    setSelectedLetters([]);
    setDisabledTiles(Array(shuffledLetters.length).fill(false));
    setFeedbackMessage(null);
    setIsCurrentWordCorrect(false);
  }, [shuffledLetters]);

  useEffect(() => {
    if (correctCount > prevCorrectRef.current) {
      setStarBounce(true);
    }
    prevCorrectRef.current = correctCount;
  }, [correctCount]);

  const handleTileClick = (tileIndex: number) => {
    if (!currentWord) return;
    if (selectedLetters.length >= currentWord.word.length) return;

    const letter = shuffledLetters[tileIndex];
    setLastFilledIndex(selectedLetters.length);
    setSelectedLetters((prev) => [...prev, letter]);
    setDisabledTiles((prev) =>
      prev.map((d, i) => (i === tileIndex ? true : d))
    );
    setFeedbackMessage(null);
  };

  const handleClear = () => {
    setSelectedLetters([]);
    setDisabledTiles(Array(shuffledLetters.length).fill(false));
    setFeedbackMessage(null);
    setIsCurrentWordCorrect(false);
    setLastFilledIndex(-1);
  };

  const handleCheck = () => {
    if (!currentWord) return;

    if (selectedLetters.length !== currentWord.word.length) {
      setFeedbackMessage("Pick all the letters");
      setIsCurrentWordCorrect(false);
      return;
    }

    const answer = selectedLetters.join("");

    if (answer === currentWord.word) {
      triggerConfetti(answerAreaRef.current);
      setCorrectCelebrate(true);
      setFeedbackMessage("Correct! 🎉");
      setShowNextPulse(true);
      if (!isCurrentWordCorrect) {
        setCorrectCount((prev) => prev + 1);
      }
      setIsCurrentWordCorrect(true);
    } else {
      setFeedbackMessage("Oops, try again!");
      setIsCurrentWordCorrect(false);
      setWrongShake(true);
    }
  };

  const handleNextWord = useCallback(() => {
    if (!isCurrentWordCorrect) return;
    if (transitionTimer.current) return;

    setShowNextPulse(false);
    setContentVisible(false);
    transitionTimer.current = setTimeout(() => {
      setCorrectCelebrate(false);
      setCurrentIndex((prev) => prev + 1);
      setContentVisible(true);
      transitionTimer.current = null;
    }, 160);
  }, [isCurrentWordCorrect]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, []);

  const isComplete = currentIndex >= words.length;
  const progressPercent = (correctCount / words.length) * 100;

  if (isComplete) {
    return (
      <CompletionCard
        totalWords={words.length}
        correctCount={correctCount}
        onPlayAgain={() => {
          onPlayAgain();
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

  if (!currentWord) return null;

  return (
    <section
      className={`relative mx-auto flex w-full max-w-[622px] flex-col items-center gap-14 rounded-2xl bg-[#fdfdfd] p-6 shadow-[0px_6px_13px_0px_rgba(0,0,0,0.1)] ${correctCelebrate ? "animate-card-celebrate" : ""}`}
      onAnimationEnd={(e) => {
        if (e.animationName === "card-celebrate") setCorrectCelebrate(false);
      }}
    >

      {/* Home button — absolute top-right, icon only, very subtle */}
      <button
        type="button"
        onClick={onBackHome}
        className="absolute right-4 top-4 rounded p-1 text-[#4b4b4b]/40 transition hover:text-[#4b4b4b]/80"
        aria-label="Return to Home"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z" />
          <polyline points="9 21 9 12 15 12 15 21" />
        </svg>
      </button>

      {/* ── Section 1: Progress bar — 302 px wide, centered ── */}
      <div className="flex w-[302px] flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[16px] font-bold leading-[15px] text-[#4b4b4b]">
            word {currentIndex + 1}/{words.length}
          </span>
          <span className="text-[16px] font-bold leading-[15px] text-[#4b4b4b]">
            correct: {correctCount}
          </span>
        </div>
        <div className="relative">
          {/* Segmented pill bar */}
          <div className="flex h-4 w-full gap-[0.4px]">
            {words.map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 transition-colors ${
                  i < correctCount ? "bg-[#ff648b]" : "bg-[#efefef]"
                } ${i === 0 ? "rounded-l-full" : ""} ${
                  i === words.length - 1 ? "rounded-r-full" : ""
                }`}
              />
            ))}
          </div>

          {/* Star — embedded at the filled edge, vertically centered */}
          <div
            className="pointer-events-none absolute top-1/2 z-[1] transition-[left] duration-[400ms] ease-out"
            style={{ left: `${progressPercent}%` }}
            aria-hidden="true"
          >
            <svg
              className={starBounce ? "animate-star-arrive" : "animate-star-breathe"}
              onAnimationEnd={() => setStarBounce(false)}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft pink glow behind the star */}
              <circle cx="12" cy="12" r="8" fill="#ff648b" opacity="0.18" />
              {/* Star shape */}
              <path
                d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 2.9 1.1-6.5L2.6 8.8l6.5-.9L12 2z"
                fill="#ff648b"
              />
              {/* Inner highlight for depth */}
              <path
                d="M12 4.5l2 4.1 4.5.6-3.3 3.2.8 4.5L12 14.8l-4 2.1.8-4.5-3.3-3.2 4.5-.6L12 4.5z"
                fill="white"
                opacity="0.3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Section 2: Clue image + Answer slots + Letter tiles ── */}
      <div
        ref={answerAreaRef}
        className={`flex flex-col items-center gap-12 ${contentVisible ? "game-content-enter" : "game-content-exit"}`}
      >

        {/* Clue image — 262 × 132 px */}
        <div className={`h-[132px] w-[262px] overflow-hidden rounded-lg border-2 border-[#ebebeb] bg-white shadow-[0px_6px_16px_rgba(50,30,50,0.08),0px_2px_6px_rgba(50,30,50,0.04)] ${correctCelebrate ? "animate-clue-bounce" : ""}`}>
          {currentWord.image && !clueImageFailed ? (
            <img
              src={currentWord.image}
              alt=""
              className="h-full w-full object-cover"
              onError={() => setClueImageFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-5xl" role="img" aria-hidden>
                {currentWord.fallbackClue ?? "?"}
              </span>
            </div>
          )}
        </div>

        {/* Answer slots + Letter tiles */}
        <div className="flex flex-col items-center gap-8">

          {/* Answer slots — wrapped for wrong-shake animation */}
          <div
            className={wrongShake ? "animate-wrong-shake" : ""}
            onAnimationEnd={() => setWrongShake(false)}
          >
            <AnswerSlots
              length={currentWord.word.length}
              selectedLetters={selectedLetters}
              lastFilledIndex={lastFilledIndex}
              celebrating={correctCelebrate}
            />
          </div>

          {/* Letter tiles */}
          <div className="flex flex-wrap justify-center gap-4">
            {shuffledLetters.map((letter, index) => (
              <LetterTile
                key={`${letter}-${index}`}
                letter={letter}
                disabled={disabledTiles[index]}
                onClick={() => handleTileClick(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 3: Feedback + Button row ── */}
      <div className="flex w-full flex-col items-center gap-4">

        {/* Feedback message */}
        <div className="min-h-6 text-center">
          {feedbackMessage && (
            <p
              className={`font-bold ${
                isCurrentWordCorrect
                  ? "animate-feedback-pop text-[16px] text-[#ff648b]"
                  : "text-sm text-[#4b4b4b]"
              }`}
            >
              {feedbackMessage}
            </p>
          )}
        </div>

        {/* Button row: Clear | Check (flex-1) | Next */}
        <div className="flex w-full items-center gap-2">

          {/* Clear — secondary, fixed width left */}
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 rounded-xl border-2 border-[#e9e7e8] bg-[#fffdfe] px-5 py-[14px] text-[16px] font-extrabold text-[#ff648b] shadow-[0px_2px_0px_0px_#e7e4e7] hover:bg-pink-50"
          >
            Clear
          </button>

          {/* Check — primary, grows to fill remaining space */}
          <button
            type="button"
            onClick={handleCheck}
            className="flex h-[46px] flex-1 items-center justify-center rounded-xl border border-[#ff7dd2] bg-[#ff7dd2] text-[16px] font-extrabold text-white shadow-[0px_4px_0px_0px_#ff648b] hover:bg-[#ff648b]"
          >
            Check
          </button>

          {/* Next / Finish — secondary, fixed width right */}
          <button
            type="button"
            onClick={handleNextWord}
            disabled={!isCurrentWordCorrect}
            className={`shrink-0 rounded-xl border-2 px-5 py-[14px] text-[16px] font-extrabold ${
              isCurrentWordCorrect
                ? `${showNextPulse ? "animate-next-glow-pulse" : ""} border-[#e9e7e8] bg-[#fffdfe] text-[#ff648b] shadow-[0px_2px_0px_0px_#e7e4e7] hover:bg-pink-50`
                : "cursor-not-allowed border-[#e9e7e8] bg-[#f5f5f5] text-[#c0c0c0]"
            }`}
          >
            {currentIndex === words.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}
