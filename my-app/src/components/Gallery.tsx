// src/components/Gallery.tsx

import { gallery } from "../Restaurant.data";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 md:px-16 bg-dark-2">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            {gallery.sectionTag}
          </span>
          <h2 className="font-playfair font-bold text-cream" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
            {gallery.title} <span className="text-gold">{gallery.titleHighlight}</span>
          </h2>
        </div>

        {/* Grid */}
        <div
          className="reveal grid gap-1"
          style={{
            gridTemplateColumns: "repeat(4,1fr)",
            gridTemplateRows: "repeat(2,200px)",
          }}
        >
          {gallery.items.map((g, i) => (
            <div
              key={i}
              className="bg-dark-3 border border-gold/10 flex items-center justify-center text-4xl
                         overflow-hidden cursor-pointer relative group transition-all duration-300
                         hover:border-gold/40"
              style={{
                gridColumn: i === 0 ? "span 2" : i === 4 ? "span 2" : undefined,
                gridRow:    i === 0 ? "span 2" : undefined,
                fontSize:   i === 0 ? "60px" : undefined,
              }}
            >
              {g.emoji}
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                              flex items-center justify-center">
                <span className="text-[11px] tracking-[3px] uppercase text-gold">{g.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile fallback grid */}
        <style>{`
          @media (max-width: 768px) {
            .gallery-grid-inner {
              grid-template-columns: repeat(2,1fr) !important;
              grid-template-rows: auto !important;
            }
            .gallery-grid-inner > *:nth-child(1),
            .gallery-grid-inner > *:nth-child(5) {
              grid-column: span 2 !important;
              grid-row: span 1 !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}