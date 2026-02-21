// src/components/Hero.tsx
import { brand } from "../Restaurant.data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%,rgba(201,168,76,.08) 0%,transparent 60%),linear-gradient(135deg,#0A0A0A 0%,#1a1208 50%,#0A0A0A 100%)",
      }}
    >
      {/* Gold grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Pulsing orb */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full animate-pulse-slow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle,rgba(201,168,76,.06) 0%,transparent 70%)",
          top: "50%",
          left: "60%",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-3 text-[11px] tracking-[4px] uppercase text-gold mb-7
                     opacity-0 animate-fade-up-1
                     before:content-[''] before:w-10 before:h-px before:bg-gold
                     after:content-['']  after:w-10  after:h-px  after:bg-gold"
        >
          {brand.cuisineType}
        </div>

        {/* Title */}
        <h1
          className="font-playfair font-bold leading-[1.05] mb-6 text-cream opacity-0 animate-fade-up-2"
          style={{ fontSize: "clamp(52px,8vw,96px)" }}
        >
          {brand.tagline.replace(brand.taglineHighlight, "")}
          <em className="text-gold italic block">{brand.taglineHighlight}</em>
        </h1>

        {/* Sub */}
        <p
          className="font-cormorant font-light text-lg text-cream-muted leading-relaxed max-w-md mx-auto mb-11
                     opacity-0 animate-fade-up-3"
        >
          {brand.subTagline}
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center flex-wrap opacity-0 animate-fade-up-4">
          <a
            href="#menu"
            className="relative overflow-hidden bg-gold text-dark px-10 py-4 text-[11px] tracking-[3px] uppercase font-semibold
                       transition-all duration-300 no-underline
                       before:content-[''] before:absolute before:inset-0 before:bg-gold-light
                       before:-translate-x-full before:transition-transform before:duration-300
                       hover:before:translate-x-0"
          >
            <span className="relative z-10">Explore Menu</span>
          </a>
          <a
            href="#reservations"
            className="border border-gold/50 text-gold px-10 py-4 text-[11px] tracking-[3px] uppercase font-medium
                       transition-all duration-300 no-underline hover:border-gold hover:bg-gold/10"
          >
            Book a Table
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-up-5">
        <span className="text-[9px] tracking-[4px] uppercase text-cream-muted">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-scroll-line" />
      </div>
    </section>
  );
}