// src/components/StatsBar.tsx
import { useState, useEffect, useRef } from "react";
import { stats } from "../Restaurant.data";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const timer = setInterval(() => {
          cur += step;
          if (cur >= target) { setCount(target); clearInterval(timer); }
          else setCount(cur);
        }, 20);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <div className="bg-dark-3 border-y border-gold/20 grid grid-cols-2 md:grid-cols-4 py-10 px-6 md:px-16">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`reveal text-center py-4 md:py-0 px-5
            ${i < stats.length - 1 ? "border-r border-gold/10" : ""}
            ${i === 1 ? "md:border-r border-gold/10" : ""}
          `}
          style={{ transitionDelay: `${i * 0.1}s` }}
        >
          <span className="font-playfair text-5xl font-bold text-gold leading-none block mb-2">
            <CountUp target={s.num} suffix={s.suffix} />
          </span>
          <span className="text-[10px] tracking-[3px] uppercase text-cream-muted">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}