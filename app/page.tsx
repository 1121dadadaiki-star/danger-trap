"use client";

import { useRef, useState } from "react";

type Result = "loading" | "safe" | "boom";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Result>("loading");

  const fuseAudio = useRef<HTMLAudioElement | null>(null);
  const safeAudio = useRef<HTMLAudioElement | null>(null);
  const boomAudio = useRef<HTMLAudioElement | null>(null);

  const startGame = () => {
    if (started) return;

    setStarted(true);

    fuseAudio.current = new Audio("/sounds/fuse.mp3");
    safeAudio.current = new Audio("/sounds/safe.mp3");
    boomAudio.current = new Audio("/sounds/boom.mp3");

    fuseAudio.current.play();

    const isBoom = Math.random() < 0.3;

    setTimeout(() => {
      if (isBoom) {
        setResult("boom");
        boomAudio.current?.play();

        if ("vibrate" in navigator) {
          navigator.vibrate([300, 100, 300]);
        }
      } else {
        setResult("safe");
        safeAudio.current?.play();

        if ("vibrate" in navigator) {
          navigator.vibrate(120);
        }
      }
    }, 4000);
  };

  let bg = "#222222";

  if (result === "safe") bg = "#16a34a";
  if (result === "boom") bg = "#dc2626";

  return (
    <main
      onClick={startGame}
      style={{ background: bg }}
      className={`screen ${
        result === "boom" ? "shake" : ""
      }`}
    >
      <div
        className={`bomb ${
          started && result === "loading" ? "pulse" : ""
        }`}
      >
        {result === "boom" ? "💥" : "💣"}
      </div>

      {!started && (
        <div className="tap">
          TAP
        </div>
      )}

      {result === "safe" && (
        <div className="result">
          SAFE
        </div>
      )}

      {result === "boom" && (
        <div className="result">
          BOOM!!
        </div>
      )}
    </main>
  );
}