"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Action Buttons for Desktop / Tablet / Mobile */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 transition-all duration-300 ${
          show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919014386595?text=Hi%20Gowtham%20Technologies,%20I%20need%20assistance%20with%20my%20device."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300 hover:scale-110 relative group cursor-pointer"
          aria-label="Contact on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30 pointer-events-none"></span>
          <MessageSquare className="w-6 h-6 fill-white stroke-none" />
          
          {/* Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 glass border-emerald-500/20 text-xs text-white font-mono px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>

        {/* Call Button */}
        <a
          href="tel:9014386595"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-110 relative group cursor-pointer"
          aria-label="Call Now"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20 pointer-events-none"></span>
          <Phone className="w-6 h-6 fill-white stroke-none" />

          {/* Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 glass border-blue-500/20 text-xs text-white font-mono px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Call Specialist
          </span>
        </a>
      </div>

      {/* Mobile Sticky Quick Action Bar at very bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-md border-t border-white/10 grid grid-cols-2 h-16 md:hidden shadow-[0_-5px_25px_rgba(0,0,0,0.5)]">
        <a
          href="tel:9014386595"
          className="flex items-center justify-center gap-2 text-white border-r border-white/5 font-bold hover:bg-slate-900 active:bg-slate-800 transition-colors"
        >
          <Phone className="w-5 h-5 text-accent-blue fill-accent-blue" />
          <span className="text-sm font-mono tracking-wide">CALL NOW</span>
        </a>
        <a
          href="https://wa.me/919014386595?text=Hi%20Gowtham%20Technologies,%20I%20need%20assistance%20with%20my%20device."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-white font-bold bg-emerald-600/10 hover:bg-emerald-600/20 active:bg-emerald-600/30 transition-colors"
        >
          <MessageSquare className="w-5 h-5 text-emerald-400 fill-emerald-400" />
          <span className="text-sm font-mono tracking-wide">WHATSAPP</span>
        </a>
      </div>
    </>
  );
}
