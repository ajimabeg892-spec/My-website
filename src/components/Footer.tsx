/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Camera, Instagram, Facebook, ArrowUp, Mail, Sparkles, MapPin } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const instagramMocks = [
    {
      id: "ig-1",
      imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=200",
      caption: "#chateau-vows"
    },
    {
      id: "ig-2",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      caption: "#golden-hour"
    },
    {
      id: "ig-3",
      imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
      caption: "#vogue-mono"
    },
    {
      id: "ig-4",
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200",
      caption: "#macro-luxury"
    }
  ];

  return (
    <footer
      id="app-footer"
      className="bg-[#0A0A0A] border-t border-[#D4AF37]/30 text-white pt-20 pb-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Grid structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Logo Brand Descriptor Block */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-serif text-2xl font-semibold">
                G
              </div>
              <h3 className="font-serif text-2xl tracking-[0.2em] text-[#D4AF37] font-semibold">
                THE GOLDEN <span className="text-white">STUDIO</span>
              </h3>
            </div>
            <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light max-w-sm">
              An uncompromised fine-art production collective dedicated to medium-format detail, premium client coordination, and timeless, cinematic portraits.
            </p>
            <div className="flex items-center gap-4 text-[#BDBDBD]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-all cursor-pointer"
                aria-label="Visit us on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-all cursor-pointer"
                aria-label="Visit us on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>@thegoldenstudio</span>
              </div>
            </div>
          </div>

          {/* Location Branches directory hubs */}
          <div className="lg:col-span-4 text-left grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono tracking-[4px] uppercase text-[#D4AF37] font-bold">
                UNITED STATES OFFICE
              </h4>
              <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light">
                New York Manhattan Hub<br />
                726 Broadway Suite 416<br />
                NY 10003, United States
              </p>
              <div className="text-[9px] font-mono text-[#D4AF37] tracking-wider uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>active office</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-mono tracking-[4px] uppercase text-white/40 font-bold">
                EUROPEAN REPRESENTATION
              </h4>
              <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light">
                Paris Rive Gauche Branch<br />
                14 Rue de l&apos;Université<br />
                75007 Paris, France
              </p>
              <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light">
                London Mayfair Desk<br />
                42 Bruton Place<br />
                W1J 6NP London, UK
              </p>
            </div>
          </div>

          {/* Instagram Feed Grid showcase */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="text-[10px] font-mono tracking-[4px] uppercase text-[#D4AF37] font-bold">
              INSTAGRAM CORRESPONDENCE
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {instagramMocks.map((post) => (
                <div
                  key={post.id}
                  className="relative group aspect-square overflow-hidden border border-white/10 cursor-pointer bg-neutral-900"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Instagram className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-[#BDBDBD] font-sans italic tracking-wide">
              Tap any frame to view active highlights & camera settings profiles.
            </p>
          </div>

        </div>

        {/* Bottom copyright line, layout balance */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] font-mono tracking-[2px] uppercase text-black font-bold h-12 bg-[#D4AF37] px-8 border border-t-0 border-[#D4AF37]">
          <span>&copy; {new Date().getFullYear()} The Golden Studio</span>
          <span className="hidden md:inline text-black/60">LUXURY VISUAL ARTISTRY</span>
          <button
            onClick={handleScrollToTop}
            className="text-black hover:text-[#0A0A0A] bg-transparent flex items-center gap-1 cursor-pointer focus:outline-none"
            aria-label="Back to top scroll"
          >
            <span>TOP SHUTTER</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
