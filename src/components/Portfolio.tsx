/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Maximize2, X, Sparkles, Filter, Calendar, Award } from "lucide-react";
import { PORTFOLIO_ITEMS } from "../data";
import { PortfolioCategory, PortfolioItem } from "../types";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory | "All">("All");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const categories: (PortfolioCategory | "All")[] = [
    "All",
    "Portraits",
    "Weddings",
    "Headshots",
    "Commercials",
    "Events",
    "Graduation"
  ];

  const filteredItems = selectedCategory === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section
      id="portfolio-section"
      className="relative bg-[#0A0A0A] border-t border-b border-[#D4AF37]/20 py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Geometric Header Section with split visual lines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#D4AF37]/20 pb-16 mb-16 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-geometric uppercase tracking-[0.3em] text-[#D4AF37]">
              <Award className="w-4 h-4" />
              <span>THE PORTFOLIO INDEX</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-white">
              Signature <br />
              <span className="italic text-[#D4AF37]">Visual Masterpieces</span>
            </h2>
          </div>
          
          <div className="lg:col-span-5 flex flex-col justify-end text-left lg:text-right">
            <p className="text-sm text-[#BDBDBD] font-sans max-w-md lg:ml-auto leading-relaxed mb-6">
              Each frame is a meticulous blend of spatial alignment, premium volumetric light styling, and raw human honesty. Captured with master-class medium-format sensors.
            </p>
            {/* Fine art details banner */}
            <div className="text-[10px] font-mono tracking-[0.2em] text-[#D4AF37] uppercase flex items-center lg:justify-end gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
              HASSELBLAD & LEICA PARTNER STUDIO
            </div>
          </div>
        </div>

        {/* Dynamic Nav/Filter list in a Geometric wireframe container */}
        <div className="border border-[#D4AF37]/20 overflow-x-auto no-scrollbar bg-[#0E0E0E]/80 backdrop-blur-md mb-12">
          <div className="flex md:grid md:grid-cols-7 min-w-[700px] text-center">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-5 px-4 text-[10px] font-geometric uppercase tracking-[0.2em] transition-all duration-300 relative focus:outline-none cursor-pointer border-r last:border-r-0 border-[#D4AF37]/10 ${
                  selectedCategory === cat
                    ? "text-black bg-[#D4AF37] font-semibold"
                    : "text-[#BDBDBD] hover:text-[#D4AF37] hover:bg-[#151515]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Geometric Masonry-Style Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-[#D4AF37]/20">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                key={item.id}
                className="relative aspect-[4/5] border-r border-b border-[#D4AF37]/20 group overflow-hidden cursor-pointer"
                onClick={() => setActiveItem(item)}
              >
                {/* Image under geometric mask */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  loading="lazy"
                />

                {/* Geometric corner design overlay on hover */}
                <div className="absolute inset-0 bg-[#0A0A0A]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-8 z-10">
                  {/* Top details */}
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#D4AF37] uppercase">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#BDBDBD]">
                      VOL. {item.year}
                    </span>
                  </div>

                  {/* Corner brackets simulating lens safe area */}
                  <div className="absolute inset-6 pointer-events-none border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/20 transition-all duration-500">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]" />
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4AF37]" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4AF37]" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]" />
                  </div>

                  {/* Bottom Text and Action */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#BDBDBD] font-sans font-light line-clamp-2">
                      {item.description}
                    </p>
                    
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-[0.1em]">
                        {item.client}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtitle list for fallback & mobile visual indicators */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/70 backdrop-blur-sm px-6 py-4 flex items-center justify-between border-t border-[#D4AF37]/10 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
                  <div>
                    <h4 className="text-xs font-serif text-white uppercase tracking-wider">{item.title}</h4>
                    <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest">{item.category}</span>
                  </div>
                  <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Multi-Screen Detail Slideshow & Fullscreen Gallery Modal */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 overflow-y-auto"
            >
              <div className="relative w-full max-w-6xl bg-[#0A0A0A] border border-[#D4AF37]/30 flex flex-col lg:flex-row shadow-[0_10px_50px_rgba(0,0,0,0.9)] max-h-[92vh] lg:max-h-[85vh] overflow-hidden">
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 border border-[#D4AF37]/30 bg-[#0A0A0A] text-white hover:text-[#D4AF37] hover:border-[#D4AF37] flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close fullscreen gallery"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left Side: Cinema Frame Image */}
                <div className="w-full lg:w-3/5 bg-black flex items-center justify-center relative min-h-[300px] lg:min-h-full">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    className="w-full h-full object-cover lg:object-contain object-center"
                  />
                  
                  {/* Aspect Ratio Markings */}
                  <div className="absolute bottom-3 left-4 text-[9px] font-mono tracking-widest text-[#BDBDBD]/60">
                    SAFE FRAME LENS RATIO: 4:5 CHRONO
                  </div>
                </div>

                {/* Right Side: Fine Art Gallery Metadata */}
                <div className="w-full lg:w-2/5 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-[#D4AF37]/20 flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-geometric text-[#D4AF37] uppercase tracking-[0.2em]">
                          {activeItem.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#BDBDBD]">
                          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>RELEASED: {activeItem.year}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-3xl md:text-4xl font-serif text-white tracking-wide border-b border-[#D4AF37]/10 pb-4">
                        {activeItem.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#BDBDBD] font-sans leading-relaxed">
                      {activeItem.description}
                    </p>

                    {/* Camera and Retouch Technique Specs */}
                    {activeItem.details && (
                      <div className="space-y-3 bg-[#0E0E0E] p-4 border border-[#D4AF37]/10">
                        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#D4AF37] block">
                          PRODUCTION SPECS & METADATA
                        </span>
                        <ul className="space-y-2">
                          {activeItem.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-center gap-2 text-xs text-[#BDBDBD] font-mono">
                              <span className="w-1 h-1 bg-[#D4AF37]" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-8 space-y-6">
                    <div className="flex justify-between items-center text-xs font-mono border-t border-[#D4AF37]/10 pt-4 text-[#BDBDBD]">
                      <span>CHRONICLE PATH</span>
                      <span className="text-[#D4AF37]">{activeItem.client}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => {
                          setActiveItem(null);
                          document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="py-3 bg-[#D4AF37] hover:bg-white text-black font-semibold text-[10px] uppercase tracking-[0.2em] transition-all text-center cursor-pointer"
                      >
                        Book Same Style
                      </button>
                      <button
                        onClick={() => setActiveItem(null)}
                        className="py-3 border border-[#FFFFFF]/20 hover:border-[#D4AF37] text-[#FFFFFF] hover:text-[#D4AF37] bg-transparent text-[10px] uppercase tracking-[0.2em] transition-all text-center cursor-pointer"
                      >
                        Keep Browsing
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
