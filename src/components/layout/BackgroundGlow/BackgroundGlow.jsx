import MatrixRain from "@/components/ui/MatrixRain/MatrixRain";

// Site backdrop: full-screen digital rain behind everything, faded toward the
// centre so the content stays readable, plus the CRT overlay. Uses the theme
// colours, so it is black with green code in dark mode and pale in light mode.
export default function BackgroundGlow() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden bg-term-void" aria-hidden="true">
        <div className="absolute inset-0 rain-layer">
          <MatrixRain fontSize={18} speed={60} />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 45%, rgb(var(--term-void) / 0.55) 0%, rgb(var(--term-void) / 0.15) 70%, rgb(var(--term-void) / 0) 100%)",
          }}
        />
      </div>
      <div className="crt-overlay" aria-hidden="true" />
    </>
  );
}
