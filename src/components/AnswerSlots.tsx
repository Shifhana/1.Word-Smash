"use client";

type AnswerSlotsProps = {
  length: number;
  selectedLetters: string[];
  lastFilledIndex: number;
};

export function AnswerSlots({ length, selectedLetters, lastFilledIndex }: AnswerSlotsProps) {
  const slots = Array.from({ length }, (_, index) => {
    const letter = selectedLetters[index] ?? "";
    const isFilled = letter !== "";
    const justFilled = index === lastFilledIndex;

    return (
      <div
        key={index}
        className={`flex size-[52px] items-center justify-center rounded-lg border-2 border-dashed border-[#4b4b4b] bg-white text-[20px] font-extrabold text-[#3c3c3c] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.05)] ${
          justFilled ? "animate-slot-fill" : ""
        }`}
      >
        {isFilled ? (
          <span className={justFilled ? "animate-letter-land inline-block" : ""}>
            {letter}
          </span>
        ) : (
          "_"
        )}
      </div>
    );
  });

  return (
    <div className="flex justify-center gap-[17px]">
      {slots}
    </div>
  );
}
