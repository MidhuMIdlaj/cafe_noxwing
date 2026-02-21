import { testimonials } from "../Restaurant.data";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 md:px-16 bg-dark">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            {testimonials.sectionTag}
          </span>
          <h2 className="font-playfair font-bold text-cream mb-5" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
            {testimonials.title} <span className="text-gold">{testimonials.titleHighlight}</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="w-14 h-px bg-gold" /><div className="w-1.5 h-1.5 bg-gold rotate-45" /><div className="w-14 h-px bg-gold" />
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl text-gold">★★★★★</span>
            <span className="font-cormorant text-lg text-cream-muted">
              {testimonials.googleRating} on Google · {testimonials.yelpRating} on Yelp
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-gold/10">
          {testimonials.items.map((t, i) => (
            <div
              key={t.name}
              className="reveal bg-dark-2 p-10 relative overflow-hidden transition-all duration-300 hover:bg-dark-3"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Big quote mark */}
              <span className="font-playfair text-[80px] leading-[0.6] text-gold/10 block mb-5">"</span>

              {/* Stars */}
              <div className="text-gold text-sm tracking-widest mb-5">{"★".repeat(t.stars)}</div>

              {/* Text */}
              <p className="font-cormorant text-[17px] text-cream-muted leading-relaxed mb-7">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-playfair text-lg font-bold text-dark flex-shrink-0"
                     style={{ background: "linear-gradient(135deg,#C9A84C,#8B6914)" }}>
                  {t.initial}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-cream mb-1">{t.name}</div>
                  <div className="text-[10px] tracking-[2px] uppercase text-cream-muted">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}