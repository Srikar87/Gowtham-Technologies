"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How much does device diagnosis cost at Gowtham Technologies?",
      answer: "We offer completely FREE basic device diagnosis! We inspect your laptop or desktop and check for obvious flaws without any charge. For deep hardware and chip-level inspection that requires motherboard disassembly and multi-meter tracing, we charge a very nominal diagnostics fee of ₹200 to ₹300, which is fully waived if you proceed with our repair service.",
    },
    {
      question: "How long does a typical laptop or motherboard repair take?",
      answer: "Standard repairs like screen replacements, keyboard swaps, RAM upgrades, and OS installations are completed on the SAME DAY (within 2-4 hours). Complex chip-level motherboard repairs, BGA GPU reballing, and advanced data recovery jobs usually take 24 to 48 hours depending on circuit complexity and availability of dedicated spares.",
    },
    {
      question: "Can you recover files from a completely dead or water-damaged hard drive or SSD?",
      answer: "Yes, we are data recovery specialists in Vijayawada! We have advanced logical and hardware-level recovery tools that allow us to bypass corrupt firmware, transplant controllers, and extract critical business files, databases, and family photos from water-damaged, dropped, or dead drives.",
    },
    {
      question: "Do you repair dead motherboards that other service centers declared 'irreparable'?",
      answer: "Absolutely! Most local service centers only do 'card-swapping' (replacing the whole motherboard). We specialize in precision micro-soldering and chip-level diagnostics. We trace short circuits under a microscope, replace burnt MOSFETs, switch power controllers (ICs), and flash corrupted BIOS firmware to bring 'dead' boards back to life at a fraction of a replacement cost.",
    },
    {
      question: "Do you provide a warranty on your chip-level repair services?",
      answer: "Yes! We stand behind the quality of our work. All our chip-level repairs, BGA reworks, and component replacements come with a solid 30-day to 90-day service warranty. If the same issue recurs within the warranty window, we will fix it for free or refund your money.",
    },
    {
      question: "My laptop gets extremely hot and shuts down. Can you fix it?",
      answer: "Yes, this is usually caused by clogged vents and dried thermal paste. We offer a comprehensive Thermal Overhaul: we completely clean the dust build-up in the heatsink radiator, clean and lubricate the cooling fan, and replace standard thermal paste with premium, high-conductivity carbon/thermal pads. This drops temperatures by 15-25°C immediately.",
    },
    {
      question: "Do you use genuine, original components for replacement?",
      answer: "Yes, we use 100% genuine and high-grade OEM spare parts. Whether it is an original battery, keyboard, display screen, power adapter, or a micro-IC controller for motherboards, we source directly from authorized distributors. This ensures durability, stable power levels, and matches the manufacturer's performance specifications.",
    },
    {
      question: "Can you unlock BIOS or Windows startup passwords if I forgot them?",
      answer: "Yes, we provide legal firmware-level unlocking for BIOS passwords, HDD passwords, and Windows administrator accounts. Please note that for security and legal reasons, you must provide valid proof of ownership (bill or ID) before we perform any unlock operations.",
    },
    {
      question: "What is BGA reballing, and why is it needed for laptops/GPUs?",
      answer: "BGA (Ball Grid Array) chips (like GPUs or CPUs) are soldered to motherboards via hundreds of tiny solder balls. Over time, thermal expansions cause these balls to crack, causing display lines, blue screens, or absolute black screens. Reballing is the delicate process of unsoldering the chip using our advanced BGA station, cleaning the contacts, applying fresh high-grade solder balls, and re-soldering it with microscopic precision.",
    },
    {
      question: "Do you accept repair shipments from other computer dealer shops outside Vijayawada?",
      answer: "Yes! We act as the primary wholesale chip-level repair partner for over 100+ computer shops, mobile dealers, and local technicians across Krishna, Guntur, and NTR districts. If you own a computer service shop or mobile center, you can courier/ship dead motherboards to us for high-end repair at special dealer/wholesale rates.",
    },
  ];

  return (
    <div className="space-y-4 w-full max-w-4xl mx-auto">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl glass transition-all duration-300 overflow-hidden ${
              isOpen
                ? "glass-blue border-accent-blue/30 shadow-[0_0_20px_rgba(59,130,246,0.05)]"
                : "hover:border-white/10"
            }`}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <HelpCircle
                  className={`w-5 h-5 flex-shrink-0 transition-colors ${
                    isOpen ? "text-accent-blue" : "text-zinc-500"
                  }`}
                />
                <span className="font-bold text-sm md:text-base text-white leading-snug">
                  {faq.question}
                </span>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className={`p-1 rounded-full ${
                  isOpen ? "bg-accent-blue/15 text-accent-blue" : "text-zinc-400"
                }`}
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="px-5 pb-5 pt-1 text-sm text-zinc-400 font-normal leading-relaxed border-t border-white/5 pl-13">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
