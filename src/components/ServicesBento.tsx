"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Monitor,
  Cpu,
  Database,
  Key,
  Layers,
  ArrowUpCircle,
  CheckCircle,
} from "lucide-react";

interface ServiceItem {
  title: string;
  icon: React.ReactNode;
  desc: string;
  bullets: string[];
  gridClass: string;
  glowClass: string;
  accent: "blue" | "green";
}

export default function ServicesBento() {
  const services: ServiceItem[] = [
    {
      title: "Laptop Repair Services",
      icon: <Laptop className="w-8 h-8 text-accent-blue" />,
      desc: "Fast diagnostics and premium hardware fixes for all major laptop brands.",
      bullets: [
        "Display & Screen Issues",
        "Keyboard & Touchpad Failures",
        "Battery & Charging Problems",
        "Thermal Management & Heating",
      ],
      gridClass: "md:col-span-2 md:row-span-1",
      glowClass: "glass-blue hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      accent: "blue",
    },
    {
      title: "Motherboard & IC Repair",
      icon: <Cpu className="w-8 h-8 text-accent-green" />,
      desc: "Microscopic component repair under precision laboratory environments.",
      bullets: [
        "Short Circuit Repair",
        "IC Replacement & Soldering",
        "Power Section Recovery",
        "BIOS Chip Re-programming",
      ],
      gridClass: "md:col-span-1 md:row-span-2",
      glowClass: "glass-green hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
      accent: "green",
    },
    {
      title: "Data Recovery Specialist",
      icon: <Database className="w-8 h-8 text-accent-blue" />,
      desc: "Advanced recovery for lost data from physically broken or logically corrupted drives.",
      bullets: [
        "Hard Disk Drive Recovery",
        "Solid State Drive (SSD) Recovery",
        "Accidental Deleted Files Recovery",
        "Corrupted Partition Extraction",
      ],
      gridClass: "md:col-span-1 md:row-span-1",
      glowClass: "glass-blue hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      accent: "blue",
    },
    {
      title: "Desktop Service & Assembly",
      icon: <Monitor className="w-8 h-8 text-accent-blue" />,
      desc: "Professional workstation, business PC, and gaming rig support.",
      bullets: [
        "Performance Tuning & Cleanups",
        "Hardware Swaps & Upgrades",
        "OS Installs & Virus Removals",
        "Custom Water-loop Troubleshooting",
      ],
      gridClass: "md:col-span-1 md:row-span-1",
      glowClass: "glass-blue hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      accent: "blue",
    },
    {
      title: "BGA Rework & Reballing",
      icon: <Layers className="w-8 h-8 text-accent-green" />,
      desc: "High-end BGA reballing stations for repairing GPUs and core controllers.",
      bullets: [
        "GPU Reballing & Reflowing",
        "North/South Bridge Repair",
        "Advanced SMT Board Rework",
      ],
      gridClass: "md:col-span-2 md:row-span-1",
      glowClass: "glass-green hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
      accent: "green",
    },
    {
      title: "BIOS & Password Unlocking",
      icon: <Key className="w-8 h-8 text-accent-blue" />,
      desc: "Instant unlock services for locked hardware or firmware blocks.",
      bullets: ["Windows Password Removal", "BIOS Firmware Password Reset"],
      gridClass: "md:col-span-1 md:row-span-1",
      glowClass: "glass-blue hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      accent: "blue",
    },
    {
      title: "Speed Upgrades & SSDs",
      icon: <ArrowUpCircle className="w-8 h-8 text-accent-green" />,
      desc: "Breathe new life into aging systems. Make them boot in under 5 seconds.",
      bullets: [
        "Ultra-fast NVMe SSD Upgrades",
        "High-performance RAM Upgrades",
        "System Bottleneck Diagnostics",
      ],
      gridClass: "md:col-span-1 md:row-span-1",
      glowClass: "glass-green hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
      accent: "green",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)] w-full">
      {services.map((s, idx) => (
        <motion.div
          key={s.title}
          className={`rounded-2xl p-6 glass flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${s.gridClass} ${s.glowClass}`}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          whileHover={{ y: -6 }}
        >
          {/* Background overlay glow on hover */}
          <div
            className={`absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none ${
              s.accent === "blue" ? "bg-accent-blue" : "bg-accent-green"
            }`}
          />

          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-900/80 rounded-xl border border-white/5">
                {s.icon}
              </div>
              <span
                className={`text-[10px] tracking-widest uppercase font-mono px-2.5 py-1 rounded-full border ${
                  s.accent === "blue"
                    ? "border-accent-blue/30 text-accent-blue bg-accent-blue/5"
                    : "border-accent-green/30 text-accent-green bg-accent-green/5"
                }`}
              >
                {s.accent === "blue" ? "Hardware Service" : "Advanced Lab"}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-colors">
              {s.title}
            </h3>
            <p className="text-sm text-zinc-400 mb-6 font-normal leading-relaxed">
              {s.desc}
            </p>
          </div>

          <ul className="space-y-2 border-t border-white/5 pt-4">
            {s.bullets.map((b) => (
              <li key={b} className="flex items-center text-xs text-zinc-300 gap-2">
                <CheckCircle
                  className={`w-3.5 h-3.5 flex-shrink-0 ${
                    s.accent === "blue" ? "text-accent-blue/80" : "text-accent-green/80"
                  }`}
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
