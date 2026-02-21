// src/components/Footer.tsx

import { brand, footer, hours, socialLinks } from "../Restaurant.data";

const Logo = () =>
  brand.logoSrc ? (
    <img src={brand.logoSrc} alt={brand.name} className="h-10 w-auto object-contain" />
  ) : (
    <>
      {brand.name.replace(brand.nameHighlight, "")}
      <span className="text-cream italic">{brand.nameHighlight}</span>
    </>
  );

export default function Footer() {
  return (
    <>
      {/* Newsletter */}
      <div className="bg-dark-3 border-y border-gold/10 py-10 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 flex-wrap">
        <div>
          <div className="font-playfair text-2xl text-cream mb-1.5">Stay in the Loop</div>
          <div className="font-cormorant text-[16px] text-cream-muted">
            Seasonal menus, exclusive events & Chef's specials — delivered to your inbox.
          </div>
        </div>
        <form
          className="flex flex-1 max-w-sm w-full"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-white/5 border border-gold/20 border-r-0 text-cream px-5 py-3.5 text-sm
                       placeholder-cream-muted outline-none font-montserrat"
          />
          <button
            type="submit"
            className="bg-gold text-dark px-7 py-3.5 text-[10px] tracking-[2.5px] uppercase font-semibold
                       font-montserrat border-none cursor-pointer hover:bg-gold-light transition-colors duration-300"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-gold/15 pt-16 pb-8 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 mb-14">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-playfair text-3xl text-gold block mb-5">
              <Logo />
            </span>
            <p className="font-cormorant text-[15px] text-cream-muted leading-relaxed mb-6">{footer.about}</p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  onClick={(e) => s.href === "#" && e.preventDefault()}
                  className="w-9 h-9 border border-gold/20 flex items-center justify-center text-sm
                             text-cream-muted no-underline transition-all duration-300
                             hover:border-gold hover:text-gold"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-[10px] tracking-[3px] uppercase text-gold mb-5">Quick Links</div>
            <ul className="flex flex-col gap-2.5 list-none">
              {footer.quickLinks.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(/\s+/g, "")}`}
                    className="font-cormorant text-[16px] text-cream-muted no-underline hover:text-gold transition-colors duration-300"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <div className="text-[10px] tracking-[3px] uppercase text-gold mb-5">Opening Hours</div>
            <div className="flex flex-col gap-2">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 font-cormorant text-[14px] text-cream-muted">
                  <span className="text-cream">{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="text-[10px] tracking-[3px] uppercase text-gold mb-5">Information</div>
            <ul className="flex flex-col gap-2.5 list-none">
              {footer.infoLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="font-cormorant text-[16px] text-cream-muted no-underline hover:text-gold transition-colors duration-300"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto pt-8 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[11px] text-cream-muted tracking-wide">{footer.copyright}</span>
          <span className="text-[10px] text-gold tracking-[2px]">{footer.bottomTagline}</span>
        </div>
      </footer>
    </>
  );
}