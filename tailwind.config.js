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
          void: "#030603",
          panel: "#07100a",
          line: "#14361f",
          dim: "#2f8f52",
          green: "#3dff7f",
          glow: "#a8ffc8",
          amber: "#ffb347",
          red: "#ff4d6d",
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
