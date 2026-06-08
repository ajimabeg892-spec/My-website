/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, CheckCircle } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      // Save locally as simulation
      const savedMessages = JSON.parse(localStorage.getItem("golden_messages") || "[]");
      savedMessages.push({
        id: `msg-${Date.now()}`,
        name,
        email,
        message,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem("golden_messages", JSON.stringify(savedMessages));

      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <section
      id="contact-section"
      className="relative bg-[#0A0A0A] py-24 px-6 md:px-12 border-b border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border border-[#D4AF37]/25 bg-[#0F0F0F] overflow-hidden">
          
          {/* Left Block: Premium Contact Coordinates & Stylized Luxury Map */}
          <div className="lg:col-span-6 p-8 md:p-12 space-y-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 bg-[#0E0E0E]">
            <div className="space-y-6">
              <span className="text-[10px] font-geometric uppercase tracking-[0.3em] text-[#D4AF37] block">
                GLOBAL HEADQUARTERS
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif text-white leading-tight">
                Get in Touch With <br />
                <span className="italic text-[#D4AF37]">The Curators</span>
              </h2>
              <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed font-light max-w-md">
                Our global team coordinates projects dynamically across cultural capitals. Give us a ring, dispatch an email, or submit a message below.
              </p>
            </div>

            {/* Aesthetic, Stylized Dark Abstract Map representation of prime locations */}
            <div className="relative h-48 bg-black border border-[#D4AF37]/15 flex items-center justify-center overflow-hidden my-6 group">
              <div className="absolute inset-0 bg-radial-[circle_at_center,_#0A0A0A_20%,_#151515_100%] opacity-90" />
              
              {/* Fake abstract SVG street matrix lines */}
              <svg className="absolute inset-0 w-full h-full opacity-10 stroke-[#D4AF37]" viewBox="0 0 400 200">
                <line x1="0" y1="40" x2="400" y2="40" strokeWidth="1" />
                <line x1="0" y1="120" x2="400" y2="120" strokeWidth="1.5" />
                <line x1="120" y1="0" x2="120" y2="200" strokeWidth="1" />
                <line x1="280" y1="0" x2="280" y2="200" strokeWidth="1.5" />
                <circle cx="280" cy="120" r="40" fill="none" strokeWidth="1" strokeDasharray="3,3" />
              </svg>

              {/* Pulsing indicator targets resembling GPS anchor points */}
              <div className="absolute left-[30%] top-[30%] flex flex-col items-center">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
                </span>
                <span className="text-[8px] font-mono tracking-widest text-[#BDBDBD] mt-1">NEW YORK</span>
              </div>

              <div className="absolute left-[70%] top-[60%] flex flex-col items-center">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
                <span className="text-[8px] font-mono tracking-widest text-[#D4AF37] mt-1">PARIS BASE</span>
              </div>

              <div className="absolute bottom-2 left-4 text-[9px] font-mono text-[#BDBDBD]/60 tracking-widest">
                GEOMETRIC LATITUDE: COORDINATES ENGAGED
              </div>
            </div>

            {/* Grid Coordinates Contact Info */}
            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[#BDBDBD]">45 Rockefeller Plaza, Manhattan, NY 10111</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="mailto:info@thegoldenstudio.com" className="text-white hover:text-[#D4AF37] transition-colors font-mono">
                  INFO@THEGOLDENSTUDIO.COM
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[#BDBDBD] font-mono">+1 (555) 012-3456</span>
              </div>
            </div>

            {/* Social Anchor points */}
            <div className="flex gap-4 pt-6 mt-4 border-t border-[#D4AF37]/15">
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] hover:text-white transition-all rounded-full" aria-label="Instagram handle">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] hover:text-white transition-all rounded-full" aria-label="Facebook account">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] hover:text-white transition-all rounded-full" aria-label="Twitter stream">
                <Twitter className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Block: Instant Message Form */}
          <div className="lg:col-span-6 p-8 md:p-12 space-y-6 flex flex-col justify-center">
            <h3 className="text-2xl font-serif text-white tracking-wide">
              Direct Briefing Channels
            </h3>
            <p className="text-xs text-[#BDBDBD] font-sans">
              Have a simple query or collaborative editorial opportunity in mind? Complete the form to establish instant asynchronous direct messaging.
            </p>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-widest text-[#BDBDBD] block">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sterling Cooper"
                  className="w-full bg-[#141414] border border-[#D4AF37]/20 focus:border-[#D4AF37] text-xs text-white px-4 py-3 outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-widest text-[#BDBDBD] block">Mailbox Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sterling@executive.com"
                  className="w-full bg-[#141414] border border-[#D4AF37]/20 focus:border-[#D4AF37] text-xs text-white px-4 py-3 outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-widest text-[#BDBDBD] block">Detailed Inquiry</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what beauty or product coordinates you wish to explore."
                  rows={4}
                  className="w-full bg-[#141414] border border-[#D4AF37]/20 focus:border-[#D4AF37] text-xs text-white px-4 py-3 outline-none transition-colors resize-none mb-1"
                />
              </div>

              {isSent && (
                <div className="flex items-center gap-2 p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Brief dispatch success. Our curators will respond within 12 hours.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 bg-[#D4AF37] hover:bg-white text-black font-semibold text-xs font-geometric uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {isSending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting briefing...</span>
                  </>
                ) : (
                  <>
                    <span>Transmit Briefing</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
