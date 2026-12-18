
import { useState, useEffect } from "react";

const logoWordmark = new URL(
  "./maison-oceane-logo.webp",
  import.meta.url
).href;

export type Page = "home" | "services" | "shop";

interface NavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onOpenBag?: () => void;
}

const navItems: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "Services", page: "services" },
  { label: "Shop", page: "shop" },
];

function BagIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export default function Nav({
  currentPage,
  onNavigate,
  onOpenBag,
}: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56);

    fn();
    window.addEventListener("scroll", fn, { passive: true });

    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-chocolate text-champagne transition-shadow duration-500"
      style={{
        boxShadow: scrolled
          ? "0 4px 20px rgba(0,0,0,0.12)"
          : "none",
        borderBottom: "1px solid rgba(228,201,177,0.15)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-14 h-[68px] flex items-center justify-between relative">

        {/* Desktop navigation */}

        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navItems.map(({ label, page }) => (
            <button
              key={page}
              type="button"
              onClick={() => handleNav(page)}
              aria-current={
                currentPage === page ? "page" : undefined
              }
              className={`nav-link text-[10.5px] tracking-[0.20em] uppercase transition-colors duration-200 ${
                currentPage === page
                  ? "text-ivory font-semibold"
                  : "text-champagne font-medium hover:text-ivory"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Official Maison Océane logo */}

        <button
          type="button"
          onClick={() => handleNav("home")}
          className="absolute left-1/2 -translate-x-1/2 w-[220px] lg:w-[270px] h-[64px] flex items-center justify-center overflow-hidden"
          aria-label="Maison Océane — home"
        >
          <img
            src={logoWordmark}
            alt="Maison Océane — Hair, Beauty and Tools"
            className="w-full max-w-none h-auto shrink-0"
          />
        </button>

        {/* Desktop actions */}

        <div className="hidden lg:flex items-center gap-6 ml-auto">

          {onOpenBag && (
            <button
              type="button"
              onClick={onOpenBag}
              className="text-champagne hover:text-ivory transition-colors"
              aria-label="Open shopping bag"
            >
              <BagIcon />
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav("services")}
            className="bg-champagne text-chocolate hover:bg-ivory transition-colors duration-300 px-6 py-3 text-[10px] tracking-[0.20em] uppercase font-semibold"
          >
            Book Now
          </button>
        </div>

        {/* Mobile menu button */}

        <button
          type="button"
          className="lg:hidden flex flex-col gap-[5px] ml-auto p-2"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <span
            className={`block w-5 h-px bg-champagne transition-all duration-300 origin-center ${
              mobileOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-champagne transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-champagne transition-all duration-300 origin-center ${
              mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile navigation */}

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-chocolate border-t border-champagne/20"
        >
          <div className="px-8 py-8 flex flex-col gap-5">

            {navItems.map(({ label, page }) => (
              <button
                key={page}
                type="button"
                onClick={() => handleNav(page)}
                aria-current={
                  currentPage === page ? "page" : undefined
                }
                className="font-display text-2xl text-champagne hover:text-ivory text-left transition-colors"
              >
                {label}
              </button>
            ))}

            {onOpenBag && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBag();
                }}
                className="flex items-center gap-3 text-champagne text-sm"
              >
                <BagIcon />
                Shopping Bag
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav("services")}
              className="bg-champagne text-chocolate py-4 mt-3 text-[10px] tracking-[0.20em] uppercase font-semibold"
            >
              Book Your Experience
            </button>

            <p className="text-champagne/80 text-xs italic text-center mt-2">
              Rooted in Grace, Made for You.
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}


    
