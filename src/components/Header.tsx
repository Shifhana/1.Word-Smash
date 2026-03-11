"use client";

type HeaderProps = {
  activeTab: "parent" | "play";
  onChangeTab: (tab: "parent" | "play") => void;
};

// Header shows the title and two big tab buttons:
// - "Parent Setup"
// - "Play Game"
// The parent component (page) owns which tab is active and passes it down.
export function Header({ activeTab, onChangeTab }: HeaderProps) {
  return (
    <header className="mb-6 flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Word Smash
      </h1>
      <p className="text-sm text-slate-600">
        A tiny word-learning game for young children
      </p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onChangeTab("parent")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold uppercase tracking-wide ${
            activeTab === "parent"
              ? "bg-blue-600 text-white"
              : "bg-white text-slate-800 shadow"
          }`}
        >
          Parent Setup
        </button>
        <button
          type="button"
          onClick={() => onChangeTab("play")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold uppercase tracking-wide ${
            activeTab === "play"
              ? "bg-blue-600 text-white"
              : "bg-white text-slate-800 shadow"
          }`}
        >
          Play Game
        </button>
      </div>
    </header>
  );
}

