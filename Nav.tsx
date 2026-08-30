import { useState, useEffect } from "react";
import { logoWordmark } from "@/lib/images";

export type Page = "home" | "services" | "shop";

interface NavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

function BagIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export default function Nav({ currentPage, onNavigate }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(245,242,238,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid #E0D9D0" : "1px solid transparent",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 h-[68px] flex items-center justify-between relative">

        {/* Left nav */}
        <nav className="hidden md:flex items-center gap-9">
          {(["Home", "Services", "Shop"] as const).map((label) => {
            const page: Page = label === "Services" ? "services" : label === "Shop" ? "shop" : "home";
            const active = currentPage === page;
            return (
              <button
                key={label}
                onClick={() => handleNav(page)}
                className={`nav-link text-[10.5px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 ${active ? "text-[#524738]" : "text-[#9A8F85] hover:text-[#524738]"}`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Logo — absolute centre */}
        <button
          onClick={() => handleNav("home")}
          className="absolute left-1/2 -translate-x-1/2 flex items-center"
          aria-label="Maison Océane — home"
        >
          <img
            src={logoWordmark}
            alt="Maison Océane"
            className="h-8 w-auto"
            style={{ mixBlendMode: "multiply" }}
          />
        </button>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-6">
          <button
            className="text-[#524738] hover:text-[#1E1915] transition-colors"
            aria-label="Shopping bag"
          >
            <BagIcon />
          </button>
          <button
            onClick={() => handleNav("services")}
            className="btn-taupe px-6 py-2.5 text-[10px] tracking-[0.24em] uppercase font-medium"
          >
            <span>Book Now</span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] ml-auto"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-[#1E1915] transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-5 h-px bg-[#1E1915] transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-[#1E1915] transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-72 border-t border-[#E0D9D0]" : "max-h-0"}`}
        style={{ background: "rgba(245,242,238,0.99)", backdropFilter: "blur(10px)" }}
      >
        <div className="px-8 py-8 flex flex-col gap-5">
          {(["Home", "Services", "Shop"] as const).map((label) => {
            const p: Page = label === "Services" ? "services" : label === "Shop" ? "shop" : "home";
            return (
              <button key={label} onClick={() => handleNav(p)} className="font-display text-2xl font-medium text-[#1E1915] text-left">
                {label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav("services")}
            className="btn-taupe py-3 text-[10px] tracking-[0.24em] uppercase font-medium mt-2"
          >
            <span>Book Your Experience</span>
          </button>
        </div>
      </div>
    </header>
  );
}
