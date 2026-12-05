"use client";

import { useEffect, useRef } from "react";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}[]$#JL";

// Canvas "digital rain". Draws one static frame when reduced motion is requested.
export default function MatrixRain({ className = "", fontSize = 16, speed = 55 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let drops = [];
    let width = 0;
    let height = 0;
    let rafId = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -(height / fontSize)));
      ctx.fillStyle = "#030603";
      ctx.fillRect(0, 0, width, height);
    };

    const draw = () => {
      ctx.fillStyle = "rgba(3, 6, 3, 0.09)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fontSize;
        if (y > 0) {
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          // Bright head, green trail is produced by the fade fill above.
          ctx.fillStyle = Math.random() > 0.96 ? "#e6ffee" : "#3dff7f";
          ctx.fillText(char, i * fontSize, y);
        }
        if (y > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const loop = (t) => {
      if (t - last > frameMs) {
        draw();
        last = t;
      }
      rafId = requestAnimationFrame(loop);
    };

    // With reduced motion the rain still falls, just three times slower.
    const frameMs = reduceMotion ? speed * 3 : speed;

    resize();
    rafId = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [fontSize, speed]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
