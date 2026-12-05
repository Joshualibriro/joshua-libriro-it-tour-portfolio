// Hacker-style "JL" mark: spinning targeting rings with an orbiting blip,
// lock-on corner brackets, a monogram that re-draws itself, a blinking cursor,
// a scan bar, and a periodic RGB-split glitch that speeds up on hover.
const SIZES = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-14 h-14",
  xl: "w-24 h-24",
};

const J_PATH = "M30 18V40H17V33";
const L_PATH = "M36 18V40H47";

export default function BrandLogo({ size = "md", animated = true }) {
  const a = (cls) => (animated ? cls : undefined);

  return (
    <div className={`brand-logo relative flex items-center justify-center ${SIZES[size] ?? SIZES.md} shrink-0`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_0_8px_rgba(61,255,127,0.45)]"
        role="img"
        aria-label="JL logo"
      >
        {/* Spinning targeting rings + orbiting blip */}
        <g className={a("logo-ring")}>
          <circle cx="32" cy="32" r="29" stroke="#2f8f52" strokeWidth="1.2" strokeDasharray="5 7" />
          <rect x="30.5" y="1.5" width="3" height="3" fill="#3dff7f" />
        </g>
        <circle
          className={a("logo-ring-rev")}
          cx="32"
          cy="32"
          r="31.5"
          stroke="#3dff7f"
          strokeOpacity="0.5"
          strokeWidth="0.8"
          strokeDasharray="1 9"
        />

        {/* Screen */}
        <rect x="8" y="8" width="48" height="48" fill="#030603" stroke="#14361f" strokeWidth="1" />

        {/* Corner brackets */}
        <path
          className={a("logo-brackets")}
          d="M4 16V4H16M48 4H60V16M60 48V60H48M16 60H4V48"
          stroke="#3dff7f"
          strokeWidth="2.5"
          strokeLinecap="square"
        />

        {/* Prompt chevron */}
        <path d="M13 12L16 14.5L13 17" stroke="#2f8f52" strokeWidth="1.6" strokeLinecap="square" />

        {/* RGB split layers (visible only during glitch frames) */}
        <g className={a("logo-split-r")} opacity="0" stroke="#ff2d55" strokeWidth="4" strokeLinecap="square">
          <path d={J_PATH} />
          <path d={L_PATH} />
        </g>
        <g className={a("logo-split-c")} opacity="0" stroke="#00e5ff" strokeWidth="4" strokeLinecap="square">
          <path d={J_PATH} />
          <path d={L_PATH} />
        </g>

        {/* Monogram */}
        <g className={a("logo-core logo-draw")} stroke="#3dff7f" strokeWidth="4" strokeLinecap="square">
          <path d={J_PATH} />
          <path d={L_PATH} />
        </g>

        {/* Block cursor */}
        <rect className={a("logo-cursor")} x="42" y="45" width="6" height="4" fill="#a8ffc8" />

        {/* Scan bar */}
        {animated && (
          <rect className="logo-scan" x="8" y="9" width="48" height="2" fill="#3dff7f" opacity="0.5" />
        )}
      </svg>
    </div>
  );
}
