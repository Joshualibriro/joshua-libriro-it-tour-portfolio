"use client";

import { useEffect, useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import TerminalWindow from "@/components/ui/TerminalWindow/TerminalWindow";

const HEADLINE = "Documenting real-world IT industry immersion";

const SPECS = [
  ["user", "Joshua Libriro"],
  ["course", "BS Information Technology"],
  ["host", "Davao City, PH"],
  ["companies", "2"],
  ["tour_days", "1"],
  ["certs", "1"],
  ["date", "2026-11-25"],
];

function useTypewriter(text, ready, speed = 38, startDelay = 250) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(id);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, ready, speed, startDelay]);
  return { shown: text.slice(0, count), done: count >= text.length };
}

// Hero / overview: a typed headline next to a neofetch-style profile readout.
export default function HeroSection({ onNavigate, ready = true }) {
  const { shown, done } = useTypewriter(HEADLINE, ready);

  return (
    <section id="hero" className="scroll-mt-24">
      <TerminalWindow title="jlibriro@tour26: ~/dossier" status="● live">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm text-term-dim">
              <span className="text-term-green">$</span> cat README.md
            </p>

            <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] text-term-green text-glow min-h-[2.9em] sm:min-h-[2.9em]">
              <span className="sr-only">{HEADLINE}</span>
              <span aria-hidden="true">
                {shown}
                <span className={`cursor-block ml-1 ${done ? "" : "!animate-none"}`} />
              </span>
            </h1>

            <p className="text-term-glow/80 text-sm sm:text-base leading-relaxed max-w-[62ch]">
              A digital portfolio by <span className="text-term-green">Joshua Libriro</span> with
              technical reflections, a verified certificate, and photos from our educational
              visits to <span className="text-term-green">Jairosoft, INC</span> and{" "}
              <span className="text-term-amber">PLDT VITRO, INC</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate("journal")}
                className="px-4 py-2 bg-term-green text-term-void font-semibold text-sm hover:bg-term-glow transition-colors"
              >
                [ Read the journal ]
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="px-4 py-2 border border-term-green/50 text-term-green text-sm hover:bg-term-green/10 transition-colors"
              >
                [ About me ]
              </button>
            </div>
          </div>

          {/* neofetch-style readout */}
          <div className="lg:col-span-5">
            <p className="text-sm text-term-dim mb-3">
              <span className="text-term-green">$</span> neofetch
            </p>
            <div className="flex gap-5 items-start border border-term-line bg-term-void/70 p-4">
              <BrandLogo size="xl" />
              <dl className="text-xs sm:text-sm space-y-1 min-w-0">
                <div className="text-term-green text-glow pb-1 mb-1 border-b border-term-line">
                  joshua@it-tour-26
                </div>
                {SPECS.map(([key, value]) => (
                  <div key={key} className="flex gap-2">
                    <dt className="text-term-amber shrink-0">{key}:</dt>
                    <dd className="text-term-glow/85 truncate">{value}</dd>
                  </div>
                ))}
                <div className="flex gap-1 pt-2" aria-hidden="true">
                  {["#3dff7f", "#2f8f52", "#14361f", "#ffb347", "#ff4d6d", "#a8ffc8"].map((c) => (
                    <span key={c} className="w-4 h-3" style={{ background: c }} />
                  ))}
                </div>
              </dl>
            </div>
          </div>
        </div>
      </TerminalWindow>
    </section>
  );
}
