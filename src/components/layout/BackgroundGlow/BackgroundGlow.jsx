import MatrixRain from "@/components/ui/MatrixRain/MatrixRain";

// Site backdrop: full-screen digital rain behind everything, darkened toward
// the centre so the content stays readable, plus the CRT overlay.
export default function BackgroundGlow() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden bg-black" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.45]">
          <MatrixRain fontSize={18} speed={60} />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>
      <div className="crt-overlay" aria-hidden="true" />
    </>
  );
}
