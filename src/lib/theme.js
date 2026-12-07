// Light/dark theme helpers. The active theme lives on <html data-theme="...">;
// the inline script in app/layout.js applies the saved choice before first paint.

export const THEME_STORAGE_KEY = "theme";
export const THEME_EVENT = "themechange";

// Runs in <head> before the page paints. Dark is the site's default look.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const getTheme = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function setTheme(theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
  window.setTimeout(() => root.classList.remove("theme-switching"), 400);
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
