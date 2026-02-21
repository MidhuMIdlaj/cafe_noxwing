// src/components/Menu.tsx
import { useState } from "react";
import { menu } from "../Restaurant.data";

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menu[0].label);
  const activeItems = menu.find((c) => c.label === activeTab)?.items ?? [];

  return (
    <section id="menu" className="py-24 px-6 md:px-16 bg-dark">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="font-cormorant italic text-[11px] tracking-[4px] uppercase text-gold block mb-4">
            Culinary Journey
          </span>
          <h2 className="font-playfair font-bold text-cream mb-5" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
            Our <span className="text-gold">Menu</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-14 h-px bg-gold" /><div className="w-1.5 h-1.5 bg-gold rotate-45" /><div className="w-14 h-px bg-gold" />
          </div>
          <p className="font-cormorant text-[17px] text-cream-muted max-w-lg mx-auto">
            Every dish is a deliberate act of craft. Explore our curated selections below.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-14 reveal">
          <div className="inline-flex border border-gold/20 flex-wrap">
            {menu.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setActiveTab(cat.label)}
                className={`px-8 py-3.5 text-[10px] tracking-[3px] uppercase font-montserrat
                            border-r border-gold/20 last:border-r-0 transition-all duration-300
                            ${activeTab === cat.label
                              ? "bg-gold text-dark font-semibold"
                              : "bg-transparent text-cream-muted hover:text-gold hover:bg-gold/5"
                            }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-gold/10">
          {activeItems.map((item, i) => (
            <div
              key={item.name}
              className="reveal bg-dark-2 p-8 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1
                         before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br
                         before:from-gold/5 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300
                         hover:before:opacity-100"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              {item.tag && (
                <div className="absolute top-4 right-4 bg-gold text-dark text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-semibold">
                  {item.tag}
                </div>
              )}

              <div className="w-full h-48 bg-gradient-to-br from-[#1a1208] to-[#111] mb-6 flex items-center justify-center text-5xl border border-gold/10">
                {item.emoji}
              </div>

              <span className="text-[9px] tracking-[3px] uppercase text-gold mb-2.5 block">{activeTab}</span>
              <h3 className="font-playfair text-xl text-cream mb-2.5">{item.name}</h3>
              <p className="font-cormorant text-[15px] text-cream-muted leading-relaxed mb-4">{item.desc}</p>
              <div className="text-gold text-sm tracking-wider mb-4">{"★".repeat(item.stars ?? 5)}</div>

              <div className="flex items-center justify-between">
                <span className="font-playfair text-2xl text-gold">{item.price}</span>
              </div>

              <button
                className="mt-4 w-full border border-gold/30 text-gold py-2 text-[9px] tracking-[2px] uppercase
                           font-montserrat transition-all duration-300 hover:bg-gold hover:text-dark bg-transparent cursor-pointer"
              >
                Order Now →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}