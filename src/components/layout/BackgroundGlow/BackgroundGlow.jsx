import MatrixRain from "@/components/ui/MatrixRain/MatrixRain";

// Fixed positions/timings so server and client render the same markup.
const FRAGMENTS = [
  { text: "0x4A4C", left: "4%", duration: 22, delay: 0 },
  { text: "ssh jlibriro@tour26", left: "14%", duration: 30, delay: 6 },
  { text: "PING vitro.ph 12ms", left: "27%", duration: 26, delay: 12 },
  { text: "[OK] auth", left: "39%", duration: 20, delay: 3 },
  { text: "git push origin main", left: "52%", duration: 34, delay: 9 },
  { text: "0xDEADBEEF", left: "63%", duration: 24, delay: 15 },
  { text: "rack 07: 42U online", left: "74%", duration: 28, delay: 1 },
  { text: "sha256:9f2c…a1", left: "85%", duration: 25, delay: 18 },
  { text: "npm run build", left: "93%", duration: 31, delay: 4 },
];

// Site backdrop: digital rain, a drifting dot grid, a sweeping scan beam,
// floating command fragments, pulsing glow spots, and the CRT overlay.
export default function BackgroundGlow() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.2]">
          <MatrixRain fontSize={18} speed={70} />
        </div>

        <div
          className="absolute inset-0 opacity-40 bg-grid-drift"
          style={{
            backgroundImage: "radial-gradient(rgba(61,255,127,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="bg-pulse absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-term-green/10 blur-3xl" />
        <div
          className="bg-pulse absolute top-1/2 -right-40 w-[30rem] h-[30rem] rounded-full bg-term-amber/[0.07] blur-3xl"
          style={{ animationDelay: "3s" }}
        />

        <div className="bg-beam" />

        {FRAGMENTS.map((f) => (
          <span
            key={f.text}
            className="bg-float text-[11px] text-term-green/35"
            style={{ left: f.left, animationDuration: `${f.duration}s`, animationDelay: `-${f.delay}s` }}
          >
            {f.text}
          </span>
        ))}
      </div>
      <div className="crt-overlay" aria-hidden="true" />
    </>
  );
}
