/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        term: {
          // Channels live in globals.css so light/dark can swap them.
          void: "rgb(var(--term-void) / <alpha-value>)",
          panel: "rgb(var(--term-panel) / <alpha-value>)",
          line: "rgb(var(--term-line) / <alpha-value>)",
          dim: "rgb(var(--term-dim) / <alpha-value>)",
          green: "rgb(var(--term-green) / <alpha-value>)",
          glow: "rgb(var(--term-glow) / <alpha-value>)",
          amber: "rgb(var(--term-amber) / <alpha-value>)",
          red: "rgb(var(--term-red) / <alpha-value>)",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
