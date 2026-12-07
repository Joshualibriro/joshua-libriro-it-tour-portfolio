"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getTheme, setTheme } from "@/lib/theme";

// Terminal-style switch between dark (phosphor) and light (paper) mode.
export default function ThemeToggle({ className = "" }) {
  // null until mounted: the server can't know the saved theme.
  const [theme, setThemeState] = useState(null);

  useEffect(() => setThemeState(getTheme()), []);

  const next = theme === "light" ? "dark" : "light";
  const toggle = () => {
    setTheme(next);
    setThemeState(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${next} mode` : "Toggle color theme"}
      title={theme ? `Switch to ${next} mode` : undefined}
      className={`w-9 h-9 flex items-center justify-center border border-term-green/30 text-term-green hover:border-term-green hover:bg-term-green/10 transition-colors ${className}`}
    >
      {theme === "light" ? (
        <Moon size={16} aria-hidden="true" />
      ) : (
        <Sun size={16} aria-hidden="true" className={theme ? "" : "opacity-0"} />
      )}
    </button>
  );
}
