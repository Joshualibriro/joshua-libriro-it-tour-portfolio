import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-term-green/25 bg-term-void/90 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" />
          <span className="text-term-glow/80">
            Joshua Libriro / IT Educational Tour Portfolio
          </span>
        </div>
        <p className="text-term-dim">
          Jairosoft, INC + PLDT VITRO, INC, November 25, 2026{" "}
          <span className="text-term-green">[EOF]</span>
        </p>
      </div>
    </footer>
  );
}
