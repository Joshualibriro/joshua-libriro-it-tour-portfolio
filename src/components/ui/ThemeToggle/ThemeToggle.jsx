"use client";

import { useEffect, useId, useState } from "react";
import { flushSync } from "react-dom";
import { getTheme, setTheme, THEME_EVENT } from "@/lib/theme";

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

// Terminal-style switch between dark (phosphor) and light (paper) mode.
// Custom SVG morphs smoothly between a radiating sun and a crescent moon with
// twinkling pixel stars; clicking triggers a CRT phosphor scan-beam across the page.
export default function ThemeToggle({ className = "" }) {
  // null until mounted: the server can't know the saved theme.
  const [theme, setThemeState] = useState(null);
  const [readyToAnimate, setReadyToAnimate] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const maskId = useId();

  useEffect(() => {
    setThemeState(getTheme());
    const raf = requestAnimationFrame(() => setReadyToAnimate(true));
    const onThemeChange = (e) => {
      if (e.detail === "light" || e.detail === "dark") {
        setThemeState(e.detail);
      }
    };
    window.addEventListener(THEME_EVENT, onThemeChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(THEME_EVENT, onThemeChange);
    };
  }, []);

  const next = theme === "light" ? "dark" : "light";
  const isSun = theme === "dark";
  const isMoon = theme === "light";

  const toggle = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTheme(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 }, () => {
      flushSync(() => setThemeState(next));
    });
    setPulseKey((k) => k + 1);
  };

  const motion = readyToAnimate
    ? "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
    : "";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${next} mode` : "Toggle color theme"}
      title={theme ? `Switch to ${next} mode` : undefined}
      className={`group relative w-9 h-9 flex items-center justify-center overflow-hidden text-term-green hover:bg-term-green/10 active:scale-95 transition-[background-color,transform] duration-200 ${className}`}
    >
      {/* Terminal corner brackets (echoing BrandLogo) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5px] group-hover:inset-[3px] transition-all duration-300 ease-out"
      >
        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-term-green/35 group-hover:border-term-green/90 transition-colors" />
        <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-term-green/35 group-hover:border-term-green/90 transition-colors" />
        <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-term-green/35 group-hover:border-term-green/90 transition-colors" />
        <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-term-green/35 group-hover:border-term-green/90 transition-colors" />
      </span>

      {/* Phosphor click ripple (visible in fallback / post-transition) */}
      {pulseKey > 0 && (
        <span
          key={pulseKey}
          aria-hidden="true"
          className="theme-toggle-ring pointer-events-none absolute inset-1 rounded-full border border-term-green/80"
        />
      )}

      <span
        className={`theme-toggle-icon relative flex items-center justify-center w-5 h-5 ${
          theme ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="theme-toggle-svg w-5 h-5 overflow-visible"
        >
          <defs>
            <mask id={maskId}>
              <rect x="-4" y="-4" width="32" height="32" fill="white" />
              <circle
                cx="12"
                cy="12"
                r="6"
                fill="black"
                className={motion}
                style={{
                  transformOrigin: "12px 12px",
                  transform: isMoon
                    ? "translate(4.2px, -3.6px) scale(1)"
                    : "translate(12px, -12px) scale(0.2)",
                }}
              />
            </mask>
          </defs>

          {/* Central sun disc / carved crescent moon */}
          <circle
            cx="12"
            cy="12"
            r="7"
            fill="currentColor"
            mask={`url(#${maskId})`}
            className={motion}
            style={{
              transformOrigin: "12px 12px",
              transform: isMoon ? "scale(1)" : "scale(0.6)",
            }}
          />

          {/* Radiating sun rays */}
          <g
            className={readyToAnimate ? "transition-transform duration-500 ease-out group-hover:rotate-45" : ""}
            style={{ transformOrigin: "12px 12px" }}
          >
            <g
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              className={motion}
              style={{
                transformOrigin: "12px 12px",
                transform: isSun ? "rotate(0deg) scale(1)" : "rotate(55deg) scale(0.25)",
                opacity: isSun ? 1 : 0,
              }}
            >
              {RAY_ANGLES.map((deg) => (
                <line
                  key={deg}
                  x1="12"
                  y1="2.4"
                  x2="12"
                  y2="5.2"
                  transform={`rotate(${deg} 12 12)`}
                />
              ))}
            </g>
          </g>

          {/* Twinkling pixel stars for moon state */}
          <g
            className={motion}
            style={{
              transformOrigin: "18px 7px",
              transform: isMoon ? "scale(1) rotate(0deg)" : "scale(0) rotate(-45deg)",
              opacity: isMoon ? 1 : 0,
              transitionDelay: isMoon && readyToAnimate ? "100ms" : "0ms",
            }}
          >
            <path d="M17.5 3.6V6.8M15.9 5.2H19.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            <rect x="19" y="9.2" width="1.7" height="1.7" fill="currentColor" />
          </g>
        </svg>
      </span>
    </button>
  );
}
