"use client";

import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import MatrixRain from "@/components/ui/MatrixRain/MatrixRain";
import { BOOT_LOGS } from "@/data/bootLogs";

const LINES = BOOT_LOGS.map((log) => ({ tag: log.tag, text: log.text, length: log.tag.length + 3 + log.text.length }));
const TOTAL_CHARS = LINES.reduce((sum, l) => sum + l.length, 0);
const CHARS_PER_TICK = 3;
const TICK_MS = 22;

// Boot sequence: typed logs over digital rain -> "ACCESS GRANTED" -> CRT power-off.
// Any key or click skips ahead.
export default function LoadingScreen({ onComplete }) {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState("boot"); // boot | granted | exit
  const doneRef = useRef(false);

  // Type the boot log
  useEffect(() => {
    if (phase !== "boot") return;
    const id = setInterval(() => {
      setTyped((prev) => {
        const next = Math.min(prev + CHARS_PER_TICK, TOTAL_CHARS);
        if (next >= TOTAL_CHARS) clearInterval(id);
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [phase]);

  // Phase transitions
  useEffect(() => {
    if (phase === "boot" && typed >= TOTAL_CHARS) {
      const t = setTimeout(() => setPhase("granted"), 250);
      return () => clearTimeout(t);
    }
    if (phase === "granted") {
      const t = setTimeout(() => setPhase("exit"), 1000);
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
  }, [phase, typed]);

  // Skip on any key / click
  useEffect(() => {
    const skip = () => {
      setTyped(TOTAL_CHARS);
      setPhase((p) => (p === "boot" ? "granted" : p));
    };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  const progress = Math.round((typed / TOTAL_CHARS) * 100);
  const filled = Math.round((progress / 100) * 28);
  const asciiBar = `[${"#".repeat(filled)}${".".repeat(28 - filled)}]`;

  // Work out which characters of each line are visible
  let remaining = typed;
  const visible = [];
  for (const line of LINES) {
    if (remaining <= 0) break;
    const shown = Math.min(remaining, line.length);
    const full = `[${line.tag}] ${line.text}`;
    visible.push({ tag: line.tag, full: full.slice(0, shown), done: shown === line.length });
    remaining -= line.length;
  }

  return (
    <div
      className="fixed inset-0 z-[100] bg-term-void font-mono overflow-hidden"
      onClick={() => {
        setTyped(TOTAL_CHARS);
        setPhase((p) => (p === "boot" ? "granted" : p));
      }}
      role="status"
      aria-live="polite"
    >
      <div className={`absolute inset-0 ${phase === "exit" ? "crt-off" : ""}`}>
        <div className="absolute inset-0 opacity-40">
          <MatrixRain />
        </div>

        <div className="relative h-full flex items-center justify-center p-4">
          {phase === "boot" ? (
            <div className="w-full max-w-2xl border border-term-green/40 bg-term-void/90 box-glow crt-on">
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-term-green/30 text-xs">
                <span className="text-term-dim truncate">root@jlibriro-sec:~# ./init_portfolio.sh</span>
                <span className="text-term-green shrink-0 ml-3">0xJL v2.6</span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <BrandLogo size="lg" />
                  <div>
                    <p className="text-xs text-term-dim">System boot sequence</p>
                    <h2
                      className="glitch font-display text-3xl sm:text-4xl leading-none text-term-green text-glow"
                      data-text="JOSHUA LIBRIRO // IT TOUR '26"
                    >
                      JOSHUA LIBRIRO // IT TOUR &apos;26
                    </h2>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm min-h-[176px] border-l-2 border-term-line pl-3">
                  {visible.map((line, idx) => {
                    const tagEnd = line.tag.length + 2;
                    const isOk = line.tag === "OK";
                    return (
                      <div key={idx} className="whitespace-pre-wrap break-words">
                        <span className={isOk ? "text-term-amber text-glow-amber" : "text-term-green"}>
                          {line.full.slice(0, tagEnd)}
                        </span>
                        <span className="text-term-glow/80">{line.full.slice(tagEnd)}</span>
                        {!line.done && <span className="cursor-block text-term-green ml-0.5" />}
                      </div>
                    );
                  })}
                  {typed >= TOTAL_CHARS && (
                    <div className="text-term-green">
                      &gt; <span className="cursor-block" />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 text-xs sm:text-sm text-term-green">
                  <span className="truncate">{asciiBar}</span>
                  <span className="text-glow tabular-nums">{String(progress).padStart(3, "0")}%</span>
                </div>
                <p className="text-[11px] text-term-dim">Press any key to skip</p>
              </div>
            </div>
          ) : (
            <div className="text-center access-flash">
              <div className="flex justify-center mb-6">
                <BrandLogo size="xl" />
              </div>
              <p
                className="glitch font-display text-6xl sm:text-8xl leading-none text-term-green text-glow"
                data-text="ACCESS GRANTED"
              >
                ACCESS GRANTED
              </p>
              <p className="mt-3 text-sm text-term-dim">Welcome, visitor. Loading dossier...</p>
            </div>
          )}
        </div>
      </div>
      <div className="crt-overlay" />
    </div>
  );
}
