import { useState, useEffect } from "react";
import {
  gridA, gridB, gridC, gridD, gridE, gridF,
  img3133, img3137, img3138, img3139, img3141, img3147,
  serviceBridal,
  serviceSewWig,
  serviceWigs,
  logoMonogram,
  prod1,
  prod2,
  prod3,
  prod4,
} from "@/lib/images";
import type { Page } from "@/components/Nav";

interface HomeProps {
  onNavigate: (page: Page) => void;
}

/* ── Shared micro-components ────────────────────────────────────────── */
function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`w-7 h-px ${light ? "bg-[#C4A882]" : "bg-[#C4A882]"}`} />
      <span className={`text-[10px] tracking-[0.32em] uppercase font-medium ${light ? "text-[#C4A882]" : "text-[#9A8F85]"}`}>
        {children}
      </span>
    </div>
  );
}

function ArrowRight({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="#C4A882" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

/* ── Section 1: Hero ────────────────────────────────────────────────── */
function Hero({ onNavigate }: HomeProps) {
  return (
    <section
      className="relative min-h-[88vh] md:min-h-screen flex overflow-hidden"
      style={{ background: "#F5F2EE" }}
      id="home"
    >
      {/* Image — fills right side */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[58%] overflow-hidden img-zoom">
        <img
          src={img3137}
          alt="Two clients showing their Maison Océane hair extension results, one with long blonde hair and one with sleek black hair"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% 12%" }}
        />
        {/* Blend left edge into ivory */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F2EE] via-[#F5F2EE]/35 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F5F2EE]/50 to-transparent" />
      </div>

      {/* Text panel */}
      <div className="relative z-10 flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-32 pb-20 w-full md:w-[52%]">
        <Eyebrow>Maison Oceane London</Eyebrow>

        <h1
          className="font-display font-medium text-[#1E1915] leading-[0.9] mb-7"
          style={{ fontSize: "clamp(3.4rem, 6.5vw, 7.2rem)" }}
        >
          Rooted
          <br />
          in <em className="italic font-normal text-[#524738]">Grace,</em>
          <br />
          Made for You.
        </h1>

        <p className="text-[15px] text-[#7B6954] leading-relaxed font-light max-w-[360px] mb-10">
          Luxury hair experiences, thoughtfully created for you.
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={() => onNavigate("services")}
            className="btn-taupe px-9 py-3.5 text-[10.5px] tracking-[0.24em] uppercase font-medium"
          >
            <span>Book Your Experience</span>
          </button>
          <button
            onClick={() => onNavigate("services")}
            className="flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#524738] font-medium hover:gap-3 transition-all duration-300"
          >
            Discover Maison Océane <ArrowRight />
          </button>
        </div>

        {/* Scroll nudge */}
        <div className="hidden md:flex flex-col items-start gap-2 mt-20">
          <span className="text-[9px] tracking-[0.3em] uppercase text-[#B0A498]">Scroll to explore</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C4A882] to-transparent" />
        </div>
      </div>

      {/* Decorative monogram watermark — bottom right */}
      <div className="absolute bottom-8 right-8 hidden md:block opacity-[0.06] pointer-events-none">
        <img
          src={logoMonogram}
          alt=""
          aria-hidden="true"
          className="w-32 h-32 object-contain"
          style={{ mixBlendMode: "multiply" }}
        />
      </div>
    </section>
  );
}

/* ── Section 2: Brand Introduction ─────────────────────────────────── */
function BrandIntro({ onNavigate }: HomeProps) {
  return (
    <section style={{ background: "#FDFCFA" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 grid md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Image */}
        <div className="order-2 md:order-1 overflow-hidden img-zoom" style={{ aspectRatio: "4/5" }}>
          <img
            src={img3141}
            alt="A client with long, flowing blonde hair styled by Maison Océane"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 25%" }}
          />
        </div>

        {/* Copy */}
        <div className="order-1 md:order-2">
          <Eyebrow>The Maison</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[1.02] mb-7"
            style={{ fontSize: "clamp(2.2rem, 4vw, 4.2rem)" }}
          >
            More than hair.
            <br />
            <em className="italic font-normal text-[#7B6954]">An experience designed around you.</em>
          </h2>
          <p className="text-[14.5px] text-[#7B6954] leading-[1.9] font-light mb-5 max-w-[430px]">
            At Maison Océane, we bring together premium hairstyling, carefully selected products and deeply personalised service, creating experiences that leave our clients feeling confident, cared for and truly extraordinary.
          </p>
          <p className="text-[14.5px] text-[#7B6954] leading-[1.9] font-light mb-10 max-w-[430px]">
            Every visit begins with a conversation. We take the time to understand your hair, your lifestyle and your aspirations, so that everything we create is made entirely for you.
          </p>
          <button
            onClick={() => onNavigate("services")}
            className="btn-outline px-8 py-3 text-[10.5px] tracking-[0.24em] uppercase font-medium"
          >
            <span>Our Story</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Section 3: Signature Experiences ──────────────────────────────── */
function Experiences({ onNavigate }: HomeProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  const services = [
    {
      img: serviceSewWig,
      pos: "50% 12%",
      title: "Luxury Sew-Ins",
      imgAlt: "A Maison Océane client with a seamless sew-in installation showing natural movement and volume",
      desc: "Seamless installations created with longevity, comfort and natural movement in mind.",
    },
    {
      img: serviceWigs,
      pos: "50% 18%",
      title: "Custom Wigs",
      imgAlt: "A client wearing a Maison Océane bespoke wig with a natural-looking finish",
      desc: "Personalised units crafted around your desired look — from lace frontals to full custom pieces.",
    },
    {
      img: serviceBridal,
      pos: "55% 18%",
      title: "Bridal",
      imgAlt: "Elegant bridal hair styling by Maison Océane for a wedding day look",
      desc: "Elevated styling for life's most memorable moments. A bespoke experience from trial to the aisle.",
    },
  ];

  return (
    <section style={{ background: "#2E2420" }} className="py-24 md:py-36" id="services">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-18">
          <div>
            <Eyebrow light>The Maison Experience</Eyebrow>
            <h2
              className="font-display font-medium text-[#F0EBE4] leading-[1.02]"
              style={{ fontSize: "clamp(2.4rem, 4.5vw, 4.8rem)" }}
            >
              Designed with intention.
              <br />
              <em className="italic font-normal text-[#C4A882]">Created for you.</em>
            </h2>
          </div>
          <button
            onClick={() => onNavigate("services")}
            className="hidden md:flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#C4A882] font-medium hover:gap-3 transition-all duration-300 mt-4 pb-1 border-b border-[#C4A882]/40 hover:border-[#C4A882]"
          >
            View All Services <ArrowRight />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative overflow-hidden cursor-pointer img-zoom"
              style={{ aspectRatio: "3/4" }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onNavigate("services")}
            >
              <img
                src={s.img}
                alt={s.imgAlt}
                className="w-full h-full object-cover"
                style={{ objectPosition: s.pos }}
              />

              {/* Base gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1915] via-[#1E1915]/20 to-transparent" />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 bg-[#1E1915]/40 transition-opacity duration-500"
                style={{ opacity: hovered === i ? 1 : 0 }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <h3
                  className="font-display font-medium text-[#FDFCFA] leading-tight mb-3"
                  style={{ fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-[13px] text-[#D4CEC6]/80 font-light leading-relaxed mb-5 transition-all duration-400"
                  style={{ opacity: hovered === i ? 1 : 0, transform: hovered === i ? "translateY(0)" : "translateY(6px)" }}
                >
                  {s.desc}
                </p>
                <span className="flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#C4A882] font-medium">
                  Discover <ArrowRight />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section 4: Emotional Brand Moment ─────────────────────────────── */
function EmotionalMoment() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
      <img
        src={img3141}
        alt=""
        className="w-full h-full object-cover absolute inset-0"
        style={{ objectPosition: "center 30%", minHeight: "60vh" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#1E1915]/55" />
      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(30,25,21,0.6) 100%)" }} />

      <div className="relative z-10 flex items-center justify-center min-h-[60vh] px-8 py-24 text-center">
        <div>
          <div className="w-10 h-px bg-[#C4A882] mx-auto mb-8" />
          <h2
            className="font-display italic font-normal text-[#FDFCFA] leading-[1.15] max-w-[680px] mx-auto"
            style={{ fontSize: "clamp(2rem, 4.5vw, 4.8rem)" }}
          >
            Because beautiful hair should feel like you.
          </h2>
          <div className="w-10 h-px bg-[#C4A882] mx-auto mt-8" />
        </div>
      </div>
    </section>
  );
}

/* ── Section 5: The Maison Standard ────────────────────────────────── */
function MaisonStandard() {
  const values = [
    {
      num: "I",
      title: "Personalised",
      desc: "Every experience begins with understanding you — your hair, your lifestyle, your vision.",
    },
    {
      num: "II",
      title: "Premium",
      desc: "Carefully selected products and proven techniques, applied with skill and intention.",
    },
    {
      num: "III",
      title: "Intentional",
      desc: "Every detail has a purpose. Nothing is incidental at Maison Océane.",
    },
    {
      num: "IV",
      title: "Made for You",
      desc: "Luxury that never loses individuality. Your experience is yours alone.",
    },
  ];

  return (
    <section style={{ background: "#F5F2EE" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="max-w-[560px] mb-16 md:mb-20">
          <Eyebrow>Why Maison Océane</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[1.02]"
            style={{ fontSize: "clamp(2.4rem, 4vw, 4.2rem)" }}
          >
            The Maison
            <br />
            <em className="italic font-normal text-[#7B6954]">Standard.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-x-20 gap-y-0">
          {values.map((v, i) => (
            <div
              key={i}
              className="py-9 flex items-start gap-8 border-t border-[#E0D9D0] group"
            >
              <span
                className="font-display italic text-[#D4CEC6] leading-none shrink-0 group-hover:text-[#C4A882] transition-colors duration-300"
                style={{ fontSize: "clamp(2rem, 2.5vw, 2.6rem)" }}
              >
                {v.num}
              </span>
              <div>
                <h3 className="font-display font-medium text-[#1E1915] text-[1.3rem] mb-2.5 group-hover:text-[#524738] transition-colors">
                  {v.title}
                </h3>
                <p className="text-[13.5px] text-[#9A8F85] leading-relaxed font-light">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section 6: Product Discovery ──────────────────────────────────── */
function ProductDiscovery() {
  const [cartAdded, setCartAdded] = useState<number[]>([]);

  const products = [
    { id: 1, img: prod1, pos: "center 40%", name: "Lace Melt Mousse", imgAlt: "Lace Melt Mousse, a lightweight hair product for a firm and seamless lace finish", desc: "Firm hold, no residue. Quick install, lightweight formula.", price: "£26.00", badge: "Bestseller" },
    { id: 2, img: prod2, pos: "center 55%", name: "Multipurpose Melt Spray", imgAlt: "Multipurpose Melt Spray for fast-drying, firm hold on lace wigs and extensions", desc: "Fast drying, zero build-up. Firm hold for your lace wig.", price: "£22.00", badge: "New" },
    { id: 3, img: prod3, pos: "center 50%", name: "Lace Tint Spray", imgAlt: "Lace Tint Spray available in four shades for blending lace to different skin tones", desc: "Four shades for seamless hairline blending across all skin tones.", price: "£18.00", badge: null },
    { id: 4, img: prod4, pos: "center 35%", name: "Hair Extensions", imgAlt: "Premium Virgin and Raw Hair extension bundles by Maison Océane", desc: "Premium Virgin and Raw Hair bundles, available in a range of lengths and textures.", price: "From £85.00", badge: "New" },
  ];

  return (
    <section style={{ background: "#FDFCFA" }} className="py-24 md:py-36" id="shop">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-18">
          <div>
            <Eyebrow>From the Maison</Eyebrow>
            <h2
              className="font-display font-medium text-[#1E1915] leading-[1.02]"
              style={{ fontSize: "clamp(2.4rem, 4vw, 4.2rem)" }}
            >
              Professional essentials
              <br />
              <em className="italic font-normal text-[#7B6954]">created to elevate your ritual.</em>
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#524738] font-medium hover:gap-3 transition-all duration-300 pb-1 border-b border-[#524738]/40 hover:border-[#524738]"
          >
            Explore the Collection <ArrowRight />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 md:gap-8">
          {products.map((p) => (
            <div key={p.id} className="group">
              {/* Image */}
              <div
                className="relative overflow-hidden img-zoom mb-5"
                style={{ background: "#EDE8E1", aspectRatio: "1/1" }}
              >
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: p.pos }}
                />
                {p.badge && (
                  <div
                    className="absolute top-4 left-4 px-3 py-1 text-[9px] tracking-[0.2em] uppercase font-medium"
                    style={{ background: "#524738", color: "#F5F2EE" }}
                  >
                    {p.badge}
                  </div>
                )}
                {/* Hover overlay with CTA */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "rgba(30,25,21,0.08)" }}>
                  <button
                    className="btn-outline py-2.5 text-[10px] tracking-[0.22em] uppercase font-medium bg-[#FDFCFA]/90"
                    onClick={() => setCartAdded((c) => c.includes(p.id) ? c : [...c, p.id])}
                  >
                    <span>{cartAdded.includes(p.id) ? "Added ✓" : "Add to Bag"}</span>
                  </button>
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-start justify-between mb-1.5">
                <h3 className="text-[14px] font-medium text-[#1E1915]">{p.name}</h3>
                <span className="font-display text-[14px] font-medium text-[#1E1915] shrink-0 ml-4">{p.price}</span>
              </div>
              <p className="text-[12px] text-[#9A8F85] mb-4 font-light">{p.desc}</p>
              <a
                href="#"
                className="flex items-center gap-1.5 text-[10.5px] tracking-[0.16em] uppercase text-[#524738] font-medium hover:gap-2.5 transition-all duration-300"
              >
                Discover Product <ArrowRight size={11} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section 7: Social Proof ────────────────────────────────────────── */
function SocialProof() {
  const testimonials = [
    {
      quote: "I had such a great experience with Maison Oceane! Nancy was absolutely lovely from start to finish. She was extremely welcoming, friendly and made me feel so comfortable throughout my appointment. The sew-in came out exactly how I wanted it and you can really tell she takes pride in her work. The attention to detail was amazing, and I left feeling so confident. I would definitely recommend Nancy to anyone looking for a talented and professional hairstylist!",
      name: "Verified Client",
      service: "Luxury Sew-In",
    },
    {
      quote: "I purchased hair bundles from Maison Oceane and I'm honestly so impressed with the quality. The hair feels incredibly soft, full and premium, and it was exactly what I was looking for. Nancy was also amazing with her customer service, she was so welcoming, helpful and made the whole experience really enjoyable. You can tell that she genuinely cares about the quality of the products she provides. I'm definitely happy with my purchase and will be buying from Maison Oceane again!",
      name: "Verified Client",
      service: "Hair Bundles",
    },
    {
      quote: "I had Nancy make and install a wig for me and she did an AMAZING job! From the moment I arrived, she was so welcoming and made me feel completely comfortable. She listened to exactly what I wanted and brought the vision to life perfectly. The wig looked so natural, the styling was beautiful and the installation was done with so much care and attention to detail. The final result exceeded my expectations and I received so many compliments! Nancy is genuinely talented and provides excellent customer service. I would 100% recommend Maison Oceane.",
      name: "Verified Client",
      service: "Wig & Installation",
    },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[active % testimonials.length];

  return (
    <section style={{ background: "#EDE8E1" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="text-center mb-14 md:mb-18">
          <Eyebrow>Loved at Maison Océane</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[1.02]"
            style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.8rem)" }}
          >
            Words from our clients.
          </h2>
        </div>

        {/* Testimonial */}
        <div className="max-w-[760px] mx-auto text-center">
          {/* Stars */}
          <div className="flex items-center justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} />)}
          </div>

          <blockquote
            key={active}
            className="font-display italic font-normal text-[#1E1915] leading-[1.4] mb-9 fade-up"
            style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)" }}
          >
            "{t.quote}"
          </blockquote>

          <div className="flex flex-col items-center gap-1">
            <span className="text-[13px] font-medium text-[#1E1915] tracking-[0.05em]">{t.name}</span>
            <span className="text-[11px] text-[#9A8F85] tracking-[0.1em] uppercase">{t.service}</span>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2.5 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: active === i ? "28px" : "8px",
                  height: "8px",
                  background: active === i ? "#524738" : "#C4A882",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Section 8: Instagram / Community ──────────────────────────────── */
function InstagramGrid() {
  const grid = [
    { src: gridA,   alt: "A Maison Océane client in side profile with long black layered waves",                                              pos: "55% 18%" },
    { src: gridB,   alt: "A Maison Océane client with sleek black hair facing forward",                                                      pos: "50% 14%" },
    { src: gridC,   alt: "A Maison Océane client with a sleek black style wearing a leather jacket",                                         pos: "50% 18%" },
    { src: gridD,   alt: "A Maison Océane client from behind with long black hair cascading down their back",                                 pos: "center 28%" },
    { src: gridE,   alt: "Close-up of a precision lace melt hairline showing Maison Océane's seamless installation technique",               pos: "center 38%" },
    { src: gridF,   alt: "A Maison Océane client in side profile with voluminous black waves",                                               pos: "42% 22%" },
  ];

  return (
    <section style={{ background: "#F5F2EE" }} className="py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 mb-10">
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow>Inside the Maison</Eyebrow>
            <h2
              className="font-display font-medium text-[#1E1915]"
              style={{ fontSize: "clamp(2rem, 3.2vw, 3.2rem)" }}
            >
              Our world, up close.
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#524738] font-medium hover:gap-3 transition-all duration-300 pb-1 border-b border-[#524738]/40"
          >
            Follow @MaisonOceane <ArrowRight />
          </a>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-0.5 md:gap-1">
        {grid.map((item, i) => (
          <div
            key={i}
            className="group relative overflow-hidden img-zoom cursor-pointer"
            style={{ aspectRatio: "1/1" }}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
              style={{ objectPosition: item.pos }}
            />
            <div className="absolute inset-0 bg-[#1E1915]/0 group-hover:bg-[#1E1915]/35 transition-all duration-400 flex items-center justify-center">
              <span className="text-[#FDFCFA] text-[10px] tracking-[0.22em] uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.22em] uppercase text-[#524738] font-medium border-b border-[#524738]/40 pb-0.5 hover:border-[#524738] transition-colors"
        >
          Follow @MaisonOceane <ArrowRight />
        </a>
      </div>
    </section>
  );
}

/* ── Section 9: Final CTA ───────────────────────────────────────────── */
function FinalCTA({ onNavigate }: HomeProps) {
  return (
    <section
      style={{ background: "#2E2420" }}
      className="relative py-28 md:py-44 overflow-hidden"
    >
      {/* Subtle image background */}
      <img
        src={img3147}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12]"
        style={{ objectPosition: "center 20%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2E2420]/60 via-transparent to-[#2E2420]/80" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-14 text-center">
        <Eyebrow light>Begin Your Journey</Eyebrow>
        <h2
          className="font-display font-medium text-[#F0EBE4] leading-[0.95] mb-7"
          style={{ fontSize: "clamp(3rem, 6vw, 6.5rem)" }}
        >
          Your Maison experience
          <br />
          <em className="italic font-normal text-[#C4A882]">awaits.</em>
        </h2>
        <p className="text-[15px] text-[#9A8F85] font-light mb-12 max-w-[400px] mx-auto leading-relaxed">
          Discover personalised luxury hair, created around you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={() => onNavigate("services")}
            className="btn-taupe px-10 py-4 text-[10.5px] tracking-[0.24em] uppercase font-medium"
          >
            <span>Book Your Appointment</span>
          </button>
          <button
            onClick={() => onNavigate("services")}
            className="flex items-center gap-2 text-[10.5px] tracking-[0.2em] uppercase text-[#C4A882] font-medium hover:gap-3 transition-all duration-300"
          >
            Explore Services <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Page assembly ──────────────────────────────────────────────────── */
export default function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <BrandIntro onNavigate={onNavigate} />
      <Experiences onNavigate={onNavigate} />
      <EmotionalMoment />
      <MaisonStandard />
      <ProductDiscovery />
      <SocialProof />
      <InstagramGrid />
      <FinalCTA onNavigate={onNavigate} />
    </main>
  );
}
