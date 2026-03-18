"use client";

import { useCallback, useRef, useState } from "react";
import { HomeScreen } from "@components/HomeScreen";
import { GameScreen } from "@components/GameCard";
import { WORDS } from "@data/words";

export default function HomePage() {
  const [screen, setScreen] = useState<"home" | "play">("home");
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStart = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    timer.current = setTimeout(() => {
      setScreen("play");
      setLeaving(false);
      timer.current = null;
    }, 340);
  }, [leaving]);

  return (
    <main className="bg-grain relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-8">

      {/* ═══ LAYER 1 — Soft color fields (pink / lavender / beige) ═══ */}

      {/* Dusty pink — bottom-left */}
      <svg className="bg-blob blob-1" style={{ bottom: "-6%", left: "-8%", width: "48vw", height: "48vh" }} viewBox="0 0 500 450" aria-hidden="true">
        <defs><filter id="f1"><feGaussianBlur stdDeviation="5" /></filter></defs>
        <path fill="#e8aeb5" opacity="0.28" filter="url(#f1)" d="M80,420 Q-30,320 30,200 Q90,80 230,60 Q370,40 420,160 Q470,280 380,400 Q260,460 80,420Z" />
      </svg>

      {/* Warm beige — bottom-right */}
      <svg className="bg-blob blob-2" style={{ bottom: "-10%", right: "-10%", width: "45vw", height: "42vh" }} viewBox="0 0 500 400" aria-hidden="true">
        <defs><filter id="f2"><feGaussianBlur stdDeviation="5" /></filter></defs>
        <path fill="#d8c4ae" opacity="0.24" filter="url(#f2)" d="M440,380 Q520,260 460,140 Q400,40 260,80 Q120,120 100,260 Q80,380 220,400 Q360,420 440,380Z" />
      </svg>

      {/* Soft pink — top-right */}
      <svg className="bg-blob blob-3" style={{ top: "-8%", right: "-5%", width: "38vw", height: "36vh" }} viewBox="0 0 400 350" aria-hidden="true">
        <defs><filter id="f3"><feGaussianBlur stdDeviation="4" /></filter></defs>
        <path fill="#f0b8c0" opacity="0.24" filter="url(#f3)" d="M350,50 Q420,120 380,220 Q340,320 220,310 Q100,300 60,200 Q20,100 140,40 Q260,-10 350,50Z" />
      </svg>

      {/* Lavender — top-left */}
      <svg className="bg-blob blob-4" style={{ top: "3%", left: "2%", width: "22vw", height: "22vw" }} viewBox="0 0 200 200" aria-hidden="true">
        <defs><filter id="f4"><feGaussianBlur stdDeviation="4" /></filter></defs>
        <ellipse cx="100" cy="100" rx="80" ry="75" fill="#c4b0d8" opacity="0.2" filter="url(#f4)" />
      </svg>

      {/* Small plum accent — bottom-left */}
      <svg className="bg-blob blob-1" style={{ bottom: "2%", left: "5%", width: "14vw", height: "12vh" }} viewBox="0 0 160 120" aria-hidden="true">
        <defs><filter id="f5"><feGaussianBlur stdDeviation="3" /></filter></defs>
        <ellipse cx="80" cy="60" rx="65" ry="50" fill="#7a5a70" opacity="0.08" filter="url(#f5)" />
      </svg>

      {/* Small beige field — right edge mid */}
      <svg className="bg-blob blob-3" style={{ top: "40%", right: "-4%", width: "18vw", height: "20vh" }} viewBox="0 0 180 180" aria-hidden="true">
        <defs><filter id="f6"><feGaussianBlur stdDeviation="4" /></filter></defs>
        <ellipse cx="90" cy="90" rx="75" ry="65" fill="#e0d0c0" opacity="0.18" filter="url(#f6)" />
      </svg>

      {/* ═══ LAYER 2 — Brush-like patches ═══ */}

      {/* Lavender brush — left edge */}
      <svg className="bg-accent accent-1" style={{ top: "28%", left: "1%", width: "12vw", height: "12vw" }} viewBox="0 0 120 120" aria-hidden="true">
        <ellipse cx="55" cy="60" rx="48" ry="42" fill="#d0c0e0" opacity="0.16" />
        <ellipse cx="65" cy="55" rx="36" ry="32" fill="#ddd0ea" opacity="0.12" />
      </svg>

      {/* Pink brush — right edge lower */}
      <svg className="bg-accent accent-2" style={{ top: "58%", right: "2%", width: "10vw", height: "10vw" }} viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="50" rx="40" ry="36" fill="#f0c0c8" opacity="0.16" />
        <ellipse cx="55" cy="46" rx="28" ry="26" fill="#f5d0d5" opacity="0.12" />
      </svg>

      {/* Beige brush — top edge right-center */}
      <svg className="bg-accent accent-3" style={{ top: "2%", right: "30%", width: "8vw", height: "6vw" }} viewBox="0 0 80 60" aria-hidden="true">
        <ellipse cx="40" cy="30" rx="35" ry="25" fill="#e0d4c4" opacity="0.14" />
      </svg>

      {/* ═══ LAYER 3 — Dot / speckle clusters ═══ */}

      {/* Speckles — top-left over lavender */}
      <svg className="bg-accent" style={{ top: "4%", left: "6%", width: "14vw", height: "14vh" }} viewBox="0 0 160 140" aria-hidden="true">
        <circle cx="20" cy="30" r="3" fill="#6a5065" opacity="0.22" />
        <circle cx="38" cy="18" r="2.5" fill="#6a5065" opacity="0.2" />
        <circle cx="30" cy="48" r="2" fill="#6a5065" opacity="0.16" />
        <circle cx="52" cy="28" r="2.5" fill="#6a5065" opacity="0.18" />
        <circle cx="44" cy="42" r="1.8" fill="#6a5065" opacity="0.14" />
        <circle cx="62" cy="36" r="2.2" fill="#6a5065" opacity="0.15" />
        <circle cx="15" cy="60" r="2.5" fill="#6a5065" opacity="0.13" />
        <circle cx="58" cy="55" r="1.8" fill="#6a5065" opacity="0.12" />
        <circle cx="75" cy="20" r="2" fill="#6a5065" opacity="0.14" />
      </svg>

      {/* Speckles — bottom-left over pink field */}
      <svg className="bg-accent" style={{ bottom: "8%", left: "4%", width: "14vw", height: "12vh" }} viewBox="0 0 160 120" aria-hidden="true">
        <circle cx="25" cy="22" r="3" fill="#6a5065" opacity="0.2" />
        <circle cx="42" cy="38" r="2.5" fill="#6a5065" opacity="0.18" />
        <circle cx="18" cy="45" r="2" fill="#6a5065" opacity="0.15" />
        <circle cx="58" cy="25" r="2.5" fill="#6a5065" opacity="0.17" />
        <circle cx="36" cy="58" r="1.8" fill="#6a5065" opacity="0.13" />
        <circle cx="65" cy="48" r="2.2" fill="#6a5065" opacity="0.14" />
        <circle cx="50" cy="65" r="2.5" fill="#6a5065" opacity="0.12" />
        <circle cx="78" cy="35" r="2" fill="#6a5065" opacity="0.13" />
      </svg>

      {/* Speckles — bottom-right over beige field (lighter dots) */}
      <svg className="bg-accent" style={{ bottom: "5%", right: "6%", width: "12vw", height: "10vh" }} viewBox="0 0 140 100" aria-hidden="true">
        <circle cx="30" cy="22" r="3.5" fill="#faf5f0" opacity="0.45" />
        <circle cx="55" cy="38" r="3" fill="#faf5f0" opacity="0.4" />
        <circle cx="22" cy="45" r="2.5" fill="#faf5f0" opacity="0.35" />
        <circle cx="70" cy="28" r="2.5" fill="#faf5f0" opacity="0.38" />
        <circle cx="48" cy="58" r="2" fill="#faf5f0" opacity="0.3" />
        <circle cx="85" cy="42" r="3" fill="#faf5f0" opacity="0.32" />
        <circle cx="100" cy="55" r="2.5" fill="#faf5f0" opacity="0.28" />
      </svg>

      {/* Speckles — top-right over pink field */}
      <svg className="bg-accent" style={{ top: "6%", right: "4%", width: "10vw", height: "10vh" }} viewBox="0 0 120 100" aria-hidden="true">
        <circle cx="20" cy="25" r="2.5" fill="#6a5065" opacity="0.18" />
        <circle cx="40" cy="15" r="2" fill="#6a5065" opacity="0.16" />
        <circle cx="35" cy="40" r="2.5" fill="#6a5065" opacity="0.14" />
        <circle cx="58" cy="30" r="1.8" fill="#6a5065" opacity="0.15" />
        <circle cx="50" cy="50" r="2.2" fill="#6a5065" opacity="0.12" />
        <circle cx="72" cy="22" r="2" fill="#6a5065" opacity="0.13" />
      </svg>

      {/* Speckles — left edge mid */}
      <svg className="bg-accent" style={{ top: "50%", left: "2%", width: "8vw", height: "8vh" }} viewBox="0 0 90 70" aria-hidden="true">
        <circle cx="18" cy="20" r="2.5" fill="#6a5065" opacity="0.16" />
        <circle cx="35" cy="35" r="2" fill="#6a5065" opacity="0.14" />
        <circle cx="25" cy="50" r="1.8" fill="#6a5065" opacity="0.12" />
        <circle cx="50" cy="25" r="2.2" fill="#6a5065" opacity="0.13" />
        <circle cx="60" cy="45" r="2" fill="#6a5065" opacity="0.11" />
      </svg>

      {/* Speckles — right edge lower */}
      <svg className="bg-accent" style={{ bottom: "25%", right: "3%", width: "6vw", height: "8vh" }} viewBox="0 0 70 80" aria-hidden="true">
        <circle cx="15" cy="18" r="2" fill="#6a5065" opacity="0.15" />
        <circle cx="35" cy="30" r="2.5" fill="#6a5065" opacity="0.13" />
        <circle cx="22" cy="48" r="1.8" fill="#6a5065" opacity="0.12" />
        <circle cx="50" cy="55" r="2.2" fill="#6a5065" opacity="0.11" />
      </svg>

      {/* ═══ LAYER 4 — Line doodles ═══ */}

      {/* Organic closed contour — bottom-left */}
      <svg className="bg-accent accent-2" style={{ bottom: "6%", left: "2%", width: "18vw", height: "22vh" }} viewBox="0 0 200 240" aria-hidden="true">
        <path d="M100,20 Q160,40 170,100 Q180,160 130,200 Q80,230 40,180 Q0,130 30,70 Q60,10 100,20Z" fill="none" stroke="#c4858e" strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
      </svg>

      {/* Sweeping curve — right mid */}
      <svg className="bg-accent accent-1" style={{ top: "42%", right: "1%", width: "10vw", height: "16vh" }} viewBox="0 0 100 160" aria-hidden="true">
        <path d="M50,15 Q85,40 70,80 Q55,120 30,140" fill="none" stroke="#d4949a" strokeWidth="2.5" strokeLinecap="round" opacity="0.16" />
      </svg>

      {/* Open loop — top-right (softened) */}
      <svg className="bg-accent accent-3" style={{ top: "5%", right: "14%", width: "8vw", height: "8vw" }} viewBox="0 0 80 80" aria-hidden="true">
        <defs><filter id="fl1"><feGaussianBlur stdDeviation="1.2" /></filter></defs>
        <path d="M25,15 Q55,5 65,30 Q75,55 50,65 Q25,75 15,50" fill="none" stroke="#c4a8b0" strokeWidth="1.4" strokeLinecap="round" opacity="0.12" filter="url(#fl1)" />
      </svg>

      {/* Wavy squiggle — top-left area */}
      <svg className="bg-accent accent-1" style={{ top: "15%", left: "3%", width: "14vw", height: "8vh" }} viewBox="0 0 160 80" aria-hidden="true">
        <path d="M10,40 Q30,15 55,40 Q80,65 105,40 Q130,15 155,40" fill="none" stroke="#c0a0c8" strokeWidth="2" strokeLinecap="round" opacity="0.18" />
      </svg>

      {/* S-curve — left edge mid */}
      <svg className="bg-accent accent-2" style={{ top: "38%", left: "1%", width: "6vw", height: "18vh" }} viewBox="0 0 60 180" aria-hidden="true">
        <path d="M30,10 Q55,45 30,80 Q5,115 30,150 Q42,170 38,180" fill="none" stroke="#c4858e" strokeWidth="2" strokeLinecap="round" opacity="0.15" />
      </svg>

      {/* Arc doodle — bottom-right */}
      <svg className="bg-accent accent-3" style={{ bottom: "15%", right: "8%", width: "10vw", height: "10vh" }} viewBox="0 0 120 100" aria-hidden="true">
        <path d="M20,80 Q30,20 70,15 Q110,10 110,55" fill="none" stroke="#d4949a" strokeWidth="2.2" strokeLinecap="round" opacity="0.16" />
      </svg>

      {/* Loose spiral — bottom-center-right */}
      <svg className="bg-accent" style={{ bottom: "28%", right: "18%", width: "6vw", height: "6vw" }} viewBox="0 0 60 60" aria-hidden="true">
        <path d="M30,15 Q45,15 45,30 Q45,45 30,45 Q18,45 18,33 Q18,22 28,22" fill="none" stroke="#b090b8" strokeWidth="2" strokeLinecap="round" opacity="0.14" />
      </svg>

      {/* Flowing line — top edge */}
      <svg className="bg-accent accent-2" style={{ top: "8%", left: "22%", width: "16vw", height: "6vh" }} viewBox="0 0 180 50" aria-hidden="true">
        <path d="M5,35 Q45,10 90,30 Q135,50 175,25" fill="none" stroke="#c4858e" strokeWidth="1.8" strokeLinecap="round" opacity="0.14" />
      </svg>

      {/* ═══ LAYER 5 — Micro accents ═══ */}

      {/* Ring + ghost fill — top-left (softened) */}
      <svg className="bg-accent accent-3" style={{ top: "18%", left: "14%", width: "4.5vw", height: "4.5vw" }} viewBox="0 0 50 50" aria-hidden="true">
        <defs><filter id="fl2"><feGaussianBlur stdDeviation="1" /></filter></defs>
        <circle cx="25" cy="25" r="17" fill="#f0d0d4" opacity="0.08" filter="url(#fl2)" />
        <circle cx="25" cy="25" r="17" fill="none" stroke="#d4b0b8" strokeWidth="1.3" opacity="0.13" filter="url(#fl2)" />
      </svg>

      {/* Small ring — right edge */}
      <svg className="bg-accent accent-1" style={{ top: "30%", right: "5%", width: "3.5vw", height: "3.5vw" }} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="14" fill="none" stroke="#b090b8" strokeWidth="2" opacity="0.18" />
      </svg>

      {/* Half-ring arc — bottom center */}
      <svg className="bg-accent accent-1" style={{ bottom: "18%", left: "42%", width: "4vw", height: "3vw" }} viewBox="0 0 50 30" aria-hidden="true">
        <path d="M8,28 Q25,0 42,28" fill="none" stroke="#9878a0" strokeWidth="2.5" strokeLinecap="round" opacity="0.18" />
      </svg>

      {/* Half-ring arc — top-right */}
      <svg className="bg-accent" style={{ top: "12%", right: "6%", width: "3vw", height: "2.5vw" }} viewBox="0 0 40 28" aria-hidden="true">
        <path d="M5,25 Q20,2 35,25" fill="none" stroke="#c4858e" strokeWidth="2" strokeLinecap="round" opacity="0.16" />
      </svg>

      {/* Tiny triangles — top-left area */}
      <svg className="bg-accent" style={{ top: "22%", left: "24%", width: "5vw", height: "4vh" }} viewBox="0 0 60 40" aria-hidden="true">
        <polygon points="10,26 16,14 22,26" fill="#6a5065" opacity="0.14" />
        <polygon points="42,20 47,10 52,20" fill="#6a5065" opacity="0.11" />
      </svg>

      {/* Tiny triangle — right side */}
      <svg className="bg-accent" style={{ top: "62%", right: "12%", width: "2.5vw", height: "2.5vw" }} viewBox="0 0 28 28" aria-hidden="true">
        <polygon points="14,4 24,22 4,22" fill="#6a5065" opacity="0.1" />
      </svg>

      {/* Tiny triangle — bottom-left */}
      <svg className="bg-accent" style={{ bottom: "20%", left: "18%", width: "2vw", height: "2vw" }} viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="12,4 22,20 2,20" fill="#6a5065" opacity="0.1" />
      </svg>

      {/* Small dashes — right mid */}
      <svg className="bg-accent" style={{ top: "35%", right: "7%", width: "2.5vw", height: "4vh" }} viewBox="0 0 28 40" aria-hidden="true">
        <line x1="8" y1="6" x2="8" y2="16" stroke="#c4a098" strokeWidth="2.5" strokeLinecap="round" opacity="0.18" />
        <line x1="18" y1="12" x2="18" y2="22" stroke="#c4a098" strokeWidth="2.5" strokeLinecap="round" opacity="0.15" />
        <line x1="13" y1="24" x2="13" y2="34" stroke="#c4a098" strokeWidth="2.5" strokeLinecap="round" opacity="0.12" />
      </svg>

      {/* Small dashes — left lower */}
      <svg className="bg-accent" style={{ bottom: "32%", left: "8%", width: "2vw", height: "3.5vh" }} viewBox="0 0 22 35" aria-hidden="true">
        <line x1="7" y1="5" x2="7" y2="14" stroke="#b090b8" strokeWidth="2" strokeLinecap="round" opacity="0.15" />
        <line x1="15" y1="12" x2="15" y2="21" stroke="#b090b8" strokeWidth="2" strokeLinecap="round" opacity="0.12" />
        <line x1="11" y1="22" x2="11" y2="31" stroke="#b090b8" strokeWidth="2" strokeLinecap="round" opacity="0.1" />
      </svg>

      {/* Tiny ring — bottom area */}
      <svg className="bg-accent" style={{ bottom: "12%", left: "30%", width: "2.5vw", height: "2.5vw" }} viewBox="0 0 30 30" aria-hidden="true">
        <circle cx="15" cy="15" r="10" fill="none" stroke="#c4858e" strokeWidth="1.8" opacity="0.15" />
      </svg>

      {/* Tiny dot pair — top center-right */}
      <svg className="bg-accent" style={{ top: "10%", right: "25%", width: "3vw", height: "2vh" }} viewBox="0 0 40 20" aria-hidden="true">
        <circle cx="10" cy="10" r="2.5" fill="#6a5065" opacity="0.14" />
        <circle cx="30" cy="10" r="2" fill="#6a5065" opacity="0.11" />
      </svg>

      {/* Diamond — top-left edge */}
      <svg className="bg-accent" style={{ top: "26%", left: "20%", width: "3vw", height: "3vw" }} viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18,4 L32,18 L18,32 L4,18Z" fill="none" stroke="#c0a0c8" strokeWidth="1.6" strokeLinejoin="round" opacity="0.13" />
      </svg>

      {/* ─── App content — sits above everything ─── */}
      <div className="relative z-10 w-full">
        {screen === "home" && (
          <div className={leaving ? "animate-screen-exit" : ""}>
            <HomeScreen onStartPlaying={handleStart} />
          </div>
        )}

        {screen === "play" && (
          <div className="animate-screen-enter">
            <GameScreen
              words={WORDS}
              onPlayAgain={() => setScreen("play")}
              onBackHome={() => setScreen("home")}
            />
          </div>
        )}
      </div>
    </main>
  );
}
