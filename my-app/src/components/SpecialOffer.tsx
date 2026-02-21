// src/components/SpecialOffer.tsx

import { special } from "../Restaurant.data";

export default function SpecialOffer() {
  return (
    <section
      className="py-24 px-6 md:px-16 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f0b05 0%,#1a1208 50%,#0f0b05 100%)" }}
    >
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a84c' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

        {/* Text */}
        <div className="reveal-left">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-5">
            {special.sectionTag}
          </span>
          <h2 className="font-playfair font-bold text-cream leading-tight mb-6"
              style={{ fontSize: "clamp(38px,5vw,56px)" }}>
            {special.title}{" "}
            <em className="text-gold italic">{special.titleHighlight}</em>
            <br />{special.titleSuffix}
          </h2>
          <p className="font-cormorant text-[18px] text-cream-muted leading-relaxed mb-10">{special.description}</p>

          <div className="flex flex-col gap-4 mb-10">
            {special.items.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <div className="text-[13px] text-cream-muted">
                  <strong className="text-cream block mb-0.5 text-sm">{item.label}</strong>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>

          <a
            href={special.ctaHref}
            className="relative overflow-hidden inline-block bg-gold text-dark px-10 py-4 text-[11px]
                       tracking-[3px] uppercase font-semibold font-montserrat no-underline transition-all duration-300
                       before:content-[''] before:absolute before:inset-0 before:bg-gold-light
                       before:-translate-x-full before:transition-transform before:duration-300 hover:before:translate-x-0"
          >
            <span className="relative z-10">{special.ctaText}</span>
          </a>
        </div>

        {/* Visual */}
        <div className="hidden md:flex reveal-right relative h-[500px] items-center justify-center">
          <div className="w-[360px] h-[360px] rounded-full border border-gold/20 flex items-center justify-center relative animate-float">
            {/* Orbit ring */}
            <div className="absolute inset-[-30px] rounded-full border border-dashed border-gold/15 animate-rotate-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold" />
            </div>
            {/* Inner circle */}
            <div className="w-[280px] h-[280px] rounded-full border border-gold/30 flex items-center justify-center text-[80px]"
                 style={{ background: "linear-gradient(135deg,rgba(201,168,76,.1),rgba(201,168,76,.03))" }}>
              {special.emoji}
            </div>
          </div>

          {/* Price tag */}
          <div className="absolute bottom-16 right-5 bg-gold p-5">
            <span className="text-[9px] tracking-[2px] uppercase text-dark/60 block">Starting From</span>
            <span className="font-playfair text-4xl font-bold text-dark block leading-none">{special.priceFrom}</span>
            <span className="text-[9px] tracking-[2px] uppercase text-dark/60">{special.priceLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}