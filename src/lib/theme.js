// Light/dark theme helpers. The active theme lives on <html data-theme="...">;
// the inline script in app/layout.js applies the saved choice before first paint.

export const THEME_STORAGE_KEY = "theme";
export const THEME_EVENT = "themechange";

// Runs in <head> before the page paints. Dark is the site's default look.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const getTheme = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
}

let activeBeam = null;
let activeSwitchTimer = 0;

function clearBeam(target) {
  if (target) {
    target.remove();
    if (activeBeam === target) activeBeam = null;
    return;
  }
  if (activeBeam) {
    activeBeam.remove();
    activeBeam = null;
  }
}

// Switch theme. In browsers with View Transitions (and motion allowed), a CRT
// phosphor scan-beam sweeps across the viewport to reveal the new palette while
// the toggle icon morphs in sync. Otherwise the palette cross-fades with a scan
// sweep, or switches immediately when reduced motion is preferred.
export function setTheme(theme, _origin, onApply) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  clearBeam();
  window.clearTimeout(activeSwitchTimer);

  if (reduceMotion) {
    applyTheme(theme);
    onApply?.();
    return;
  }

  const direction = theme === "dark" ? "down" : "up";

  if (document.startViewTransition) {
    root.dataset.themeVt = "1";

    const beam = document.createElement("div");
    beam.className = "theme-sweep-beam";
    beam.dataset.direction = direction;
    beam.setAttribute("aria-hidden", "true");

    let transition;
    try {
      transition = document.startViewTransition(() => {
        applyTheme(theme);
        onApply?.();
        document.body.appendChild(beam);
        activeBeam = beam;
      });
    } catch {
      delete root.dataset.themeVt;
      clearBeam(beam);
      applyTheme(theme);
      onApply?.();
      return;
    }

    const duration = 580;
    const sweepEasing = "cubic-bezier(0.4, 0, 0.2, 1)";

    transition.ready
      .then(() => {
        const vh = window.innerHeight;
        const goingDown = direction === "down";

        root.animate(
          {
            clipPath: goingDown
              ? ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]
              : ["inset(100% 0 0 0)", "inset(0% 0 0 0)"],
            filter: goingDown
              ? ["brightness(1.22) contrast(1.06)", "brightness(1) contrast(1)"]
              : ["brightness(1.14)", "brightness(1)"],
          },
          { duration, easing: sweepEasing, fill: "both", pseudoElement: "::view-transition-new(root)" }
        );

        root.animate(
          { filter: ["brightness(1)", "brightness(0.78)"] },
          { duration, easing: sweepEasing, fill: "both", pseudoElement: "::view-transition-old(root)" }
        );

        const fromY = goingDown ? -65 : vh - 31;
        const toY = goingDown ? vh - 65 : -31;

        root.animate(
          { transform: [`translateY(${fromY}px)`, `translateY(${toY}px)`] },
          { duration, easing: sweepEasing, fill: "both", pseudoElement: "::view-transition-new(theme-sweep)" }
        );

        root.animate(
          { opacity: [0, 1, 1, 0], offset: [0, 0.08, 0.86, 1] },
          { duration, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(theme-sweep)" }
        );

        try {
          root.animate(
            {
              transform: ["rotate(0deg) scale(1)", "rotate(90deg) scale(0.25)"],
              opacity: [1, 0],
            },
            {
              duration: 300,
              easing: "cubic-bezier(0.4, 0, 1, 1)",
              fill: "both",
              pseudoElement: "::view-transition-old(theme-icon)",
            }
          );
          root.animate(
            {
              transform: ["rotate(-90deg) scale(0.25)", "rotate(0deg) scale(1)"],
              opacity: [0, 1],
            },
            {
              duration: 440,
              delay: 80,
              easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              fill: "both",
              pseudoElement: "::view-transition-new(theme-icon)",
            }
          );
        } catch {
          // Icon pseudo-elements are optional if the toggle is not mounted.
        }
      })
      .catch(() => {
        clearBeam(beam);
        delete root.dataset.themeVt;
      });

    transition.finished
      .catch(() => {})
      .finally(() => {
        clearBeam(beam);
        delete root.dataset.themeVt;
      });

    return;
  }

  // Fallback for browsers without View Transitions
  root.classList.add("theme-switching");
  applyTheme(theme);
  onApply?.();

  const beam = document.createElement("div");
  beam.className = "theme-sweep-beam theme-sweep-fallback";
  beam.dataset.direction = direction;
  beam.setAttribute("aria-hidden", "true");
  document.body.appendChild(beam);
  activeBeam = beam;

  activeSwitchTimer = window.setTimeout(() => {
    root.classList.remove("theme-switching");
    clearBeam(beam);
  }, 520);
}

// Colors for the canvas effects (matrix rain, cursor trail), as "R,G,B" strings.
export const CANVAS_COLORS = {
  dark: {
    bg: "0,0,0",
    head: "242,255,244",
    near: "160,255,180",
    green: "0,255,65",
    amber: "228,255,233",
    flash: "230,255,238",
    glow: 8,
    // trail glyph color at fade 0..1
    trail: (fade) => `rgba(0,${Math.round(143 + 112 * fade)},${Math.round(17 + 48 * fade)},${fade})`,
  },
  light: {
    bg: "240,246,238",
    head: "6,30,14",
    near: "20,80,40",
    green: "0,122,42",
    amber: "6,30,14",
    flash: "0,90,30",
    glow: 0,
    trail: (fade) => `rgba(${Math.round(110 - 110 * fade)},${Math.round(170 - 48 * fade)},${Math.round(120 - 78 * fade)},${fade})`,
  },
};
