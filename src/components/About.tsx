/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Camera, Shield, Eye, Flame } from "lucide-react";

export default function About() {
  return (
    <section
      id="about-section"
      className="relative bg-[#0A0A0A] py-24 px-6 md:px-12 border-b border-[#D4AF37]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-stretch border border-[#D4AF37]/25">
          
          {/* Left Block: Premium Editorial Visual & Storytelling */}
          <div className="lg:col-span-7 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 flex flex-col justify-between bg-[#0B0B0B]">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-geometric tracking-[0.35em] text-[#D4AF37] block">
                  BRAND MANIFESTO / EST. MMXX
                </span>
                <h2 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-white">
                  Crafting visual legacies with <br />
                  <span className="italic text-[#D4AF37]">uncompromising precision.</span>
                </h2>
              </div>

              <div className="space-y-6 text-sm text-[#BDBDBD] font-sans leading-relaxed font-light max-w-xl">
                <p>
                  At <strong className="text-white font-medium">The Golden Studio</strong>, we do not simply snap photographs—we orchestrate atmosphere. Inspired by timeless high-contrast Italian chiaroscuro rendering, our master shooters craft bespoke, high-style keepsakes for individuals and labels demanding absolute excellence.
                </p>
                <p>
                  Every session is custom-tailored like a bespoke couture suit. We align spatial geometry, natural twilight ambient gradients, and fine art studio flash techniques to manifest true luxury.
                </p>
              </div>
            </div>

            {/* Experience timeline parameters */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[#D4AF37]/15 pt-8">
              <div>
                <span className="text-[9px] font-mono tracking-[0.15em] text-[#BDBDBD] block uppercase">FOUNDED</span>
                <span className="text-sm font-serif text-[#D4AF37] font-medium">2020 C.E.</span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-[0.15em] text-[#BDBDBD] block uppercase">BASE</span>
                <span className="text-sm font-serif text-[#D4AF37] font-medium">NY.LON.PARIS</span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-[0.15em] text-[#BDBDBD] block uppercase">MEDIA SENSORS</span>
                <span className="text-sm font-serif text-[#D4AF37] font-medium">HASSELBLAD</span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-[0.15em] text-[#BDBDBD] block uppercase">TEAM LEAD</span>
                <span className="text-sm font-serif text-[#D4AF37] font-medium">JULIAN V.</span>
              </div>
            </div>

          </div>

          {/* Right Block: Core Pillars Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 auto-rows-fr bg-[#0F0F0F]">
            
            {/* Pillar 1: High Luxury Equipment */}
            <div className="border-b last:border-b-0 border-[#D4AF37]/20 p-8 flex flex-col justify-between group hover:bg-[#121212] transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-lg font-serif text-white uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors">
                    Professional Hardware
                  </h3>
                </div>
                <p className="text-xs text-[#BDBDBD] leading-relaxed font-sans font-light">
                  We render with 150-Megapixel Hasselblad H6D and Leica SL2 digital backs, matched exclusively with high-color-rendering Broncolor and Profoto lighting.
                </p>
              </div>
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37]/60 block uppercase mt-4">
                [ 100% DISTORTION-FREE OPTICAL RESOLUTION ]
              </span>
            </div>

            {/* Pillar 2: Bold Creative Vision */}
            <div className="border-b last:border-b-0 border-[#D4AF37]/20 p-8 flex flex-col justify-between group hover:bg-[#121212] transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-lg font-serif text-white uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors">
                    Aesthetic Vision
                  </h3>
                </div>
                <p className="text-xs text-[#BDBDBD] leading-relaxed font-sans font-light">
                  We find geometry in light and shadows. Focusing closely on twilight atmospheres, sweet golden gradients, and organic skin tones that never wash out.
                </p>
              </div>
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37]/60 block uppercase mt-4">
                [ CONTEMPORARY FINE ART EDITORIAL ]
              </span>
            </div>

            {/* Pillar 3: Client Obsession */}
            <div className="border-b last:border-b-0 border-[#D4AF37]/20 p-8 flex flex-col justify-between group hover:bg-[#121212] transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-lg font-serif text-white uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors">
                    Client Obsession
                  </h3>
                </div>
                <p className="text-xs text-[#BDBDBD] leading-relaxed font-sans font-light">
                  Everything from comfortable studio wardrobes and private lounge amenities to curated hardcopy lookbooks and high-speed private cloud galleries.
                </p>
              </div>
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37]/60 block uppercase mt-4">
                [ ELITE POST-RELEASE RETOUCH CARE ]
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
