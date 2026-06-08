/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import EquipmentSection from "./components/EquipmentSection";
import About from "./components/About";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    
    // Smooth scrolling alignment calculations
    const element = document.getElementById("booking-section");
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
    <div
      id="app-root-frame"
      className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-white border-[12px] border-[#0D0D0D] overflow-x-hidden relative"
    >
      {/* Absolute top hairline brand marker */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent z-[60]" />

      {/* Floating brand navigation header block */}
      <Header />

      {/* Primary Cinematic layout modules */}
      <main className="flex-grow">
        <Hero />
        <Portfolio />
        <EquipmentSection />
        <About />
        <Services onSelectService={handleSelectService} />
        <Stats />
        <Testimonials />
        <Booking selectedServiceId={selectedServiceId} />
        <Contact />
      </main>

      {/* Ground luxury branch index and footer tags */}
      <Footer />
    </div>
  );
}
