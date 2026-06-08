/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials-section"
      className="relative bg-[#0A0A0A] py-24 px-6 md:px-12 border-b border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Testimonial Brand Heading Frame */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-[10px] font-geometric uppercase tracking-[0.3em] text-[#D4AF37] block">
              EXPERIENCE JOURNALS
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif leading-[1.1] text-white">
              Endorsements <br />
              <span className="italic text-[#D4AF37]">From the Elite.</span>
            </h2>
            <p className="text-sm text-[#BDBDBD] font-sans leading-relaxed font-light">
              We look after every detail. Read the sincere words of wedding couples, global cosmetics directors, and luxury fashion partners who have experienced our signature process.
            </p>
            {/* Nav Arrows inside Geometric Frame */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] transition-all focus:outline-none cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] transition-all focus:outline-none cursor-pointer"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Column: Carousel View Card */}
          <div className="lg:col-span-8">
            <div className="relative min-h-[350px] bg-[#0E0E0E] border border-[#D4AF37]/20 p-8 md:p-14 flex flex-col justify-between shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
              {/* Decorative Big Quote Icon */}
              <div className="absolute top-6 right-8 text-[#D4AF37]/10 pointer-events-none">
                <Quote className="w-24 h-24 stroke-[1]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  {/* Star rating alignment */}
                  <div className="flex gap-1">
                    {Array.from({ length: active.rating }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-xl sm:text-2xl font-serif text-white italic leading-relaxed font-light">
                    "{active.quote}"
                  </blockquote>

                  {/* Profile Layout Card with thin gold ring */}
                  <div className="flex items-center gap-4 pt-4 border-t border-[#D4AF37]/15">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#D4AF37] p-0.5">
                      <img
                        src={active.imageUrl}
                        alt={active.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold tracking-wide text-white font-sans">
                        {active.name}
                      </h4>
                      <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                        {active.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Bar Indicators */}
              <div className="flex gap-2 mt-8 justify-end">
                {TESTIMONIALS.map((t, tIdx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveIndex(tIdx)}
                    className={`h-1.5 transition-all duration-300 cursor-pointer ${
                      activeIndex === tIdx ? "w-8 bg-[#D4AF37]" : "w-2 bg-[#D4AF37]/30"
                    }`}
                    aria-label={`Go to slide ${tIdx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
