// src/components/Location.tsx

import { contact, hours, socialLinks } from "../Restaurant.data";

const contactItems = [
  {
    icon: "📍", label: "Address",
    lines: contact.address.split("\n"),
  },
  {
    icon: "📞", label: "Phone",
    lines: [contact.phone, `Reservations: ${contact.phoneReservations}`],
  },
  {
    icon: "✉️", label: "Email",
    lines: [contact.email, contact.emailReservations],
  },
];

export default function Location() {
  return (
    <section id="contact" className="py-24 px-6 md:px-16 bg-dark-2">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left */}
        <div>
          <span className="reveal font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            Find Us
          </span>
          <h2 className="reveal font-playfair font-bold text-cream mb-0" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
            Visit <span className="text-gold">Us</span>
          </h2>

          <div className="mt-10 flex flex-col gap-8">
            {contactItems.map((c) => (
              <div key={c.label} className="reveal flex gap-5 items-start">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-xl flex-shrink-0">
                  {c.icon}
                </div>
                <div>
                  <span className="text-[9px] tracking-[3px] uppercase text-gold block mb-1.5">{c.label}</span>
                  <div className="font-cormorant text-[16px] text-cream-muted leading-relaxed">
                    {c.lines.map((l, i) => <span key={i} className="block">{l}</span>)}
                  </div>
                </div>
              </div>
            ))}

            {/* Hours */}
            <div className="reveal flex gap-5 items-start">
              <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-xl flex-shrink-0">
                🕐
              </div>
              <div>
                <span className="text-[9px] tracking-[3px] uppercase text-gold block mb-1.5">Opening Hours</span>
                <div className="flex flex-col gap-2">
                  {hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 font-cormorant text-[15px] text-cream-muted">
                      <span className="text-cream">{h.days}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="reveal flex gap-3 mt-8">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                onClick={(e) => s.href === "#" && e.preventDefault()}
                className="w-10 h-10 border border-gold/20 flex items-center justify-center text-base
                           text-cream-muted no-underline transition-all duration-300
                           hover:border-gold hover:text-gold hover:bg-gold/5"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className="reveal-right">
          <div
            className="relative h-[420px] border border-gold/15 flex flex-col items-center justify-center gap-4"
            style={{ background: "var(--tw-bg-dark-3, #1A1A1A)" }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse at center,rgba(201,168,76,.06) 0%,transparent 70%)" }}
            />
            {contact.mapEmbedUrl ? (
              <iframe
                src={contact.mapEmbedUrl}
                title="Location Map"
                className="absolute inset-0 w-full h-full border-none"
                allowFullScreen
              />
            ) : (
              <>
                <span className="text-5xl">🗺️</span>
                <span className="text-[11px] tracking-[3px] uppercase text-cream-muted">Google Maps</span>
                <p className="font-cormorant text-[16px] text-cream-muted text-center leading-relaxed px-6">
                  {contact.address}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}