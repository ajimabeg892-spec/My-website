/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Camera, PhoneCall, Sparkles } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height offset
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { label: "Home", id: "hero-section" },
    { label: "Portfolio", id: "portfolio-section" },
    { label: "Services", id: "services-section" },
    { label: "About", id: "about-section" },
    { label: "Experience", id: "testimonials-section" },
    { label: "Contact", id: "contact-section" }
  ];

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0E0E0E]/92 backdrop-blur-xl border-b border-[#D4AF37]/20 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Frame */}
          <button
            onClick={() => scrollToSection("hero-section")}
            className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group"
          >
            <div className="relative w-10 h-10 border border-[#D4AF37] rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <Camera className="w-5 h-5 text-[#D4AF37] transition-all duration-500 group-hover:rotate-12" />
              <div className="absolute inset-0 bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#BDBDBD] font-sans">
                The Premium
              </span>
              <span className="text-lg font-serif tracking-[0.18em] text-white leading-tight font-semibold flex items-center gap-1">
                GOLDEN <span className="text-[#D4AF37]">STUDIO</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs uppercase tracking-[0.2em] text-[#BDBDBD] hover:text-white transition-colors duration-300 relative py-1 focus:outline-none cursor-pointer font-sans"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Call-to-Action Premium Button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => scrollToSection("booking-section")}
              className="relative px-6 py-2.5 rounded-none font-sans text-[11px] uppercase tracking-[0.2em] font-medium text-[#0A0A0A] bg-[#D4AF37] transition-all duration-300 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_25px_rgba(255,255,255,0.2)] hover:scale-[1.02] cursor-pointer"
            >
              Book Session
            </button>
          </div>

          {/* Mobile Hamburguer Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-white p-1 hover:text-[#D4AF37] transition-colors focus:outline-none cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Slideout Premium Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/98 backdrop-blur-2xl flex flex-col justify-between p-8"
          >
            {/* Top Bar inside drawer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center">
                  <Camera className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-serif tracking-[0.15em] text-white">
                    GOLDEN STUDIO
                  </span>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors p-1 cursor-pointer focus:outline-none"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Centered Navigation Stack */}
            <nav className="flex flex-col items-center justify-center gap-8 my-auto">
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-lg uppercase tracking-[0.25em] font-serif text-[#BDBDBD] hover:text-[#D4AF37] transition-colors focus:outline-none"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Bottom Drawer CTA Frames */}
            <div className="flex flex-col gap-4 text-center items-center">
              <button
                onClick={() => scrollToSection("booking-section")}
                className="w-full py-4 text-xs font-sans uppercase tracking-[0.2em] font-semibold text-black bg-[#D4AF37] text-center filter drop-shadow-[0_4px_10px_rgba(212,175,55,0.3)] cursor-pointer"
              >
                Schedule A Shoot
              </button>
              <div className="flex items-center gap-2 text-[10px] tracking-wider text-[#BDBDBD] uppercase font-mono">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                Capture Luxury Keepsakes
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
