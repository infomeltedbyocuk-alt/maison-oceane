import { logoWordmark, logoMonogram } from "@/lib/images";
import type { Page } from "./Nav";

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ background: "#1E1915" }}>
      {/* Top section */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 pt-16 md:pt-24 pb-10 md:pb-16">

        {/* Tagline + Logo row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 pb-16 border-b border-[#2E2820]">
          <div className="max-w-[380px]">
            <p className="font-display italic text-[1.45rem] md:text-[1.7rem] text-[#EDE8E1] leading-snug mb-3">
              "Rooted in Grace,<br />Made for You."
            </p>
            <p className="text-[12px] text-[#6B5F55] tracking-[0.08em]">
              London · Premium Hair & Beauty
            </p>
          </div>

          {/* Wordmark logo */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <img
              src={logoWordmark}
              alt="Maison Océane"
              className="h-9 w-auto"
              style={{ mixBlendMode: "screen", filter: "invert(1) brightness(0.85)" }}
            />
            <div className="flex items-center gap-5">
              {["Instagram", "TikTok", "Pinterest"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[10px] tracking-[0.2em] uppercase text-[#524738] hover:text-[#C4A882] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {[
            {
              heading: "Visit",
              links: [
                { label: "Home", action: () => onNavigate("home") },
                { label: "Services", action: () => onNavigate("services") },
                { label: "Shop", action: () => onNavigate("home") },
                { label: "Book Now", action: () => onNavigate("home") },
              ],
            },
            {
              heading: "The Maison",
              links: [
                { label: "Our Story" },
                { label: "The Experience" },
                { label: "Hair Products" },
              ],
            },
            {
              heading: "Policies",
              links: [
                { label: "Booking Policy" },
                { label: "Cancellation" },
                { label: "Privacy Policy" },
                { label: "Cookie Policy" },
              ],
            },
            {
              heading: "Contact",
              links: [
                { label: "@MaisonOceane" },
                { label: "info.meltedbyocuk@gmail.com" },
                { label: "+44 20 7123 4567" },
                { label: "South East London, UK" },
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="text-[9px] tracking-[0.3em] uppercase text-[#524738] mb-6">{col.heading}</h4>
              <ul className="space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {"action" in l && l.action ? (
                      <button
                        onClick={l.action}
                        className="text-[12.5px] text-[#9A8F85] hover:text-[#EDE8E1] transition-colors font-light text-left"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <a
                        href="#"
                        className="text-[12.5px] text-[#9A8F85] hover:text-[#EDE8E1] transition-colors font-light"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2E2820] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-[#4A3F38] tracking-[0.06em]">
            © 2026 Maison Océane Ltd. All rights reserved.
          </p>

          {/* Monogram */}
          <div className="flex items-center justify-center">
            <img
              src={logoMonogram}
              alt="MO"
              className="h-8 w-auto opacity-30"
              style={{ mixBlendMode: "screen", filter: "invert(1)" }}
            />
          </div>

          <p className="text-[10px] text-[#4A3F38] tracking-[0.06em]">
            Designed with intention · Mayfair, London
          </p>
        </div>
      </div>
    </footer>
  );
}
