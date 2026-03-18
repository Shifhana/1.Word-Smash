"use client";

import { useState } from "react";

type HomeScreenProps = {
  onStartPlaying: () => void;
};

export function HomeScreen({ onStartPlaying }: HomeScreenProps) {
  const [starting, setStarting] = useState(false);

  const handleStart = () => {
    if (starting) return;
    setStarting(true);
    onStartPlaying();
  };

  return (
    <section
      className="relative mx-auto flex w-full max-w-[704px] items-center justify-center overflow-hidden p-6"
      style={{
        minHeight: "541px",
        borderRadius: "20px",
        background: "linear-gradient(180deg, #ffffff 0%, #faf8f8 100%)",
        border: "1px solid rgba(0,0,0,0.04)",
        boxShadow: "0px 20px 40px rgba(0,0,0,0.07), 0px 8px 16px rgba(0,0,0,0.04)"
      }}
    >
      {/* Top highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[120px]"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 100%)" }}
        aria-hidden="true"
      />

      <div className="relative z-[1] flex w-full max-w-[513px] flex-col items-center justify-between" style={{ height: "381px" }}>

        {/* Top group: Mascot + Title */}
        <div className="flex flex-col items-center" style={{ gap: "48px" }}>

          {/* Mascot — floats idle, pops on start */}
          <img
            src="/images/mascot.png"
            alt="Word Smash mascot"
            className={`h-[126px] w-auto object-contain ${starting ? "animate-mascot-start-pop" : "animate-mascot-float"}`}
            draggable={false}
          />

          {/* Title */}
          <h1
            className="font-scramble text-center font-normal text-[#f14561]"
            style={{
              fontSize: "36px",
              letterSpacing: "-0.5px",
              lineHeight: "19px"
            }}
          >
            word smash
          </h1>
        </div>

        {/* CTA button — width matched to title */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            handleStart();
          }}
          className="flex h-[46px] w-[280px] cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-[#ff7dd2] bg-[#ff7dd2] text-[16px] font-extrabold text-white shadow-[0px_4px_0px_0px_#ff648b] transition-all hover:bg-[#ff648b] active:translate-y-[2px] active:shadow-[0px_2px_0px_0px_#ff648b]"
        >
          Let&#39;s Play, Amreen!
        </button>

      </div>
    </section>
  );
}
