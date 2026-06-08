/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Camera, HeartHandshake, Briefcase, Sparkles, CalendarRange, Film, Check, ArrowUpRight } from "lucide-react";
import { SERVICE_TIERS } from "../data";

// Helper to render icon by name
const iconMap: Record<string, any> = {
  Camera: Camera,
  HeartHandshake: HeartHandshake,
  Briefcase: Briefcase,
  Sparkles: Sparkles,
  CalendarRange: CalendarRange,
  Film: Film
};

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {

  return (
    <section
      id="services-section"
      className="relative bg-[#0A0A0A] py-24 px-6 md:px-12 border-b border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Geometric Header Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#D4AF37]/20 pb-16 mb-16 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] uppercase font-geometric tracking-[0.3em] text-[#D4AF37] block">
              COUTURE SERVICES
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-white">
              Luxury Visual <br />
              <span className="italic text-[#D4AF37]">Artistry Pricing</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-left lg:text-right">
            <p className="text-sm text-[#BDBDBD] font-sans max-w-sm lg:ml-auto leading-relaxed">
              We offer bespoke, high-contrast, fully curated sessions tailored specifically to demanding couples, premium corporate partners, and design agencies.
            </p>
          </div>
        </div>

        {/* Dynamic Glassmorphism cards with fine-drawn golden borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_TIERS.map((tier, idx) => {
            const IconComponent = iconMap[tier.iconName] || Camera;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                key={tier.id}
                className="relative bg-[#0F0F0F] border border-[#D4AF37]/25 hover:border-[#D4AF37] p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 group group"
              >
                {/* Visual Glassmorphic Reflection Overlay */}
                <div className="absolute inset-0 bg-linear-to-tr from-white/0 to-white/[0.02] pointer-events-none" />

                <div className="space-y-6">
                  {/* Top line with Icon and category badge */}
                  <div className="flex justify-between items-center">
                    <div className="w-12 h-12 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] bg-[#111] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono tracking-[0.2em] text-[#BDBDBD] uppercase">
                      {tier.category}
                    </span>
                  </div>

                  {/* Pricing and title */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                      {tier.title}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[10px] font-sans text-[#BDBDBD] uppercase">Investment Starts At</span>
                      <span className="text-2xl font-serif text-[#D4AF37] font-semibold">{tier.priceStarts}</span>
                    </div>
                  </div>

                  {/* Short Info */}
                  <p className="text-xs text-[#BDBDBD] leading-relaxed font-sans font-light">
                    {tier.description}
                  </p>

                  {/* Deliverables List */}
                  <ul className="space-y-3 pt-4 border-t border-[#D4AF37]/15">
                    <li className="text-[9px] font-mono text-[#D4AF37] tracking-widest uppercase">
                      WHAT IS INCLUDED
                    </li>
                    {tier.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5 text-xs text-[#BDBDBD] font-light">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom interactive action */}
                <div className="pt-8 mt-auto">
                  <button
                    onClick={() => onSelectService(tier.id)}
                    className="w-full py-3.5 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-xs font-geometric uppercase tracking-[0.2em] text-white flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                  >
                    Select & Book Tier
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Custom inquiry teaser */}
        <div className="mt-16 bg-[#0E0E0E] border border-[#D4AF37]/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-serif text-white tracking-wide">
              Need a completely customized editorial campaign or production scale support?
            </h4>
            <p className="text-xs text-[#BDBDBD] font-sans">
              Our creative director will personally curate a custom mood board, lighting strategy, and high-fidelity project scope.
            </p>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById("booking-section");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 shrink-0 bg-[#D4AF37] hover:bg-white text-black text-xs font-geometric uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
          >
            Inquire Creative Director
          </button>
        </div>

      </div>
    </section>
  );
}
