"use client";

import { useEffect, useRef, useState } from "react";
import MatrixRain from "@/components/ui/MatrixRain/MatrixRain";
import { WAKE_UP_LINES } from "@/data/bootLogs";

const TYPE_MS = 70;
const HOLD_MS = 1100;

// Intro: messages typed one at a time onto a black screen, then the digital
// rain floods in and the screen powers off into the site. Any key or click skips.
export default function LoadingScreen({ onComplete }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState("type"); // type | rain | exit
  const doneRef = useRef(false);

  const line = WAKE_UP_LINES[lineIndex] ?? "";

  // Type the current line, hold it, then move to the next
  useEffect(() => {
    if (phase !== "type") return;
    if (typed < line.length) {
      const t = setTimeout(() => setTyped((c) => c + 1), TYPE_MS + Math.random() * 60);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      if (lineIndex + 1 < WAKE_UP_LINES.length) {
        setLineIndex((i) => i + 1);
        setTyped(0);
      } else {
        setPhase("rain");
      }
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [phase, typed, line.length, lineIndex]);

  useEffect(() => {
    if (phase === "rain") {
      const t = setTimeout(() => setPhase("exit"), 1400);
      return () => clearTimeout(t);
    }
    if (phase === "exit") {
      const t = setTimeout(() => {
        if (!doneRef.current) {
          doneRef.current = true;
          onComplete();
        }
      }, 560);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const skip = () => setPhase((p) => (p === "type" ? "rain" : p));

  useEffect(() => {
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <div data-theme="dark" className="fixed inset-0 z-[100] bg-black font-mono overflow-hidden" onClick={skip} role="status" aria-live="polite">
      <div className={`absolute inset-0 ${phase === "exit" ? "crt-off" : ""}`}>
        {phase !== "type" && (
          <div className="absolute inset-0 rain-flood">
            <MatrixRain fontSize={20} speed={45} theme="dark" />
          </div>
        )}

        {phase === "type" && (
          <div className="absolute inset-0 p-6 sm:p-12">
            <p className="text-base sm:text-xl text-term-green text-glow">
              <span className="sr-only">{line}</span>
              <span aria-hidden="true">
                {line.slice(0, typed)}
                <span className="cursor-block ml-0.5" />
              </span>
            </p>
          </div>
        )}

        <p className="absolute bottom-5 left-0 right-0 text-center text-[11px] text-term-dim">
          Press any key to skip
        </p>
      </div>
      <div className="crt-overlay" />
    </div>
  );
}
