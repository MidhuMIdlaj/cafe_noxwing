import { tickerItems } from "../Restaurant.data";

export default function Ticker() {
  return (
    <div className="bg-gold py-3 overflow-hidden whitespace-nowrap">
      <div className="inline-flex gap-16 animate-ticker">
        {[0, 1].map((pass) => (
          <span key={pass} className="inline-flex gap-16">
            {tickerItems.map((t) => (
              <span
                key={t}
                className="text-[10px] tracking-[3px] uppercase text-dark font-semibold
                           inline-flex items-center gap-4
                           after:content-['✦'] after:text-dark/40"
              >
                {t}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}