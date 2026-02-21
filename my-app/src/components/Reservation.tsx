// src/components/Reservation.tsx
import { useState } from "react";
import { reservationSection } from "../Restaurant.data";

type FormState = {
  name: string; email: string; phone: string;
  guests: string; date: string; time: string; notes: string;
};

const inputCls =
  "w-full bg-white/5 border border-gold/20 text-cream px-4 py-3.5 text-sm font-montserrat outline-none transition-all duration-300 focus:border-gold focus:bg-gold/5";
const labelCls = "text-[9px] tracking-[3px] uppercase text-gold block mb-2";

export default function Reservation() {
  const [form, setForm] = useState<FormState>({
    name: "", email: "", phone: "",
    guests: "2 Guests", date: "",
    time: reservationSection.timeSlots[0], notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="reservations"
      className="py-24 px-6 md:px-16 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f0b05 0%,#1a1208 100%)" }}
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Header */}
        <div className="reveal">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            {reservationSection.sectionTag}
          </span>
          <h2 className="font-playfair font-bold text-cream mb-4" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
            {reservationSection.title} <span className="text-gold">{reservationSection.titleHighlight}</span>
          </h2>
          <p className="font-cormorant text-[17px] text-cream-muted mt-3">{reservationSection.description}</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="reveal mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
        >
          <div>
            <label className={labelCls}>Full Name</label>
            <input className={inputCls} name="name" type="text" placeholder="Your full name"
                   value={form.name} onChange={handleChange} required />
          </div>
          <div>
            <label className={labelCls}>Email Address</label>
            <input className={inputCls} name="email" type="email" placeholder="your@email.com"
                   value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label className={labelCls}>Phone Number</label>
            <input className={inputCls} name="phone" type="tel" placeholder="+1 (555) 000-0000"
                   value={form.phone} onChange={handleChange} />
          </div>
          <div>
            <label className={labelCls}>Number of Guests</label>
            <select className={inputCls} name="guests" value={form.guests} onChange={handleChange}>
              {Array.from({ length: reservationSection.maxGuests }, (_, i) => i + 1).map((n) => (
                <option key={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Preferred Date</label>
            <input className={inputCls} name="date" type="date" value={form.date}
                   onChange={handleChange} required />
          </div>
          <div>
            <label className={labelCls}>Preferred Time</label>
            <select className={inputCls} name="time" value={form.time} onChange={handleChange}>
              {reservationSection.timeSlots.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className={labelCls}>Special Requests</label>
            <textarea
              className={inputCls} name="notes" rows={3}
              placeholder="Dietary requirements, special occasions, seating preferences..."
              style={{ resize: "vertical" }}
              value={form.notes} onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2 text-center mt-4">
            {submitted ? (
              <div className="border border-gold text-gold text-[13px] tracking-[2px] uppercase py-5 px-8 font-montserrat">
                ✦ Reservation received — we'll confirm within 24 hrs ✦
              </div>
            ) : (
              <button
                type="submit"
                className="relative overflow-hidden bg-gold text-dark px-12 py-4 text-[11px] tracking-[3px]
                           uppercase font-semibold font-montserrat border-none cursor-pointer
                           before:content-[''] before:absolute before:inset-0 before:bg-gold-light
                           before:-translate-x-full before:transition-transform before:duration-300 hover:before:translate-x-0"
              >
                <span className="relative z-10">{reservationSection.ctaText}</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}