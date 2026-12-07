import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import { NAV_ITEMS, PAGE_IDS } from "@/data/navigation";

// Sticky navigation: logo + name on the left, plain links on the right.
// The current page is marked with a glowing underline and a ">" caret.
export default function Navbar({
  activePage,
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}) {
  const isActive = (id) =>
    PAGE_IDS.includes(id) ? activePage === id : activePage === "tour" && activeSection === id;

  return (
    <header className="sticky top-0 z-50 bg-term-void/75 backdrop-blur-md border-b border-term-green/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate("hero")}
          className="flex items-center gap-3"
          aria-label="Joshua Libriro, back to top"
        >
          <BrandLogo size="sm" />
          <span className="font-display text-2xl leading-none text-term-green text-glow">
            Joshua Libriro
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? "page" : undefined}
                className={`group relative py-1 text-sm transition-colors ${
                  active ? "text-term-green" : "text-term-glow/55 hover:text-term-glow"
                }`}
              >
                <span
                  className={`absolute -left-3 transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                >
                  &gt;
                </span>
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[1px] h-px bg-term-green shadow-[0_0_8px_#00ff41] origin-left transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] text-term-green"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`block h-px w-5 bg-current transition-transform duration-200 ${
              mobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-current transition-opacity duration-200 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-current transition-transform duration-200 ${
              mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-term-green/15 px-4 py-2 menu-drop" aria-label="Main">
          {NAV_ITEMS.map((item, i) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? "page" : undefined}
                style={{ animationDelay: `${i * 35}ms` }}
                className={`menu-item group w-full text-left py-3 text-sm border-b border-term-line/60 last:border-b-0 transition-colors duration-200 ${
                  active ? "text-term-green" : "text-term-glow/60 hover:text-term-glow"
                }`}
              >
                <span className="inline-flex items-center transition-transform duration-200 ease-out group-hover:translate-x-1">
                  <span
                    aria-hidden="true"
                    className={`mr-2 transition-opacity duration-200 ${
                      active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                    }`}
                  >
                    &gt;
                  </span>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
