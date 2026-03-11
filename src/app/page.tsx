"use client";

// This page uses React hooks for state and effects (for example useState, useWordStorage),
// and it responds to user interaction (tab switching, adding words, playing the game).
// Because of that, it must be a "client component", so we add "use client" at the top.

import { useState } from "react";
import { HomeScreen } from "@components/HomeScreen";
import { ParentModeScreen } from "@components/ParentModeScreen";
import { GameScreen } from "@components/GameCard";
import { useWordStorage } from "@hooks/useWordStorage";
import { useSettings } from "@hooks/useSettings";

// This page is the main entry point of the app.
// It is also the single source of truth for application-level state, including:
// - Which high-level screen is showing (home, parent mode, or play flow)
// - The list of words, loaded and saved through the useWordStorage hook
// - Simple settings such as shuffle mode for the game
export default function HomePage() {
  // Track which top-level screen is currently active.
  // Using a simple union type keeps this beginner-friendly while still clear.
  const [screen, setScreen] = useState<"home" | "parent" | "play">("home");

  // useWordStorage reads the saved words from localStorage (on the client)
  // and gives us helper functions to change them.
  const {
    words,
    addWord,
    updateWord,
    deleteWord,
    loadSampleWords
  } = useWordStorage();

  // Basic game settings (currently just shuffleMode).
  const {
    settings,
    toggleShuffleMode
  } = useSettings();

  // Helper callbacks passed down as props so child components can request changes.
  // The data always flows:
  // - down from this page into children as props
  // - up from children back to this page via callback functions (onAddWord, onUpdateWord, etc.)

  const handleAddWord = (word: string, clue: string) => {
    // The form only knows that it wants to add a word.
    // This page connects that intention to the storage layer.
    addWord({ word, clue });
  };

  const handleUpdateWord = (id: string, word: string, clue: string) => {
    updateWord(id, { word, clue });
  };

  const handleDeleteWord = (id: string) => {
    deleteWord(id);
  };

  const handleStartPlaying = () => {
    setScreen("play");
  };

  const handleGoHome = () => {
    setScreen("home");
  };

  return (
    <main className="flex w-full justify-center px-4 py-8">
      <div className="w-full max-w-3xl rounded-2xl bg-slate-100 p-4 md:p-6">
        {screen === "home" && (
          <HomeScreen
            onStartPlaying={handleStartPlaying}
            onParentMode={() => setScreen("parent")}
          />
        )}

        {screen === "parent" && (
          <ParentModeScreen
            words={words}
            onAddWord={handleAddWord}
            onUpdateWord={handleUpdateWord}
            onDeleteWord={handleDeleteWord}
            onLoadSampleWords={loadSampleWords}
            shuffleMode={settings.shuffleMode}
            onToggleShuffleMode={toggleShuffleMode}
            onBackHome={handleGoHome}
            onStartPlaying={handleStartPlaying}
          />
        )}

        {screen === "play" && (
          <GameScreen
            words={words}
            shuffleMode={settings.shuffleMode}
            onPlayAgain={handleStartPlaying}
            onBackHome={handleGoHome}
            onGoToParentMode={() => setScreen("parent")}
          />
        )}
      </div>
    </main>
  );
}

