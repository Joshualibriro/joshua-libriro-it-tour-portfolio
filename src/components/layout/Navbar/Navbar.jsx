import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import ThemeToggle from "@/components/ui/ThemeToggle/ThemeToggle";
import { NAV_ITEMS, PAGE_IDS } from "@/data/navigation";

// Sticky navigation: logo + name on the left; theme switch and menu button on
// the right, on every screen size. The menu drops down below the bar; the
// current page is marked with a ">" caret.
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
    <header className="sticky top-0 z-50 bg-term-void/90 border-b border-term-green/15">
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

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Menu Button */}
          <button
            onClick={onToggleMobileMenu}
            className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] text-term-green"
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
      </div>

      {/* Dropdown Menu (kept to the page width on wide screens) */}
      {mobileMenuOpen && (
        <nav
          className="max-w-6xl mx-auto border-t border-term-green/15 px-4 sm:px-6 py-2 menu-drop"
          aria-label="Main"
        >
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
