/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Facebook, Video, Send, CheckCircle2, Ticket, Printer, Clock } from "lucide-react";
import { SERVICE_TIERS } from "../data";

export default function BookingAndContact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceId: SERVICE_TIERS[0].id,
    preferredDate: "",
    location: "studio",
    notes: ""
  });

  const [contactMessage, setContactMessage] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [bookingInvoice, setBookingInvoice] = useState<any | null>(null);
  const [msgSent, setMsgSent] = useState(false);

  const selectedSvcTier = SERVICE_TIERS.find((s) => s.id === formData.serviceId) || SERVICE_TIERS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.preferredDate) {
      alert("Please fill out all high priority fields to confirm your reserve slot.");
      return;
    }

    // Generate simulated luxury receipt credentials
    const invoiceNum = `GDS-${Math.floor(Math.random() * 90000) + 10000}`;
    setBookingInvoice({
      invoiceNumber: invoiceNum,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      serviceName: selectedSvcTier.title,
      priceStarts: selectedSvcTier.priceStarts,
      preferredDate: formData.preferredDate,
      location: formData.location === "studio" ? "Signature Golden Studio (New York)" : "Custom On-Location Capture Pool",
      notes: formData.notes || "No bespoke details requested",
      timestamp: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.name || !contactMessage.email || !contactMessage.message) {
      alert("Please supply your name, email and message.");
      return;
    }
    setMsgSent(true);
    setTimeout(() => {
      setMsgSent(false);
      setContactMessage({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <>
      {/* 1. INTERACTIVE SYSTEM RESERVATION SECTION */}
      <section
        id="booking-section"
        className="relative bg-[#0E0E0E] py-24 md:py-32 overflow-hidden border-b border-[#D4AF37]/20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 border border-[#D4AF37]/20 bg-black/60">
            
            {/* Left Cover explanation */}
            <div className="lg:col-span-5 p-10 md:p-14 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 text-left flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-[#D4AF37] text-[10px] font-mono tracking-[4px] uppercase block mb-2 font-bold">
                  RESERVATION SUITE
                </span>
                <h2 className="text-4xl font-serif text-white tracking-tight leading-none">
                  Secure Your <br />
                  <span className="italic text-[#D4AF37]">Studio Session</span>
                </h2>
                <div className="w-16 h-[1.5px] bg-[#D4AF37] mt-3" />
                
                <p className="text-xs sm:text-sm text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light pt-3">
                  Please schedule your booking below. Once we register your preferred date, our Creative Director will reach out within 12 hours via email or WhatsApp to initiate wardrobe coordinating.
                </p>
              </div>

              <div className="space-y-4 mt-8">
                <p className="text-[10px] text-white/50 font-mono tracking-widest uppercase">
                  VIP ASSISTANCE DIRECTORY
                </p>
                <div className="text-[11px] text-[#BDBDBD] font-mono space-y-1">
                  <p>CONCIERGE DESK: concierge@thegoldenstudio.com</p>
                  <p>SUPPORT HOURS: 09:00 AM – 08:00 PM EST</p>
                </div>
              </div>
            </div>

            {/* Right container: Interactive form vs Digital Invoice */}
            <div className="lg:col-span-7 p-8 md:p-12 text-left relative min-h-[500px]">
              <AnimatePresence mode="wait">
                {!bookingInvoice ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleBookingSubmit}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Client Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        placeholder="e.g. Katherine Sterling"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        placeholder="katherine@vanderbilt-capital.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        placeholder="+1 (555) 0192-384"
                      />
                    </div>

                    {/* Service Dropdown */}
                    <div>
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Coverage Tier *
                      </label>
                      <select
                        value={formData.serviceId}
                        onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        {SERVICE_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.title} ({tier.priceStarts})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Prefer Date */}
                    <div>
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    {/* Shoot Location */}
                    <div className="sm:col-span-2">
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Shoot Location *
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, location: "studio" })}
                          className={`py-3 text-[10px] uppercase font-mono tracking-widest border focus:outline-none ${
                            formData.location === "studio"
                              ? "bg-[#D4AF37] text-black border-[#D4AF37] font-semibold"
                              : "bg-[#111111] border-white/10 text-[#BDBDBD]"
                          }`}
                        >
                          Downtown Studio
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, location: "on-location" })}
                          className={`py-3 text-[10px] uppercase font-mono tracking-widest border focus:outline-none ${
                            formData.location === "on-location"
                              ? "bg-[#D4AF37] text-black border-[#D4AF37] font-semibold"
                              : "bg-[#111111] border-white/10 text-[#BDBDBD]"
                          }`}
                        >
                          On-Location Pool
                        </button>
                      </div>
                    </div>

                    {/* Special requests notes */}
                    <div className="sm:col-span-2">
                      <label className="text-[9px] uppercase tracking-[3px] text-[#D4AF37] block mb-2 font-bold font-mono">
                        Creative Notes & Styling Specifications
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        rows={3}
                        className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                        placeholder="Mention any custom moods, wardrobe ideas, lighting backdrops or locations notes..."
                      />
                    </div>

                    <div className="sm:col-span-2 pt-4">
                      <button
                        type="submit"
                        className="w-full py-4 text-xs font-sans uppercase font-bold tracking-[3px] text-black bg-[#D4AF37] hover:bg-white transition-all cursor-pointer"
                      >
                        Request Appointment Slot
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="border border-[#D4AF37] bg-[#0E0E0E] p-8 layout-invoice text-left space-y-6 flex flex-col justify-between"
                  >
                    <div className="border-b border-[#D4AF37]/30 pb-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Ticket className="w-5 h-5 text-[#D4AF37]" />
                          <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold">
                            SLOT ASSIGNED & CONFIRMED
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-white/50">{bookingInvoice.timestamp}</span>
                      </div>

                      <h3 className="text-xl font-serif text-white tracking-wide">
                        The Golden Studio Booking Voucher
                      </h3>
                      <p className="text-[10px] font-mono text-[#D4AF37] tracking-widest mt-1">
                        SPECIFICATE ID: {bookingInvoice.invoiceNumber}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-[11px] font-sans">
                      <div>
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">PATRON NAME</span>
                        <span className="text-white font-medium mt-0.5 block">{bookingInvoice.fullName}</span>
                      </div>
                      <div>
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">SELECTED TIER</span>
                        <span className="text-white font-medium mt-0.5 block text-[#D4AF37]">{bookingInvoice.serviceName}</span>
                      </div>
                      <div>
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">CONTACT EMAIL</span>
                        <span className="text-white font-medium mt-0.5 block truncate">{bookingInvoice.email}</span>
                      </div>
                      <div>
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">RESERVED DATE</span>
                        <span className="text-white font-medium mt-0.5 block">{bookingInvoice.preferredDate}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">RECORDED LOCATION</span>
                        <span className="text-white font-medium mt-0.5 block">{bookingInvoice.location}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-white/40 uppercase block text-[8px] font-mono tracking-widest">BESPOKE NOTES</span>
                        <p className="text-[#BDBDBD] text-[10px] italic leading-tight mt-1">{bookingInvoice.notes}</p>
                      </div>
                    </div>

                    <div className="border-t border-[#D4AF37]/20 pt-6 flex flex-col sm:flex-row items-center gap-4">
                      <button
                        onClick={() => {
                          window.print();
                        }}
                        className="w-full sm:w-1/2 py-3 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors font-mono uppercase text-[9px] tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print Hard Copy
                      </button>
                      <button
                        onClick={() => {
                          setBookingInvoice(null);
                        }}
                        className="w-full sm:w-1/2 py-3 bg-[#111111] hover:bg-zinc-800 text-white transition-colors font-mono uppercase text-[9px] tracking-widest text-center cursor-pointer"
                      >
                        Book Different Session
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CONTACT BRAND HUB & VECTOR MAP SECTION */}
      <section
        id="contact-section"
        className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden border-b border-[#D4AF37]/20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 border border-[#D4AF37]/20">
            
            {/* Left side: Coordinates and Form */}
            <div className="lg:col-span-7 bg-[#0F0F0F] p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 text-left flex flex-col justify-between">
              <div>
                <span className="text-[#D4AF37] text-[10px] font-mono tracking-[4px] uppercase block mb-3 font-bold">
                  GENERAL INQUIRIES
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
                  Contact The <span className="italic text-[#D4AF37]">Main Office</span>
                </h2>
                <div className="w-12 h-[1px] bg-[#D4AF37] mt-3 mb-8" />

                {/* Micro form */}
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={contactMessage.name}
                      onChange={(e) => setContactMessage({ ...contactMessage, name: e.target.value })}
                      className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={contactMessage.email}
                      onChange={(e) => setContactMessage({ ...contactMessage, email: e.target.value })}
                      className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your creative project concept in 1-2 lines..."
                    value={contactMessage.message}
                    onChange={(e) => setContactMessage({ ...contactMessage, message: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                  />

                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors text-[10px] font-sans font-bold uppercase tracking-[2px] cursor-pointer"
                  >
                    {msgSent ? "Message Forwarded" : "Dispatch Message"}
                  </button>

                  <AnimatePresence>
                    {msgSent && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-emerald-400 font-mono text-[9px] tracking-wider uppercase mt-4"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>TRANSIT OUT // DISPATCH COMPLETE</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>

              {/* Direct address elements */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 mt-12 border-t border-[#D4AF37]/10 text-white font-sans text-xs">
                <div className="space-y-1">
                  <span className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider block">STUDIO GATE</span>
                  <p className="text-[#BDBDBD] font-light leading-snug">
                    726 Broadway Suite 416<br />Greenwich Village, NY
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider block">VOICE CONNECTOR</span>
                  <p className="text-[#BDBDBD] font-light">
                    Office: +1 (555) 012-3456<br />Mobile: +1 (555) 012-3459
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider block">GLOBAL MAILS</span>
                  <p className="text-[#BDBDBD] font-light">
                    info@thegoldenstudio.com<br />press@thegoldenstudio.com
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: High-contrast Dark Vector HUD Map Representation */}
            <div className="lg:col-span-5 relative bg-neutral-950 p-8 flex flex-col justify-between overflow-hidden min-h-[350px] text-left select-none">
              {/* Coordinates Grid Overlay */}
              <div className="absolute inset-0 z-0 bg-[#080808] opacity-90" />
              
              {/* Customized Vector Drawing of a styled map system */}
              <div className="absolute inset-0 z-1 pointer-events-none flex items-center justify-center opacity-30">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  {/* Grid overlay */}
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />
                  <line x1="0" y1="300" x2="400" y2="300" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />
                  
                  <line x1="100" y1="0" x2="100" y2="400" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />
                  <line x1="300" y1="0" x2="300" y2="400" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="5,10" />

                  {/* Concentric rings representing range */}
                  <circle cx="200" cy="200" r="140" stroke="#d4af37" strokeWidth="0.5" fill="none" />
                  <circle cx="200" cy="200" r="80" stroke="#d4af37" strokeWidth="1" strokeDasharray="3,6" fill="none" />
                  <circle cx="200" cy="200" r="30" stroke="#d4af37" strokeWidth="1.5" fill="none" />

                  {/* Street grid vectors (procedural visual aesthetic) */}
                  <path d="M 50,20 L 350,380" stroke="#333" strokeWidth="3" />
                  <path d="M 30,150 L 380,150" stroke="#333" strokeWidth="4" />
                  <path d="M 180,20 L 180,380" stroke="#333" strokeWidth="4" />
                  <path d="M 220,50 L 220,380" stroke="#333" strokeWidth="3" />
                  <path d="M 50,320 L 350,120" stroke="#555" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Glowing Landmark Dot */}
              <div className="absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] z-2 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center bg-black animate-pulse">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="mt-2 bg-[#0A0A0A]/90 border border-[#D4AF37]/40 px-3 py-1.5 text-[8px] font-mono text-[#D4AF37] tracking-[2px] uppercase">
                  THE GOLDEN STUDIO HQ
                </div>
              </div>

              {/* HUD labels bottom panel info */}
              <div className="relative z-10 space-y-6 pt-4 w-full flex flex-col justify-between h-full">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#D4AF37] tracking-[4px] uppercase block">
                    MAP LOCATOR MODE_07
                  </span>
                  <span className="text-[8px] text-[#BDBDBD] block font-mono">
                    COORDINATES: lat: 40.72911 // long: -73.99263
                  </span>
                </div>

                <div className="bg-[#0A0A0A] border border-white/5 p-4 space-y-2 mt-auto">
                  <p className="text-[9px] font-mono tracking-widest text-white/50 uppercase">PATRON PARKING ACCESSIBILITY</p>
                  <p className="text-[10px] text-[#BDBDBD] leading-normal font-light">
                    VIP valet available inside Broadway lot entrance keys. Reserved slots can be pre-cleared by indicating license specs in the custom booking form notes above.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
