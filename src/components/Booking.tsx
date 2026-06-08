/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, PhoneCall, CheckCircle2, MessageSquare, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { SERVICE_TIERS } from "../data";
import { BookingSubmission } from "../types";

interface BookingProps {
  selectedServiceId: string;
}

export default function Booking({ selectedServiceId }: BookingProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("morning");
  const [location, setLocation] = useState<"studio" | "on-location">("studio");
  const [notes, setNotes] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<BookingSubmission | null>(null);

  // Sync selected service when changed from Services component Click Link
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    } else if (SERVICE_TIERS.length > 0) {
      setServiceId(SERVICE_TIERS[0].id);
    }
  }, [selectedServiceId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !serviceId || !preferredDate) {
      // Basic safeguard
      return;
    }

    setIsSubmitting(true);
    
    // Simulate luxury API broadcast timing
    setTimeout(() => {
      const newSubmission: BookingSubmission = {
        id: `book-${Date.now()}`,
        fullName,
        email,
        phone,
        serviceId,
        preferredDate,
        timeSlot,
        location,
        notes,
        timestamp: new Date().toISOString()
      };

      // Save locally to display pending schedule index
      const savedList = JSON.parse(localStorage.getItem("golden_bookings") || "[]");
      savedList.unshift(newSubmission);
      localStorage.setItem("golden_bookings", JSON.stringify(savedList));

      setLastSubmission(newSubmission);
      setIsSubmitting(false);
      setSubmissionSuccess(true);
    }, 1500);
  };

  const selectedTier = SERVICE_TIERS.find(t => t.id === serviceId);

  // Generates refined custom message detail blocks to draft directly to WhatsApp api link
  const triggerWhatsAppDraft = () => {
    if (!lastSubmission) return;
    
    const baseText = `*THE GOLDEN STUDIO BOOKING REQ* 
-------------------------------
*Client:* ${lastSubmission.fullName}
*Email:* ${lastSubmission.email}
*Phone:* ${lastSubmission.phone}
*Selected Tier:* ${selectedTier?.title || "Signature Session"}
*Date Preferred:* ${lastSubmission.preferredDate}
*Time window:* ${lastSubmission.timeSlot.toUpperCase()}
*Session Backdrop:* ${lastSubmission.location === "studio" ? "Studio Luxury Lounge" : "On-location Estate Space"}
*Custom Concept Notes:* ${lastSubmission.notes || "None Spec"}
-------------------------------
_Req generated automatically from premium online scheduling dashboard._`;

    const encodedText = encodeURIComponent(baseText);
    const whatsappUrl = `https://wa.me/15550123456?text=${encodedText}`;
    
    // Open in safe browser window sandbox path
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking-section"
      className="relative bg-[#0A0A0A] py-24 px-6 md:px-12 border-b border-[#D4AF37]/20"
    >
      {/* Absolute faint linear layout lines to reinforce Geometric structural grid */}
      <div className="absolute inset-y-0 left-12 w-[1px] bg-[#D4AF37]/5 pointer-events-none" />
      <div className="absolute inset-y-0 right-12 w-[1px] bg-[#D4AF37]/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Geometric Section Top Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] uppercase font-geometric tracking-[0.35em] text-[#D4AF37] block">
            SECURE SCHEDULING PORTAL
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-white">
            Reserve Your <span className="italic text-[#D4AF37]">Signature Frame</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto mt-4" />
        </div>

        <div className="bg-[#0E0E0E] border border-[#D4AF37]/25 overflow-hidden shadow-[0_12px_45px_rgba(0,0,0,0.8)]">
          <AnimatePresence mode="wait">
            {!submissionSuccess ? (
              <motion.div
                key="booking-form-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                
                {/* Form column */}
                <form
                  onSubmit={handleSubmit}
                  className="lg:col-span-7 p-8 md:p-12 space-y-6 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20"
                >
                  <h3 className="text-xl font-serif text-white tracking-wide">
                    Appointment Specifications
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Katherine Sterling"
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. kate@vogue.com"
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone phone */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Mobile Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +1 (555) 0192-332"
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      />
                    </div>

                    {/* Service Drops dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Commission Tier *
                      </label>
                      <select
                        required
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      >
                        {SERVICE_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id} className="bg-[#0A0A0A] text-white">
                            {tier.title} ({tier.priceStarts})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Date picker */}
                    <div className="space-y-1.5 sm:col-span-1">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      />
                    </div>

                    {/* Time slots */}
                    <div className="space-y-1.5 sm:col-span-1">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Time Slot *
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors"
                      >
                        <option value="morning">Morning (08:00 - 12:00)</option>
                        <option value="afternoon">Afternoon (12:00 - 15:30)</option>
                        <option value="golden-hour">Golden Hour (15:30 - 18:30)</option>
                        <option value="night">Studio Night Mood (18:30 - 22:00)</option>
                      </select>
                    </div>

                    {/* Location Selection */}
                    <div className="space-y-1.5 sm:col-span-1">
                      <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                        Backdrop Location *
                      </label>
                      <div className="flex border border-[#D4AF37]/25 h-[46px]">
                        <button
                          type="button"
                          onClick={() => setLocation("studio")}
                          className={`flex-1 text-[10px] uppercase tracking-wider font-mono transition-colors focus:outline-none cursor-pointer ${
                            location === "studio"
                              ? "bg-[#D4AF37] text-black font-semibold"
                              : "text-white hover:bg-[#151515]"
                          }`}
                        >
                          Studio
                        </button>
                        <button
                          type="button"
                          onClick={() => setLocation("on-location")}
                          className={`flex-1 text-[10px] uppercase tracking-wider font-mono transition-colors focus:outline-none cursor-pointer ${
                            location === "on-location"
                              ? "bg-[#D4AF37] text-black font-semibold"
                              : "text-white hover:bg-[#151515]"
                          }`}
                        >
                          On Site
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Notes on Concept */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-[#BDBDBD] uppercase block">
                      Creative Vision & Retouch Preference (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. We require a high-key focus with crisp cinematic contrast for a corporate portfolio. Please prepare a dark grey backing setup."
                      rows={3}
                      className="w-full bg-[#121212] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm text-white px-4 py-3 outline-none rounded-none transition-colors resize-none"
                    />
                  </div>

                  {/* Policy and disclaimer */}
                  <div className="flex items-start gap-2 text-[10px] text-[#BDBDBD] font-sans leading-relaxed pt-2">
                    <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <p>
                      Submitting indicates you request to hold your calendar window. Our creative concierge team will verify and draft a binding contract statement with invoice details within 24 hours.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 text-xs font-geometric uppercase tracking-[0.25em] font-semibold text-black bg-[#D4AF37] hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Syncing with Cloud Vault...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Booking Agreement</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                </form>

                {/* Info summary column */}
                <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between bg-[#111111]">
                  <div className="space-y-8">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#D4AF37] rounded-full text-[9px] uppercase tracking-widest font-mono">
                      <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
                      GOLDEN SELECT
                    </div>

                    {selectedTier ? (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono text-[#BDBDBD] tracking-widest uppercase">
                            CURRENT SELECTION SUMMARY
                          </span>
                          <h4 className="text-2xl font-serif text-white">
                            {selectedTier.title}
                          </h4>
                          <span className="text-3xl font-serif text-[#D4AF37] font-semibold block">
                            {selectedTier.priceStarts}
                          </span>
                        </div>

                        <div className="space-y-4 border-t border-[#D4AF37]/10 pt-4">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-[#BDBDBD] font-sans">Session Scope:</span>
                            <span className="text-white font-mono font-medium">{selectedTier.duration}</span>
                          </div>
                          
                          {/* Highlight deliverables bullet preview */}
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono text-[#BDBDBD] tracking-wider uppercase block">
                              HIGHLIGHT DELIVERABLES:
                            </span>
                            <ul className="space-y-2">
                              {selectedTier.deliverables.slice(0, 3).map((item, idx) => (
                                <li key={idx} className="text-xs text-[#BDBDBD] flex items-center gap-2">
                                  <span className="w-1 h-1 bg-[#D4AF37] shrink-0" />
                                  <span className="line-clamp-1">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <p className="text-xs text-[#BDBDBD] font-sans">
                          Select a tier from listed services above to view corresponding detailed portfolio specs.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-[#D4AF37]/10 pt-6 mt-8">
                    <span className="text-[10px] text-[#BDBDBD] font-mono tracking-wider block mb-1">
                      DIRECT PHONE CONCIERGE
                    </span>
                    <p className="text-sm font-serif text-white hover:text-[#D4AF37] transition-colors leading-tight flex items-center gap-2">
                      <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                      +1 (555) 012-3456
                    </p>
                  </div>

                </div>

              </motion.div>
            ) : (
              // Luxury Success state with WhatsApp dispatch options
              <motion.div
                key="booking-success-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 md:p-16 text-center space-y-8 max-w-2xl mx-auto flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-2">
                  <CheckCircle2 className="w-10 h-10 animate-pulse" />
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase">
                    COMMISSION RECEIVED / SECURED
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif text-white">
                    Your session window has been prioritized.
                  </h3>
                  <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed">
                    Thank you, <strong className="text-white">{lastSubmission?.fullName}</strong>. A dedicated curator will confirm your session date ({lastSubmission?.preferredDate}) by emailing <strong className="text-white">{lastSubmission?.email}</strong>.
                  </p>
                </div>

                {/* Live pending indicator resembling professional database sync */}
                <div className="w-full bg-[#111111] p-4 border border-[#D4AF37]/10 text-left space-y-1.5 font-mono text-[10px] text-[#BDBDBD] max-w-md">
                  <div className="flex justify-between border-b border-[#D4AF37]/15 pb-1 text-[#D4AF37]">
                    <span>STATUS: CONTRACT DRAFT PENDING</span>
                    <span className="animate-pulse">● LIVE</span>
                  </div>
                  <div>ID: {lastSubmission?.id}</div>
                  <div>DATE PREF: {lastSubmission?.preferredDate} ({lastSubmission?.timeSlot.toUpperCase()})</div>
                  <div>SECURE KEY: SHA-256 RESOLVED</div>
                </div>

                {/* Instant WhatsApp broadcast */}
                <div className="space-y-4 pt-4 w-full max-w-md">
                  <p className="text-xs text-[#BDBDBD] font-sans">
                    Would you like to instantly broadcast your detailed details directly to our creative director via WhatsApp to accelerate your scheduling review?
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={triggerWhatsAppDraft}
                      className="flex-1 py-3.5 bg-[#25D366] hover:bg-[#20ba56] text-black font-semibold text-xs font-geometric uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-black" />
                      Dispatch WhatsApp
                    </button>
                    
                    <button
                      onClick={() => {
                        setSubmissionSuccess(false);
                        setFullName("");
                        setEmail("");
                        setPhone("");
                        setNotes("");
                      }}
                      className="flex-1 py-3.5 border border-[#FFFFFF]/25 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-colors text-xs font-geometric uppercase tracking-[0.18em] cursor-pointer"
                    >
                      Schedule Another
                    </button>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
