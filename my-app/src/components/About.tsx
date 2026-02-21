// src/components/About.tsx

import { about } from "../Restaurant.data";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-16 bg-dark-2">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

        {/* ── Images ── */}
        <div className="reveal-left relative h-72 md:h-[560px]">
          {/* Main image */}
          <div
            className="absolute top-0 left-0 w-[75%] h-[80%]
                       bg-gradient-to-br from-[#1a1208] to-[#2a1f10]
                       border border-gold/20 flex items-center justify-center"
          >
            <div className="text-center">
              <span className="text-6xl block mb-3">{about.mainImageEmoji}</span>
              <span className="font-cormorant text-[13px] tracking-[2px] uppercase text-gold/40">
                {about.mainImageLabel}
              </span>
            </div>
          </div>

          {/* Accent image */}
          <div
            className="absolute bottom-0 right-0 w-[55%] h-[55%]
                       bg-gradient-to-br from-[#0f0b05] to-[#1a1208]
                       border border-gold/30 flex items-center justify-center"
          >
            <div className="text-center">
              <span className="text-5xl block mb-2">{about.accentImageEmoji}</span>
              <span className="font-cormorant text-[13px] tracking-[2px] uppercase text-gold/40">
                {about.accentImageLabel}
              </span>
            </div>
          </div>

          {/* Rotating badge */}
          <div
            className="hidden md:flex absolute w-[110px] h-[110px] rounded-full bg-gold
                       items-center justify-center z-10 animate-rotate-slow"
            style={{ top: "40%", left: "60%" }}
          >
            <div className="animate-rotate-rev text-center">
              <span className="font-playfair text-3xl font-bold text-dark block leading-none">
                {about.badgeYears}
              </span>
              <span className="text-[8px] tracking-[1.5px] uppercase text-dark leading-snug">
                Years of<br />Excellence
              </span>
            </div>
          </div>
        </div>

        {/* ── Text ── */}
        <div className="reveal-right">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            {about.sectionTag}
          </span>
          <h2 className="font-playfair font-bold leading-tight text-cream mb-5"
              style={{ fontSize: "clamp(36px,4vw,52px)" }}>
            {about.title}<br />
            <span className="text-gold">{about.titleHighlight}</span>
          </h2>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-gold" />
            <div className="w-1.5 h-1.5 bg-gold rotate-45" />
            <div className="w-14 h-px bg-gold" />
          </div>

          {about.paragraphs.map((p, i) => (
            <p key={i} className="font-cormorant text-[17px] text-cream-muted leading-relaxed mb-5">{p}</p>
          ))}

          <ul className="mt-8 flex flex-col gap-3.5">
            {about.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-4 text-[12px] tracking-[2px] uppercase text-cream-muted
                           before:content-['✦'] before:text-gold before:text-[8px]"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}