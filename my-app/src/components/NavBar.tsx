// src/components/Navbar.tsx
import { useState, useEffect } from "react";
import { brand, navLinks } from "../Restaurant.data";

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const Logo = () =>
    brand.logoSrc ? (
      <img src={brand.logoSrc} alt={brand.name} className="h-9 w-auto object-contain" />
    ) : (
      <>
        {brand.name.replace(brand.nameHighlight, "")}
        <span className="text-cream italic">{brand.nameHighlight}</span>
      </>
    );

  return (
    <>
      {/* ── Desktop Navbar ─────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500
          ${scrolled
            ? "bg-dark/95 backdrop-blur-xl px-15 py-3.5 border-b border-gold/20"
            : "px-15 py-5"
          }`}
        style={{ paddingLeft: "3.75rem", paddingRight: "3.75rem" }}
      >
        <a
          href="#home"
          className="font-playfair text-2xl font-bold text-gold tracking-widest no-underline"
        >
          {Logo()}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-9 list-none">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`relative text-[11px] tracking-[2.5px] uppercase font-medium transition-colors duration-300
                  text-cream-muted hover:text-gold
                  after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-px
                  after:bg-gold after:scale-x-0 after:transition-transform after:duration-300
                  hover:after:scale-x-100
                  ${l.cta
                    ? "border border-gold text-gold! px-6 py-2.5 hover:bg-gold hover:text-dark after:hidden!"
                    : ""
                  }`}
                style={l.cta ? { color: "#C9A84C" } : {}}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="w-6 h-px bg-gold block" />
          <span className="w-6 h-px bg-gold block" />
          <span className="w-6 h-px bg-gold block" />
        </button>
      </nav>

      {/* ── Mobile overlay ──────────────────────────────────── */}
      <div
        className={`fixed inset-0 bg-dark/98 backdrop-blur-xl z-[200] flex flex-col items-center justify-center gap-8
          transition-transform duration-500
          ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          className="absolute top-6 right-6 text-2xl text-gold bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(false)}
        >
          ✕
        </button>
        {navLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setMobileOpen(false)}
            className="font-playfair text-4xl text-cream hover:text-gold transition-colors duration-300 no-underline"
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}