import { useState, useEffect, useRef } from "react";
import {
  img3133, img3137, img3138, img3139, img3141, img3147,
  tabWigs, tabBridal, tabMaintenance, tabContactless,
  gridA, gridB, gridC, gridD, gridE, gridF,
} from "@/lib/images";
import type { Page } from "@/components/Nav";

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

type ServiceTab = "sewins" | "wigs" | "bridal" | "maintenance" | "contactless" | "photoshoots";

/* ── Shared micro ───────────────────────────────────────────────────── */
function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-7 h-px bg-[#C4A882]" />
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

/* ── Hero ────────────────────────────────────────────────────────────── */
function Hero({ onNavigate }: ServicesProps) {
  return (
    <section className="relative min-h-[78vh] md:min-h-[82vh] flex items-end overflow-hidden" style={{ background: "#1E1915" }}>
      <img
        src={img3133}
        alt="A stylist performing a precision hair extension installation at Maison Océane"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "62% center" }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-[#1E1915]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1915] via-[#1E1915]/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E1915]/60 to-transparent" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-14 w-full pb-20 md:pb-28">
        <Eyebrow light>The Maison Experience</Eyebrow>
        <h1
          className="font-display font-medium text-[#F0EBE4] leading-[0.92] mb-7"
          style={{ fontSize: "clamp(3.8rem, 7.5vw, 8rem)" }}
        >
          Luxury,
          <br />
          <em className="italic font-normal text-[#C4A882]">personalised</em>
          <br />
          to you.
        </h1>
        <p className="text-[15px] text-[#9A8F85] font-light leading-relaxed max-w-[400px] mb-10">
          From consultation to finishing touches, every Maison Océane experience is created with intention.
        </p>
        <button
          onClick={() => {
            const el = document.getElementById("booking-cta");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="btn-taupe px-9 py-3.5 text-[10.5px] tracking-[0.24em] uppercase font-medium"
        >
          <span>Book Your Experience</span>
        </button>
      </div>
    </section>
  );
}

/* ── Service Tabs + Featured ────────────────────────────────────────── */
const TAB_DATA: Record<ServiceTab, {
  img: string; imgPos: string; imgAlt: string;
  title: string; intro: string;
  bestFor: string; experience: string; duration: string; from: string;
}> = {
  sewins: {
    img: img3139,
    imgPos: "center 15%",
    imgAlt: "A client with a flawless sew-in result showing seamless blending and natural movement",
    title: "The Signature Sew-In",
    intro: "Our Signature Sew-In is a meticulous installation tailored to your natural hair, lifestyle and desired finish. Designed to create seamless movement, volume and a beautifully natural result, every installation is approached with care and precision.\n\nFor the complete Maison Océane experience, choose from our premium Virgin Hair or Raw Vietnamese Hair, expertly selected to complement your desired look. Simply book the Maison Océane Experience through our scheduling page for an all-inclusive service with hair provided.\n\nPrefer to bring your own extensions? You're welcome to do so, with additional styling available to complete your look.",
    bestFor: "Natural-looking length, volume and versatility for daily wear.",
    experience: "Personalised consultation, bespoke installation and professional finishing.",
    duration: "Approx. 2–3 hours",
    from: "From £300 (service + hair) · From £90 (install only, client's own hair)",
  },
  wigs: {
    img: tabWigs,
    imgPos: "50% 18%",
    imgAlt: "A client wearing a Maison Océane bespoke wig with long straight black hair",
    title: "The Bespoke Wig",
    intro: "Every Maison Océane wig begins as a blank canvas. We build, colour and fit each piece to your exact measurements, creating something entirely yours, designed to protect your natural hair while elevating your look. Clients have the option of purchasing a virgin or raw wig directly through Maison Océane, or sourcing the hair elsewhere and we will happily craft the wig for you.",
    bestFor: "Versatile, protective styling with a fully customised aesthetic.",
    experience: "Full consultation, customisation, fitting and styling session.",
    duration: "Approx. 3–4 hours",
    from: "From £150 (MO hair) · From £100 (client's own hair)",
  },
  bridal: {
    img: tabBridal,
    imgPos: "55% 20%",
    imgAlt: "An elegant bridal updo with soft tendrils, created by Maison Océane",
    title: "Bridal Styling",
    intro: "Your wedding day deserves something extraordinary. From the pre-wedding trial to the final pin on the morning of your ceremony, we craft a bridal experience that feels as beautiful as the occasion itself.",
    bestFor: "Your most important day. Elevated, enduring and entirely you.",
    experience: "Pre-wedding trial, day-of styling and finishing with a dedicated senior stylist.",
    duration: "Approx. 2–4 hours",
    from: "£350",
  },
  maintenance: {
    img: tabMaintenance,
    imgPos: "center 20%",
    imgAlt: "A client with refreshed blonde waves following a Maison Océane maintenance appointment",
    title: "Maintenance",
    intro: "Protect your investment and keep your install looking its best. Our maintenance appointments are designed for existing clients who want to refresh and maintain their sew-in or wig installation between full services.\n\nWhether it's tightening, cleansing, resealing or a general check-in, we ensure your hair remains in optimal condition for as long as possible.",
    bestFor: "Existing clients looking to extend the life of their current installation.",
    experience: "Installation check, cleanse, tighten and refresh as required.",
    duration: "Approx. 1–2 hours",
    from: "Price on consultation",
  },
  contactless: {
    img: tabContactless,
    imgPos: "center 18%",
    imgAlt: "A custom wig constructed through Maison Océane's contactless service featuring sleek black hair",
    title: "Contactless Construction",
    intro: "For clients who require a custom wig constructed without an in-person fitting. Our contactless service allows you to have a bespoke unit built to your specifications and delivered or collected — no installation required.\n\nIdeal for those who prefer to style and apply their wig themselves, or who are purchasing a unit in advance of a future appointment.",
    bestFor: "Clients who want a custom-built wig without an installation session.",
    experience: "Remote consultation, custom construction and unit delivery or collection.",
    duration: "Turnaround discussed at consultation",
    from: "Price on consultation",
  },
  photoshoots: {
    img: img3137,
    imgPos: "50% 12%",
    imgAlt: "A model with professionally styled hair for a photoshoot created by Maison Océane",
    title: "Photoshoot Styling",
    intro: "Maison Océane offers professional hair styling for photoshoots, editorial projects and creative campaigns. Whether you have a specific vision in mind or are looking for direction, we work closely with you and your creative team to deliver a look that photographs beautifully.\n\nAs every photoshoot varies in scope, duration and requirements, all bookings are handled individually. Please reach out via email to discuss your project, timeline and brief — and we will put together the most suitable arrangement for you.",
    bestFor: "Photographers, creative directors, content creators and brands.",
    experience: "Full creative consultation and on-set hair styling from start to finish.",
    duration: "Discussed via email",
    from: "Enquire via info.meltedbyocuk@gmail.com",
  },
};

function ExperienceTabs() {
  const [activeTab, setActiveTab] = useState<ServiceTab>("sewins");
  const data = TAB_DATA[activeTab];

  const tabs: { id: ServiceTab; label: string }[] = [
    { id: "sewins",      label: "Sew-Ins" },
    { id: "wigs",        label: "Wigs" },
    { id: "bridal",      label: "Bridal" },
    { id: "maintenance", label: "Maintenance" },
    { id: "contactless", label: "Contactless" },
    { id: "photoshoots", label: "Photoshoots" },
  ];

  return (
    <section style={{ background: "#F5F2EE" }} className="py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        {/* Heading + tabs */}
        <div className="mb-12 md:mb-16">
          <Eyebrow>Find Your Experience</Eyebrow>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display font-medium text-[#1E1915] leading-[1.02]"
              style={{ fontSize: "clamp(2.4rem, 4vw, 4.2rem)" }}
            >
              The Maison
              <br />
              <em className="italic font-normal text-[#7B6954]">Collection.</em>
            </h2>
            {/* Tab navigation */}
            <div className="flex items-center gap-0 border border-[#E0D9D0] self-start md:self-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="px-7 py-3 text-[10.5px] tracking-[0.2em] uppercase font-medium transition-all duration-300"
                  style={{
                    background: activeTab === tab.id ? "#524738" : "transparent",
                    color: activeTab === tab.id ? "#F5F2EE" : "#9A8F85",
                    borderRight: "1px solid #E0D9D0",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured service — split screen */}
        <div className="grid md:grid-cols-2 gap-0 overflow-hidden" style={{ minHeight: "600px" }}>
          {/* Image */}
          <div className="relative overflow-hidden img-zoom" style={{ minHeight: "420px" }}>
            <img
              key={activeTab}
              src={data.img}
              alt={data.imgAlt}
              className="w-full h-full object-cover fade-up"
              style={{ objectPosition: data.imgPos }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F5F2EE]/10" />
          </div>

          {/* Content */}
          <div
            className="flex flex-col justify-center px-8 md:px-14 py-12 md:py-16"
            style={{ background: "#FDFCFA" }}
          >
            <span className="text-[10px] tracking-[0.32em] uppercase text-[#C4A882] mb-5 font-medium">
              {tabs.find((t) => t.id === activeTab)?.label}
            </span>
            <h3
              className="font-display font-medium text-[#1E1915] leading-tight mb-6"
              style={{ fontSize: "clamp(1.9rem, 3vw, 3rem)" }}
            >
              {data.title}
            </h3>
            <div className="text-[14px] text-[#7B6954] leading-relaxed font-light mb-8 max-w-[400px] space-y-4">
              {data.intro.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-5 mb-10 pb-10 border-b border-[#E0D9D0]">
              {[
                { label: "Best for", val: data.bestFor },
                { label: "Experience", val: data.experience },
                { label: "Duration", val: data.duration },
              ].map((d) => (
                <div key={d.label}>
                  <div className="text-[9px] tracking-[0.28em] uppercase text-[#9A8F85] mb-1.5">{d.label}</div>
                  <div className="text-[13px] text-[#1E1915] font-light leading-snug">{d.val}</div>
                </div>
              ))}
              <div className="col-span-2">
                <div className="text-[9px] tracking-[0.28em] uppercase text-[#9A8F85] mb-1.5">From</div>
                {data.from.includes("@") ? (
                  <a
                    href={`mailto:${data.from.replace(/^.*?([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}).*$/, "$1")}`}
                    className="text-[13px] text-[#524738] font-light leading-snug hover:text-[#1E1915] transition-colors break-all"
                  >
                    {data.from}
                  </a>
                ) : (
                  <div className="text-[13px] text-[#1E1915] font-light leading-snug">{data.from}</div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => {
                  const el = document.getElementById("booking-cta");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-taupe px-8 py-3 text-[10.5px] tracking-[0.24em] uppercase font-medium"
              >
                <span>Book This Experience</span>
              </button>
              <a
                href="#"
                className="text-[10.5px] tracking-[0.18em] uppercase text-[#9A8F85] font-medium hover:text-[#524738] transition-colors border-b border-[#E0D9D0] pb-0.5"
              >
                View Details
              </a>
            </div>
          </div>
        </div>

        {/* Other services grid */}
        <div className="mt-8 md:mt-10 grid md:grid-cols-2 gap-5">
          {Object.entries(TAB_DATA)
            .filter(([key]) => key !== activeTab)
            .map(([key, s]) => (
              <div
                key={key}
                className="group relative overflow-hidden img-zoom cursor-pointer"
                style={{ height: "320px" }}
                onClick={() => setActiveTab(key as ServiceTab)}
              >
                <img
                  src={s.img}
                  alt={s.imgAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: s.imgPos }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1915]/75 via-[#1E1915]/10 to-transparent" />
                <div className="absolute inset-0 bg-[#1E1915]/0 group-hover:bg-[#1E1915]/20 transition-all duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-7 flex items-end justify-between">
                  <div>
                    <span className="text-[9px] tracking-[0.28em] uppercase text-[#C4A882] block mb-2">
                      {tabs.find((t) => t.id === key)?.label}
                    </span>
                    <h3
                      className="font-display font-medium text-[#F0EBE4] leading-tight"
                      style={{ fontSize: "clamp(1.3rem, 2vw, 1.7rem)" }}
                    >
                      {s.title}
                    </h3>
                  </div>
                  <span className="text-[#C4A882] text-xl group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

/* ── The Maison Process ─────────────────────────────────────────────── */
function Process() {
  const steps = [
    { num: "01", title: "Discover", desc: "Explore the Maison services and find the experience created for you." },
    { num: "02", title: "Book", desc: "Choose your service and secure your appointment in a few simple steps." },
    { num: "03", title: "Prepare", desc: "Receive everything you need to prepare beautifully for your visit." },
    { num: "04", title: "Experience", desc: "Arrive, relax and let us create your look — from first touch to finishing." },
  ];

  return (
    <section style={{ background: "#1E1915" }} className="py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="mb-14 md:mb-20">
          <Eyebrow light>The Journey</Eyebrow>
          <h2
            className="font-display font-medium text-[#F0EBE4] leading-[1.02]"
            style={{ fontSize: "clamp(2.4rem, 4vw, 4.2rem)" }}
          >
            Your journey at
            <br />
            <em className="italic font-normal text-[#C4A882]">Maison Océane.</em>
          </h2>
        </div>

        {/* Horizontal timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div
            className="hidden md:block absolute top-[22px] left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, #2E2820, #524738, #2E2820)" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {steps.map((s, i) => (
              <div key={i} className="group">
                {/* Step marker */}
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <div
                    className="w-11 h-11 rounded-full border border-[#C4A882] flex items-center justify-center shrink-0 group-hover:bg-[#C4A882] transition-colors duration-400 bg-[#1E1915]"
                  >
                    <span className="text-[9px] tracking-[0.2em] font-mono text-[#C4A882] group-hover:text-[#1E1915]">{s.num}</span>
                  </div>
                  {/* Mobile connector */}
                  <div className="md:hidden flex-1 h-px bg-[#2E2820]" />
                </div>
                <h3
                  className="font-display font-medium text-[#F5F2EE] mb-3 group-hover:text-[#C4A882] transition-colors"
                  style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)" }}
                >
                  {s.title}
                </h3>
                <p className="text-[13px] text-[#C4A882] leading-relaxed font-light">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Trust Section ──────────────────────────────────────────────────── */
function Trust() {
  const indicators = [
    { title: "Personal Consultation", desc: "Every visit begins with an in-depth understanding of your hair and your goals." },
    { title: "Premium Products", desc: "Carefully curated ranges selected for performance, safety and results." },
    { title: "Tailored Styling", desc: "No two clients leave Maison Océane with the same result — ever." },
  ];

  return (
    <section style={{ background: "#FDFCFA" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 grid md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Text */}
        <div>
          <Eyebrow>Our Approach</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[1.02] mb-10"
            style={{ fontSize: "clamp(2.2rem, 3.8vw, 4rem)" }}
          >
            Your hair is in
            <br />
            <em className="italic font-normal text-[#7B6954]">considered hands.</em>
          </h2>

          <div className="space-y-8">
            {indicators.map((item, i) => (
              <div key={i} className="flex items-start gap-6 pb-8 border-b border-[#E0D9D0] last:border-none last:pb-0">
                <span className="font-display italic text-[#D4CEC6] text-[1.8rem] leading-none shrink-0 mt-0.5">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[14px] font-medium text-[#1E1915] mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-[#9A8F85] leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="overflow-hidden img-zoom" style={{ aspectRatio: "4/5" }}>
          <img
            src={img3147}
            alt="A stylist adding the finishing touches to an elegant updo at Maison Océane"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 20%" }}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Transformation Gallery ─────────────────────────────────────────── */
function Gallery() {
  const [hovered, setHovered] = useState<number | null>(null);

  const images = [
    { src: gridA, alt: "A Maison Océane client in side profile with long black layered waves", caption: "Seamless Sew-In", pos: "55% 18%" },
    { src: gridB, alt: "A Maison Océane client with sleek black hair facing forward", caption: "Sleek & Polished", pos: "50% 14%" },
    { src: gridC, alt: "A Maison Océane client with a sleek black style paired with a leather jacket", caption: "Signature Finish", pos: "50% 18%" },
    { src: gridD, alt: "A Maison Océane client from behind with long black hair cascading down their back", caption: "Length & Volume", pos: "center 28%" },
    { src: gridE, alt: "Close-up detail of a precision lace melt hairline by Maison Océane", caption: "Lace Melt Precision", pos: "center 38%" },
    { src: gridF, alt: "A Maison Océane client in side profile with voluminous black waves", caption: "Voluminous Waves", pos: "42% 22%" },
  ];

  return (
    <section style={{ background: "#EDE8E1" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 mb-12 md:mb-16">
        <Eyebrow>Made for You</Eyebrow>
        <h2
          className="font-display font-medium text-[#1E1915] leading-[1.02]"
          style={{ fontSize: "clamp(2.4rem, 4vw, 4.2rem)" }}
        >
          Our work,
          <br />
          <em className="italic font-normal text-[#7B6954]">up close.</em>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 px-8 md:px-14 max-w-[1440px] mx-auto">
        {images.map((item, i) => (
          <div
            key={i}
            className="group relative overflow-hidden cursor-pointer img-zoom"
            style={{ aspectRatio: i === 0 || i === 3 ? "4/5" : "3/4" }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
              style={{ objectPosition: item.pos }}
            />
            <div
              className="absolute inset-0 bg-[#1E1915]/0 group-hover:bg-[#1E1915]/40 transition-all duration-400 flex items-end p-5"
            >
              <span
                className="font-display italic text-[#FDFCFA] text-[1rem] transition-all duration-300"
                style={{
                  opacity: hovered === i ? 1 : 0,
                  transform: hovered === i ? "translateY(0)" : "translateY(6px)",
                }}
              >
                {item.caption}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Featured Testimonial ───────────────────────────────────────────── */
function FeaturedTestimonial() {
  return (
    <section style={{ background: "#F5F2EE" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14 grid md:grid-cols-2 gap-16 md:gap-28 items-center">

        {/* Quote */}
        <div>
          <div className="font-display text-[5rem] leading-none text-[#C4A882] mb-4 select-none">&ldquo;</div>
          <blockquote
            className="font-display italic font-normal text-[#1E1915] leading-[1.35] mb-9"
            style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.1rem)" }}
          >
            I had such a great experience with Maison Oceane! Nancy was absolutely lovely from start to finish. She was extremely welcoming, friendly and made me feel so comfortable throughout my appointment. The sew-in came out exactly how I wanted it and you can really tell she takes pride in her work. The attention to detail was amazing, and I left feeling so confident. I would definitely recommend Nancy to anyone looking for a talented and professional hairstylist!
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-10 h-px bg-[#C4A882]" />
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} />)}
              </div>
              <p className="text-[13px] font-medium text-[#1E1915]">Verified Client</p>
              <p className="text-[11px] text-[#9A8F85] tracking-[0.08em]">Luxury Sew-In</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="overflow-hidden img-zoom" style={{ aspectRatio: "4/5" }}>
          <img
            src={img3138}
            alt="A Maison Océane client showcasing their hair transformation result"
            className="w-full h-full object-cover"
            style={{ objectPosition: "50% 18%" }}
          />
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const questions = [
    {
      q: "How should I prepare for my appointment?",
      a: "Please arrive with your hair freshly washed, thoroughly detangled and blow-dried unless your chosen service states otherwise. Any additional preparation requirements specific to your appointment will be provided within your booking information.",
    },
    {
      q: "Do I need to provide my own hair?",
      a: "Not necessarily. You can choose to bring your own extensions or book the Maison Océane Experience, which includes hair sourced directly through us. We offer both Virgin Hair and Raw Vietnamese Hair, allowing you to select the option best suited to your desired look and budget.",
    },
    {
      q: "Can I bring hair purchased elsewhere?",
      a: "Yes. You're welcome to bring extensions purchased elsewhere. We recommend ensuring that you have the correct lengths, quantity and type of hair required for your chosen style before your appointment.",
    },
    {
      q: "What is your cancellation/rescheduling policy?",
      a: "Appointments can be rescheduled in accordance with our booking policy. Deposits are non-refundable, so we recommend reviewing all booking information and policies carefully before securing your appointment.",
    },
    {
      q: "Do you offer bridal and special-event styling?",
      a: "Yes. Maison Océane offers bridal and special-event hair services designed around your chosen look and requirements. Bridal enquiries are handled separately to ensure we can provide a more personalised experience.",
    },
    {
      q: "How do I know which service is right for me?",
      a: "Each service page provides information about the installation, desired result and suitability to help you make your decision. If you're still unsure, we recommend booking a consultation before securing your main appointment.",
    },
    {
      q: "Can I book a consultation first?",
      a: "Yes. Consultations are available for clients who would like additional guidance before booking, particularly if you're unsure which service, hair type or installation would best suit your desired look. Consultations are offered via email, allowing us to discuss your requirements and recommend the most suitable Maison Océane experience before you book.",
    },
    {
      q: "How long will my installation last?",
      a: "The longevity of your installation will depend on the service chosen, your aftercare and lifestyle. Sew-ins can typically last 6–8 weeks with the correct maintenance, while wig installations typically last 5+ days, depending on how well the installation is cared for.\n\nPlease be aware that environmental factors, particularly hot weather and heatwaves, can affect the longevity of wig adhesive and may cause the installation to lift sooner than expected. Following the recommended aftercare guidance will help you maintain your installation for as long as possible.",
    },
  ];

  return (
    <section style={{ background: "#FDFCFA" }} className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="max-w-[640px] mb-14">
          <Eyebrow>Questions</Eyebrow>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[1.02]"
            style={{ fontSize: "clamp(2.2rem, 3.8vw, 4rem)" }}
          >
            Everything you
            <br />
            <em className="italic font-normal text-[#7B6954]">need to know.</em>
          </h2>
        </div>

        <div className="max-w-[800px] divide-y divide-[#E0D9D0]">
          {questions.map((item, i) => (
            <div key={i}>
              <button
                className="w-full flex items-center justify-between py-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <h3
                  className="text-[15px] font-medium text-[#1E1915] group-hover:text-[#524738] transition-colors pr-8"
                  style={{ fontFamily: "'Jost', system-ui, sans-serif" }}
                >
                  {item.q}
                </h3>
                <span
                  className="shrink-0 w-7 h-7 border border-[#E0D9D0] flex items-center justify-center text-[#524738] transition-all duration-300"
                  style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: open === i ? "400px" : "0" }}
              >
                <div className="text-[14px] text-[#7B6954] leading-relaxed font-light pb-7 max-w-[620px] space-y-3">
                  {item.a.split("\n\n").map((para, pi) => (
                    <p key={pi}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Booking / Scheduler ────────────────────────────────────────────── */
function Booking() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState(700);

  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (typeof e.data === "string" && e.data.startsWith("acuity")) {
        try {
          const payload = JSON.parse(e.data.replace(/^acuity/, ""));
          if (payload.height) setIframeHeight(Math.max(600, payload.height + 40));
        } catch {
          // non-JSON acuity message, ignore
        }
      }
      // Some Acuity versions post plain numbers
      if (typeof e.data === "number" && e.data > 200) {
        setIframeHeight(Math.max(600, e.data + 40));
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <section id="booking-cta" style={{ background: "#F5F2EE" }} className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">

        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-7 h-px bg-[#C4A882]" />
            <span className="text-[10px] tracking-[0.32em] uppercase font-medium text-[#9A8F85]">
              Reserve Your Experience
            </span>
            <span className="w-7 h-px bg-[#C4A882]" />
          </div>
          <h2
            className="font-display font-medium text-[#1E1915] leading-[0.95] mb-5"
            style={{ fontSize: "clamp(2.6rem, 5vw, 5.2rem)" }}
          >
            Ready for your
            <br />
            <em className="italic font-normal text-[#7B6954]">Maison experience?</em>
          </h2>
          <p className="text-[14.5px] text-[#9A8F85] font-light max-w-[400px] mx-auto leading-relaxed">
            Choose your service and secure your appointment below. We look forward to welcoming you.
          </p>
        </div>

        {/* Acuity Scheduling embed */}
        <div
          className="w-full"
          style={{ borderTop: "1px solid #E0D9D0", borderBottom: "1px solid #E0D9D0" }}
        >
          <iframe
            ref={iframeRef}
            src="https://maisonoceaneltd.as.me/schedule/2d295ea5?embedType=basic&backgroundColor=F5F2EE&primaryColor=524738&textColor=1E1915"
            title="Book your Maison Océane appointment"
            width="100%"
            frameBorder="0"
            scrolling="yes"
            style={{ display: "block", height: `${iframeHeight}px` }}
          />
        </div>

        {/* Footer note */}
        <p className="text-center text-[11px] text-[#B0A498] tracking-[0.06em] mt-8">
          Prefer to speak with us first?&nbsp;
          <a
            href="mailto:info.meltedbyocuk@gmail.com"
            className="text-[#524738] hover:text-[#1E1915] transition-colors border-b border-[#524738]/30"
          >
            info.meltedbyocuk@gmail.com
          </a>
          &nbsp;· +44 20 7123 4567
        </p>
      </div>
    </section>
  );
}

/* ── Page assembly ──────────────────────────────────────────────────── */
export default function Services({ onNavigate }: ServicesProps) {
  const sections = [
    <Hero key="hero" onNavigate={onNavigate} />,
    <ExperienceTabs key="tabs" />,
    <Process key="process" />,
    <Trust key="trust" />,
    <Gallery key="gallery" />,
    <FeaturedTestimonial key="testimonial" />,
    <FAQ key="faq" />,
    <Booking key="booking" />,
  ];
  return <main>{sections}</main>;
}
