"use client";

type AnswerSlotsProps = {
  // The length of the target word.
  length: number;
  // The letters the child has currently selected, in order.
  selectedLetters: string[];
};

// Visual row of answer slots.
// Example for length 3:
// _  _  _
// When letters are selected, each slot shows the letter instead of an underscore.
export function AnswerSlots({ length, selectedLetters }: AnswerSlotsProps) {
  // Build an array with `length` items so we can render a box for each position.
  const slots = Array.from({ length }, (_, index) => {
    const letter = selectedLetters[index] ?? "";
    const isFilled = letter !== "";

    return (
      <div
        key={index}
        className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white text-2xl font-bold tracking-wide"
      >
        {isFilled ? letter : "‾"}
      </div>
    );
  });

  return (
    <div className="flex justify-center gap-3 py-4">
      {slots}
    </div>
  );
}

