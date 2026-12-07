"use client";

import { useEffect, useRef } from "react";

// Half-width katakana, digits and a few Latin glyphs, like the film's code.
const GLYPHS = "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ012345789Z:・.\"=*+-<>¦|";
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Canvas digital rain. Each column falls at its own speed with a white-hot
// leading glyph; trail glyphs fade to deep green and occasionally mutate in place.
export default function MatrixRain({ className = "", fontSize = 16, speed = 55 }) {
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

    const draw = () => {
      ctx.fillStyle = "#000";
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
          if (Math.random() > 0.985) col.glyphs[row] = pick();
          const glyph = col.glyphs[row];
          const fade = 1 - k / col.length;

          if (k === 0) {
            // Leading glyph: a faint green copy just behind it stands in for a
            // glow, instead of shadowBlur (which is slow on canvas).
            ctx.fillStyle = "rgba(0,255,65,0.35)";
            ctx.fillText(glyph, x - 1, row * fontSize - 1);
            ctx.fillStyle = "#f2fff4";
          } else {
            ctx.fillStyle =
              k < 3 ? `rgba(160,255,180,${fade})` : `rgba(0,${Math.round(143 + 112 * fade)},${Math.round(17 + 48 * fade)},${fade})`;
          }
          ctx.fillText(glyph, x, row * fontSize);
        }

        col.y += col.speed;
        if (head - col.length > rows) columns[i] = newColumn(true);
      }
    };

    // With reduced motion the rain still falls, just three times slower.
    const frameMs = reduceMotion ? speed * 3 : speed;

    const loop = (t) => {
      if (t - last > frameMs) {
        draw();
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

    resize();
    rafId = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [fontSize, speed]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
