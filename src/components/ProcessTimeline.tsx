"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Search,
  MessageSquare,
  Wrench,
  ShieldCheck,
  Truck,
} from "lucide-react";

interface Step {
  step: string;
  title: string;
  icon: React.ReactNode;
  desc: string;
}

export default function ProcessTimeline() {
  const steps: Step[] = [
    {
      step: "01",
      title: "Contact Us",
      icon: <PhoneCall className="w-6 h-6 text-accent-blue" />,
      desc: "Call or WhatsApp us. Describe the symptoms of your laptop or desktop.",
    },
    {
      step: "02",
      title: "Device Diagnosis",
      icon: <Search className="w-6 h-6 text-accent-green" />,
      desc: "Bring the device to our lab or send it. We run tests to isolate the component level issues.",
    },
    {
      step: "03",
      title: "Issue Explanation",
      icon: <MessageSquare className="w-6 h-6 text-accent-blue" />,
      desc: "We explain the root cause, cost estimation, and time needed before initiating the repair.",
    },
    {
      step: "04",
      title: "Repair Process",
      icon: <Wrench className="w-6 h-6 text-accent-green" />,
      desc: "Expert micro-soldering, chip replacements, and BGA reworks take place in our lab.",
    },
    {
      step: "05",
      title: "Testing & Quality Check",
      icon: <ShieldCheck className="w-6 h-6 text-accent-blue" />,
      desc: "Rigorous thermal load, memory stability, and voltage tests to guarantee a bulletproof repair.",
    },
    {
      step: "06",
      title: "Delivery",
      icon: <Truck className="w-6 h-6 text-accent-green" />,
      desc: "Collect your repaired device. Enjoy our service assurance and warranty.",
    },
  ];

  return (
    <div className="relative w-full max-w-5xl mx-auto py-12 px-4">
      {/* Central Connector line for larger screens */}
      <div className="absolute left-[50%] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-green to-accent-blue/10 transform -translate-x-[50%] hidden md:block" />

      <div className="space-y-12 md:space-y-24">
        {steps.map((s, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={s.step}
              className={`flex flex-col md:flex-row items-center justify-between w-full relative ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Central node bullet */}
              <div className="absolute left-4 md:left-[50%] top-6 md:top-1/2 transform -translate-x-[50%] -translate-y-1/2 z-10 hidden md:block">
                <motion.div
                  className={`w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border-2 ${
                    isEven ? "border-accent-blue" : "border-accent-green"
                  } shadow-[0_0_15px_rgba(59,130,246,0.3)]`}
                  whileInView={{ scale: [0.8, 1.2, 1] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <span className="text-xs font-mono font-bold text-white">
                    {s.step}
                  </span>
                </motion.div>
              </div>

              {/* Grid content card */}
              <motion.div
                className={`w-full md:w-[44%] p-6 rounded-2xl glass transition-all duration-300 ${
                  isEven
                    ? "glass-blue hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                    : "glass-green hover:shadow-[0_0_20px_rgba(34,197,94,0.1)]"
                }`}
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-slate-900/90 rounded-xl border border-white/5 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                      Step {s.step}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-0.5">
                      {s.title}
                    </h4>
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {s.desc}
                </p>
              </motion.div>

              {/* Spacer on the other side */}
              <div className="w-[44%] hidden md:block" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
