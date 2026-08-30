import { useState } from "react";
import { prod1, prod2, prod3, prod4 } from "@/lib/images";
import type { Page } from "@/components/Nav";

interface ShopProps {
  onNavigate: (page: Page) => void;
}

/* ── Data ───────────────────────────────────────────────────────────── */

const PRODUCTS = [
  {
    id: 1,
    img: prod1,
    pos: "center 40%",
    name: "Lace Melt Mousse",
    imgAlt: "Lace Melt Mousse, a lightweight formula for a firm and seamless lace finish",
    desc: "Firm hold, no residue. A quick-install, lightweight formula designed for a seamless lace finish.",
    price: "£26.00",
    badge: "Bestseller",
  },
  {
    id: 2,
    img: prod2,
    pos: "center 55%",
    name: "Multipurpose Melt Spray",
    imgAlt: "Multipurpose Melt Spray for fast-drying, firm hold on lace wigs and extensions",
    desc: "Fast drying, zero build-up. Firm, lasting hold for wig and extension installs.",
    price: "£22.00",
    badge: "New",
  },
  {
    id: 3,
    img: prod3,
    pos: "center 50%",
    name: "Lace Tint Spray",
    imgAlt: "Lace Tint Spray available in four shades for blending lace to different skin tones",
    desc: "Four shades for seamless hairline blending across all skin tones.",
    price: "£18.00",
    badge: null,
  },
];

const EXTENSIONS = [
  {
    id: "v",
    name: "Virgin Hair Bundles",
    imgAlt: "Premium single-donor virgin hair bundles, unprocessed and ready to style",
    tagline: "Unprocessed. Untouched. Yours to transform.",
    desc: "Our Virgin Hair bundles are 100% unprocessed, sourced from a single donor for consistent texture and natural movement. Soft, silky and colour-ready — the ideal base for a flawless sew-in or custom wig.",
    details: ["Single-donor, unprocessed", "Colour, bleach and heat friendly", "Natural body wave movement", "Lengths from 14\" to 30\""],
    price: "From £85.00",
    badge: "Premium",
    img: prod4,
    pos: "center 35%",
  },
  {
    id: "r",
    name: "Raw Vietnamese Hair",
    imgAlt: "Raw Vietnamese hair bundles, cuticle-aligned and collected directly from donors",
    tagline: "Sourced raw. Finished flawless.",
    desc: "Our Raw Vietnamese Hair is collected directly from donors in its most natural state — cuticle-aligned, unprocessed, and built to last. With exceptional longevity and a luxuriously soft finish, it sits at the pinnacle of our extensions range.",
    details: ["Cuticle-aligned, raw sourced", "Minimal to no shedding or tangling", "Maintains integrity through multiple washes", "Lengths from 16\" to 30\""],
    price: "From £110.00",
    badge: "Luxury",
    img: prod4,
    pos: "center 28%",
  },
];

/* ── Components ─────────────────────────────────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-7 h-px bg-[#C4A882]" />
      <span className="text-[10px] tracking-[0.32em] uppercase font-medium text-[#9A8F85]">{children}</span>
      <span className="w-7 h-px bg-[#C4A882]" />
    </div>
  );
}

/* ── Hero ───────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="pt-40 pb-20 md:pt-52 md:pb-28 text-center"
      style={{ background: "#F5F2EE" }}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <Eyebrow>The Maison Océane Edit</Eyebrow>
        <h1
          className="font-display font-medium text-[#1E1915] leading-[0.92] mb-6"
          style={{ fontSize: "clamp(3.2rem, 7vw, 7.8rem)" }}
        >
          Hair. Elevated.
          <br />
          <em className="italic font-normal text-[#7B6954]">From root to tip.</em>
        </h1>
        <p className="text-[15px] text-[#9A8F85] font-light max-w-[440px] mx-auto leading-relaxed">
          Carefully curated products and premium hair extensions, selected to complement every Maison Océane experience.
        </p>
      </div>
    </section>
  );
}

/* ── Extensions ─────────────────────────────────────────────────────── */
function Extensions() {
  return (
    <section style={{ background: "#F5F2EE" }} className="pb-28 md:pb-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">

        <div className="mb-14 md:mb-18">
          <Eyebrow>Hair Extensions</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[0.95]"
            style={{ fontSize: "clamp(2.4rem, 4.5vw, 4.8rem)" }}
          >
            Premium hair,
            <br />
            <em className="italic font-normal text-[#7B6954]">chosen for you.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXTENSIONS.map((ext) => (
            <div
              key={ext.id}
              className="group relative overflow-hidden img-zoom"
              style={{ background: "#EDE8E1" }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img
                  src={ext.img}
                  alt={ext.imgAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  style={{ objectPosition: ext.pos }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1915]/60 via-transparent to-transparent" />
                {ext.badge && (
                  <div className="absolute top-5 left-5">
                    <span className="text-[9px] tracking-[0.26em] uppercase font-medium bg-[#524738] text-[#F5F2EE] px-3 py-1.5">
                      {ext.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <p className="text-[9px] tracking-[0.28em] uppercase text-[#9A8F85] mb-2">{ext.tagline}</p>
                <h3 className="font-display font-medium text-[#1E1915] text-[1.6rem] leading-tight mb-4">{ext.name}</h3>
                <p className="text-[13.5px] text-[#7B6954] font-light leading-relaxed mb-6">{ext.desc}</p>

                <ul className="space-y-2 mb-8">
                  {ext.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[12.5px] text-[#9A8F85] font-light">
                      <span className="mt-[5px] w-3 h-px bg-[#C4A882] flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-[#D6CFC6]">
                  <span className="font-display text-[1.25rem] text-[#1E1915]">{ext.price}</span>
                  <a
                    href="mailto:info.meltedbyocuk@gmail.com"
                    className="btn-taupe px-6 py-2.5 text-[10px] tracking-[0.22em] uppercase font-medium"
                  >
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11.5px] text-[#B0A498] font-light text-center mt-8 leading-relaxed max-w-[520px] mx-auto">
          Extensions are available to purchase directly through Maison Océane as part of your service, or separately for use with an external stylist. Contact us to discuss your requirements.
        </p>
      </div>
    </section>
  );
}

/* ── Products ───────────────────────────────────────────────────────── */
function Products() {
  return (
    <section style={{ background: "#EDE8E1" }} className="py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="mb-14 md:mb-18">
          <Eyebrow>Hair Care</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[0.95]"
            style={{ fontSize: "clamp(2.4rem, 4.5vw, 4.8rem)" }}
          >
            The Maison
            <br />
            <em className="italic font-normal text-[#7B6954]">product edit.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="group relative img-zoom" style={{ background: "#F5F2EE" }}>
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: p.pos }}
                />
                {p.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] tracking-[0.24em] uppercase font-medium bg-[#524738] text-[#F5F2EE] px-2.5 py-1">
                      {p.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display font-medium text-[#1E1915] text-[1.15rem] mb-1.5">{p.name}</h3>
                <p className="text-[12.5px] text-[#9A8F85] font-light leading-snug mb-5">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[1.1rem] text-[#1E1915]">{p.price}</span>
                  <button className="btn-outline px-4 py-2 text-[9px] tracking-[0.22em] uppercase font-medium">
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Book CTA ───────────────────────────────────────────────────────── */
function BookCTA({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <section style={{ background: "#1E1915" }} className="py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 text-center">
        <Eyebrow>Reserve Your Experience</Eyebrow>
        <h2
          className="font-display font-medium text-[#EDE8E1] leading-[0.93] mb-6"
          style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.8rem)" }}
        >
          Ready for your
          <br />
          <em className="italic font-normal text-[#C4A882]">Maison experience?</em>
        </h2>
        <p className="text-[14.5px] text-[#6B5F55] font-light max-w-[380px] mx-auto leading-relaxed mb-10">
          Book a sew-in, bespoke wig or bridal appointment — or get in touch to discuss a consultation first.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate("services")}
            className="btn-taupe px-10 py-3.5 text-[10.5px] tracking-[0.24em] uppercase font-medium"
          >
            <span>Book Now</span>
          </button>
          <a
            href="mailto:info.meltedbyocuk@gmail.com"
            className="btn-outline px-10 py-3.5 text-[10.5px] tracking-[0.24em] uppercase font-medium"
            style={{ borderColor: "#524738", color: "#9A8F85" }}
          >
            <span>Send an Enquiry</span>
          </a>
        </div>

        {/* Service summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 pt-14 border-t border-[#2E2820]">
          {[
            { title: "Signature Sew-In", sub: "From £90 (install) · From £300 (with hair)" },
            { title: "Bespoke Wig", sub: "From £100 (client hair) · From £150 (MO hair)" },
            { title: "Bridal Styling", sub: "From £350 · Enquire for packages" },
          ].map((s) => (
            <div key={s.title} className="text-center">
              <p className="font-display italic text-[#C4A882] text-[1.1rem] mb-1">{s.title}</p>
              <p className="text-[11.5px] text-[#524738] font-light tracking-wide">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────────────────── */
export default function Shop({ onNavigate }: ShopProps) {
  const sections = [
    <Hero key="hero" />,
    <Extensions key="extensions" />,
    <Products key="products" />,
    <BookCTA key="bookcta" onNavigate={onNavigate} />,
  ];
  return <main>{sections}</main>;
}
