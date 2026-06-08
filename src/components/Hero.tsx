/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import GoldParticlesInteractive from "./GoldParticlesInteractive";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#0A0A0A]"
    >
      {/* 1. Deep Luxury Background with interactive Gold physics & Lens render */}
      <div className="absolute inset-0 z-0">
        <GoldParticlesInteractive />
      </div>

      {/* 2. Optical Lens calibration grid overlay (Leica aesthetics) */}
      <div className="absolute inset-0 z-5 pointer-events-none opacity-25">
        {/* Four corner coordinate ticks */}
        <div className="absolute top-10 left-10 w-6 h-6 border-t border-l border-[#D4AF37]/50" />
        <div className="absolute top-10 right-10 w-6 h-6 border-t border-r border-[#D4AF37]/50" />
        <div className="absolute bottom-24 left-10 w-6 h-6 border-b border-l border-[#D4AF37]/50" />
        <div className="absolute bottom-24 right-10 w-6 h-6 border-b border-r border-[#D4AF37]/50" />

        {/* Cinematic wide frame borders */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-black" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-black" />

        {/* Centered crosshair ticks */}
        <div className="absolute top-[50%] left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />
        <div className="absolute left-[50%] top-6 bottom-24 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/15 to-transparent" />
      </div>

      {/* 3. Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 text-center flex flex-col items-center justify-center">
        {/* Small golden badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#D4AF37]/30 bg-[#D4AF37]/5 backdrop-blur-md rounded-full mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.35em] text-white font-mono">
            AWARD-WINNING FINE ART PRODUCTION
          </span>
        </motion.div>

        {/* Luxury Headline with split reveal flow */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif text-white tracking-[-0.03em] leading-[0.95] max-w-5xl mb-6">
          <motion.span
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 1.4, ease: "easeOut" }}
            className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] to-[#E0E0E0] font-light"
          >
            Capturing Moments
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.6, ease: "easeOut" }}
            className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF5D1] to-[#AA8410] italic tracking-tight font-normal"
          >
            That Last Forever
          </motion.span>
        </h1>

        {/* Elegant Subcaption */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
          className="text-sm sm:text-lg text-[#BDBDBD] font-sans max-w-2xl font-light tracking-wide leading-relaxed mb-12"
        >
          Premium Portrait, Wedding, Commercial and Event Photography. Crafted for individuals, agencies, and high-style houses.
        </motion.p>

        {/* Elegant Call to action triggers */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button
            onClick={() => handleScrollTo("booking-section")}
            className="relative px-8 py-4 font-sans text-xs uppercase tracking-[0.25em] font-medium text-black bg-[#D4AF37] hover:bg-white hover:text-black transition-all duration-300 shadow-[0_6px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_6px_35px_rgba(255,255,255,0.2)] hover:scale-[1.03] cursor-pointer"
          >
            Book Your Session
          </button>
          
          <button
            onClick={() => handleScrollTo("portfolio-section")}
            className="group inline-flex items-center gap-3 px-8 py-4 font-sans text-xs uppercase tracking-[0.25em] text-[#FFFFFF] border border-[#FFFFFF]/25 hover:border-[#D4AF37] hover:text-[#D4AF37] bg-transparent hover:bg-white/5 transition-all duration-300 cursor-pointer"
          >
            View Portfolio
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Focal Length Grid Marking Info (Leica/Hasselblad Aesthetics) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="hidden sm:flex items-center gap-10 mt-16 text-[9px] font-mono tracking-[0.3em] text-[#BDBDBD] uppercase"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-[#D4AF37]">f/1.2</span>
            <span>SUPERIOR BOKEH</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
          <div className="flex items-center gap-1.5">
            <span>50mm</span>
            <span className="text-[#D4AF37]">PREMIUM LUX</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
          <div className="flex items-center gap-1.5">
            <span>150MP</span>
            <span className="text-[#D4AF37]">MEDIUM FORMAT</span>
          </div>
        </motion.div>
      </div>

      {/* 4. Elegant Scroll Down Indicator */}
      <div className="absolute bottom-6 left-[50%] -translate-x-[50%] z-10 flex flex-col items-center">
        <motion.button
          onClick={() => handleScrollTo("portfolio-section")}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-[#D4AF37] hover:text-white transition-colors p-2 focus:outline-none cursor-pointer flex flex-col items-center gap-1"
          aria-label="Scroll to portfolio content"
        >
          <span className="text-[8px] font-sans tracking-[0.25em] text-[#BDBDBD] uppercase mb-1">
            EXPLORE PORTFOLIO
          </span>
          <ChevronDown className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
}
