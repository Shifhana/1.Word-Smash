import { useEffect, useState } from "react";

// Key used to store simple game settings in localStorage
const SETTINGS_KEY = "word-smash-settings";

type Settings = {
  // When true, letter tiles are shuffled.
  // When false, letters are shown in the correct order.
  shuffleMode: boolean;
};

// Small helper to provide default settings.
const defaultSettings: Settings = {
  shuffleMode: true
};

// This hook is responsible for:
// - Reading basic game settings from localStorage
// - Providing helper functions to update them
// For now we only manage a single boolean: shuffleMode.
export function useSettings() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [hasLoadedSettings, setHasLoadedSettings] = useState(false);

  // Load settings from localStorage once when a component using this hook mounts.
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      try {
        const parsed: Settings = JSON.parse(stored);
        setSettings({
          ...defaultSettings,
          ...parsed
        });
      } catch {
        setSettings(defaultSettings);
      }
    } else {
      setSettings(defaultSettings);
    }

    setHasLoadedSettings(true);
  }, []);

  // Helper to write the latest settings to localStorage
  const persist = (nextSettings: Settings) => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSettings));
  };

  const toggleShuffleMode = () => {
    setSettings((prev) => {
      const next = { ...prev, shuffleMode: !prev.shuffleMode };
      persist(next);
      return next;
    });
  };

  return {
    settings,
    hasLoadedSettings,
    toggleShuffleMode
  };
}

