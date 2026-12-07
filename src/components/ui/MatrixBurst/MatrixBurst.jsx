"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ012345789Z:・.\"=*+-<>¦|";
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// One short shower of digital rain that fills its positioned parent, then fades
// out and calls onDone. Transparent, so it sits behind the parent's content.
// Colors come from the theme variables, so it works in light and dark mode.
export default function MatrixBurst({ duration = 1600, fontSize = 14, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const styles = getComputedStyle(document.documentElement);
    const rgb = (name) => styles.getPropertyValue(name).trim().split(/\s+/).join(",");
    const green = rgb("--term-green");
    const head = rgb("--term-head");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${fontSize}px "MS Gothic", "Hiragino Kaku Gothic Pro", monospace`;
    ctx.textBaseline = "top";

    const rows = Math.ceil(height / fontSize);
    // Every column starts just above the top edge, staggered, and falls fast
    // enough to sweep the whole card once within the burst.
    const columns = Array.from({ length: Math.ceil(width / fontSize) }, () => ({
      y: -Math.random() * rows * 0.6,
      speed: (rows * 1.4) / duration + Math.random() * 0.02, // rows per ms
      length: 6 + Math.floor(Math.random() * 14),
      glyphs: Array.from({ length: rows + 30 }, pick),
    }));

    let rafId = 0;
    let start = 0;
    let prev = 0;

    const frame = (t) => {
      if (!start) start = prev = t;
      const elapsed = t - start;
      const dt = t - prev;
      prev = t;

      // Fade in over the first 150 ms, out over the last 500 ms.
      const envelope = Math.min(1, elapsed / 150, (duration - elapsed) / 500);
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = Math.max(0, envelope);

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const lead = Math.floor(col.y);
        for (let k = 0; k < col.length; k++) {
          const row = lead - k;
          if (row < 0 || row > rows) continue;
          if (Math.random() > 0.96) col.glyphs[row] = pick();
          const fade = 1 - k / col.length;
          ctx.fillStyle = k === 0 ? `rgba(${head},0.8)` : `rgba(${green},${0.4 * fade})`;
          ctx.fillText(col.glyphs[row], i * fontSize, row * fontSize);
        }
        col.y += col.speed * dt;
      }

      if (elapsed < duration) rafId = requestAnimationFrame(frame);
      else onDone?.();
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
    // onDone is read once per burst; a new burst remounts this component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, fontSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
