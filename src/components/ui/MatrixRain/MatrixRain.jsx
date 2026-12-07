"use client";

import { useEffect, useRef } from "react";
import { CANVAS_COLORS, getTheme, THEME_EVENT } from "@/lib/theme";

// Half-width katakana, digits and a few Latin glyphs, like the film's code.
const GLYPHS = "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ012345789Z:・.\"=*+-<>¦|";
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Canvas digital rain. Each column falls at its own speed with a white-hot
// leading glyph; trail glyphs fade to deep green and occasionally mutate in place.
// Colours follow the site theme (pale paper with dark green code in light mode),
// unless `theme` pins one, as the intro screen does.
export default function MatrixRain({ className = "", fontSize = 16, speed = 55, theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let columns = [];
    let width = 0;
    let height = 0;
    let rows = 0;
    let rafId = 0;
    let last = 0;

    const newColumn = (startAbove) => ({
      y: startAbove ? -Math.random() * rows : Math.random() * rows,
      speed: 0.35 + Math.random() * 0.75,
      length: 8 + Math.floor(Math.random() * 22),
      glyphs: Array.from({ length: rows + 40 }, pick),
    });

    const resize = () => {
      // Full-screen ambient rain: drawing at 1x is far cheaper on high-DPI
      // screens (a quarter of the pixels at 2x) and looks the same behind content.
      const dpr = 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      // The film's code is mirrored. Flip the whole canvas once here instead of
      // flipping every glyph: column order is random, so the result is the same.
      ctx.setTransform(-dpr, 0, 0, dpr, width * dpr, 0);
      rows = Math.ceil(height / fontSize);
      const count = Math.ceil(width / fontSize);
      columns = Array.from({ length: count }, () => newColumn(false));
    };

    const draw = (advance = true) => {
      const c = CANVAS_COLORS[theme || getTheme()];
      ctx.fillStyle = `rgb(${c.bg})`;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "MS Gothic", "Hiragino Kaku Gothic Pro", monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const head = Math.floor(col.y);
        const x = i * fontSize;

        for (let k = 0; k < col.length; k++) {
          const row = head - k;
          if (row < 0 || row > rows) continue;
          if (advance && Math.random() > 0.985) col.glyphs[row] = pick();
          const glyph = col.glyphs[row];
          const fade = 1 - k / col.length;

          if (k === 0) {
            // Leading glyph: a faint green copy just behind it stands in for a
            // glow, instead of shadowBlur (which is slow on canvas).
            ctx.fillStyle = `rgba(${c.green},0.35)`;
            ctx.fillText(glyph, x - 1, row * fontSize - 1);
            ctx.fillStyle = `rgb(${c.head})`;
          } else {
            ctx.fillStyle = k < 3 ? `rgba(${c.near},${fade})` : c.trail(fade);
          }
          ctx.fillText(glyph, x, row * fontSize);
        }

        if (advance) {
          col.y += col.speed;
          if (head - col.length > rows) columns[i] = newColumn(true);
        }
      }
    };

    // With reduced motion the rain still falls, just three times slower.
    const frameMs = reduceMotion ? speed * 3 : speed;

    const loop = (t) => {
      if (t - last > frameMs) {
        draw(true);
        last = t;
      }
      rafId = requestAnimationFrame(loop);
    };

    // Rebuilding the columns on every resize event is costly (and phones fire
    // one each time the address bar shows or hides), so wait until it settles.
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    // Repaint synchronously on theme change so View Transitions captures the new palette.
    const onThemeChange = () => {
      if (!theme) draw(false);
    };

    resize();
    rafId = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    window.addEventListener(THEME_EVENT, onThemeChange);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(THEME_EVENT, onThemeChange);
    };
  }, [fontSize, speed, theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
