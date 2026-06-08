/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { STATS } from "../data";

export default function Stats() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          STATS.forEach((stat, idx) => {
            let start = 0;
            const end = stat.value;
            const duration = 2000; // ms
            const stepTime = Math.max(Math.floor(duration / end), 15);
            
            const timer = setInterval(() => {
              start += Math.ceil(end / 40); // larger steps for fluid timing
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = start;
                return next;
              });
            }, stepTime);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      id="stats-section"
      className="bg-[#0D0D0D] py-16 border-b border-[#D4AF37]/20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/20 border border-[#D4AF37]/20 py-10 bg-[#0E0E0E]">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center text-center p-6 space-y-2 first:pt-6 last:pb-6 lg:py-6"
            >
              <div className="flex items-baseline text-4xl sm:text-5xl md:text-6xl font-serif text-[#D4AF37] font-semibold tracking-tight">
                <span>{counts[idx]}</span>
                <span className="text-2xl ml-0.5 text-white/80">{stat.suffix}</span>
              </div>
              <p className="text-[10px] font-geometric uppercase tracking-[0.25em] text-[#BDBDBD]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
