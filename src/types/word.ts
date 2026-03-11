// Shared TypeScript type for a word in the game
export type Word = {
  // Unique id for editing/deleting (we will use a simple string id)
  id: string;
  // The word itself, stored as uppercase letters (3–5 characters)
  word: string;
  // Optional clue (emoji or short text) to help the child
  clue?: string;
};

