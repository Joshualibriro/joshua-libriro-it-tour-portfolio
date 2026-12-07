"use client";

import { useEffect, useRef } from "react";
import { CANVAS_COLORS, getTheme, THEME_EVENT } from "@/lib/theme";

const GLYPHS = "01アイウエオカキクケコ<>/{}[]#$JL";
const LIFE_MS = 750;
const MAX_PARTICLES = 220;

// Glowing glyph trail that follows the mouse (laptop/PC) and fingers (phone/tablet).
// A tap or click also fires a small burst. The canvas never blocks clicks or scrolling.
// Colours follow the site theme (dark green, no glow, in light mode).
export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const particles = [];
    const path = []; // recent points for the glowing line
    let rafId = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let last = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x, y, count, spread) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        particles.push({
          x: x + (Math.random() - 0.5) * spread,
          y: y + (Math.random() - 0.5) * spread,
          vx: (Math.random() - 0.5) * (spread / 20),
          vy: Math.random() * 0.6 + 0.2,
          char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          size: 10 + 2 * Math.floor(Math.random() * 5), // 10-18px in steps, so few font changes
          born: performance.now(),
          amber: Math.random() > 0.88,
        });
      }
      start();
    };

    const move = (x, y) => {
      const now = performance.now();
      path.push({ x, y, t: now });
      if (last) {
        // Fill gaps on fast moves so the trail stays continuous
        const dist = Math.hypot(x - last.x, y - last.y);
        const steps = Math.min(Math.floor(dist / 14), 6);
        for (let s = 1; s <= steps; s++) {
          const k = s / (steps + 1);
          spawn(last.x + (x - last.x) * k, last.y + (y - last.y) * k, 1, 6);
        }
      }
      spawn(x, y, 1, 6);
      last = { x, y };
    };

    const draw = () => {
      const now = performance.now();
      const c = CANVAS_COLORS[getTheme()];
      ctx.clearRect(0, 0, width, height);

      // Glowing line through the most recent points
      while (path.length && now - path[0].t > 260) path.shift();
      if (path.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowColor = `rgb(${c.green})`;
        ctx.shadowBlur = c.glow ? 10 : 0;
        for (let i = 1; i < path.length; i++) {
          const age = (now - path[i].t) / 260;
          ctx.strokeStyle = `rgba(${c.green},${(1 - age) * 0.7})`;
          ctx.lineWidth = (1 - age) * 3 + 0.5;
          ctx.beginPath();
          ctx.moveTo(path[i - 1].x, path[i - 1].y);
          ctx.lineTo(path[i].x, path[i].y);
          ctx.stroke();
        }
      }

      // Glyph particles. No shadowBlur here: with up to 220 particles, a blur
      // per glyph was the main cost of the trail. The font is set only on change.
      ctx.shadowBlur = 0;
      let font = "";
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const age = (now - p.born) / LIFE_MS;
        if (age >= 1) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (Math.random() > 0.9) p.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const color = p.amber ? c.amber : c.green;
        const nextFont = `${p.size}px monospace`;
        if (nextFont !== font) ctx.font = font = nextFont;
        ctx.fillStyle = age < 0.12 ? `rgb(${c.flash})` : `rgba(${color},${1 - age})`;
        ctx.fillText(p.char, p.x, p.y);
      }
      ctx.shadowBlur = 0;

      if (particles.length || path.length) {
        rafId = requestAnimationFrame(draw);
      } else {
        running = false;
        last = null;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(draw);
    };

    // Mouse and pen
    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return; // handled by touch events below
      move(e.clientX, e.clientY);
    };
    const onPointerDown = (e) => {
      if (e.pointerType === "touch") return;
      spawn(e.clientX, e.clientY, 14, 60);
    };
    const onPointerLeave = () => {
      last = null;
    };

    // Touch: touchmove keeps firing while the page scrolls, unlike pointermove
    const onTouchStart = (e) => {
      for (const t of e.changedTouches) {
        last = null;
        spawn(t.clientX, t.clientY, 14, 60);
        last = { x: t.clientX, y: t.clientY };
      }
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (t) move(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      last = null;
    };

    const onThemeChange = () => {
      if (running) {
        cancelAnimationFrame(rafId);
        draw();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener(THEME_EVENT, onThemeChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener(THEME_EVENT, onThemeChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[110]"
    />
  );
}
