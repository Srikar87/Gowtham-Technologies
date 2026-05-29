"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ChipIllustration() {
  return (
    <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center pointer-events-none select-none">
      {/* Outer Glow Grid */}
      <div className="absolute w-[80%] h-[80%] rounded-2xl bg-accent-blue/10 blur-[40px] animate-pulse-slow"></div>

      {/* SVG Container */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]"
      >
        {/* Hardware pins / grid in background */}
        <defs>
          <radialGradient id="chipGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#22c55e" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="50" y="50" width="300" height="300" rx="24" fill="url(#chipGlow)" />

        {/* Outer socket bracket */}
        <rect
          x="60"
          y="60"
          width="280"
          height="280"
          rx="18"
          stroke="#1e293b"
          strokeWidth="3"
        />
        <rect
          x="70"
          y="70"
          width="260"
          height="260"
          rx="12"
          stroke="#334155"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Corner socket pins */}
        <circle cx="65" cy="65" r="4" fill="#3b82f6" className="animate-pulse" />
        <circle cx="335" cy="65" r="4" fill="#22c55e" className="animate-pulse" />
        <circle cx="65" cy="335" r="4" fill="#22c55e" className="animate-pulse" />
        <circle cx="335" cy="335" r="4" fill="#3b82f6" className="animate-pulse" />

        {/* Integrated Circuits Pathways */}
        {/* Path 1: Top Left to Center */}
        <path
          d="M 30 100 L 120 100 L 150 130 L 150 180"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-dash opacity-70"
        />
        <circle cx="30" cy="100" r="3" fill="#3b82f6" />

        {/* Path 2: Bottom Right to Center */}
        <path
          d="M 370 300 L 280 300 L 250 270 L 250 220"
          stroke="#22c55e"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-dash opacity-70"
        />
        <circle cx="370" cy="300" r="3" fill="#22c55e" />

        {/* Path 3: Top Right to Center */}
        <path
          d="M 370 100 L 280 100 L 250 130 L 250 180"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-dash opacity-70"
          style={{ animationDelay: "0.5s" }}
        />
        <circle cx="370" cy="100" r="3" fill="#3b82f6" />

        {/* Path 4: Bottom Left to Center */}
        <path
          d="M 30 300 L 120 300 L 150 270 L 150 220"
          stroke="#22c55e"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-dash opacity-70"
          style={{ animationDelay: "0.5s" }}
        />
        <circle cx="30" cy="300" r="3" fill="#22c55e" />

        {/* Central processor unit (The Silicon Die) */}
        <motion.rect
          x="120"
          y="120"
          width="160"
          height="160"
          rx="10"
          fill="#0f172a"
          stroke="#475569"
          strokeWidth="3"
          className="animate-glow-blue"
          whileHover={{ scale: 1.02 }}
        />

        <rect
          x="135"
          y="135"
          width="130"
          height="130"
          rx="6"
          fill="rgba(30, 41, 59, 0.4)"
          stroke="#3b82f6"
          strokeWidth="1.5"
          strokeDasharray="6 3"
        />

        {/* Inner circuit cores */}
        <rect x="155" y="155" width="40" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1" />
        <rect x="205" y="155" width="40" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1" />
        <rect x="155" y="205" width="40" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1" />
        <rect x="205" y="205" width="40" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1" />

        {/* Small glowing diodes in CPU core */}
        <circle cx="175" cy="175" r="3" fill="#3b82f6" className="animate-pulse" />
        <circle cx="225" cy="175" r="3" fill="#22c55e" className="animate-pulse" style={{ animationDelay: "0.3s" }} />
        <circle cx="175" cy="225" r="3" fill="#22c55e" className="animate-pulse" style={{ animationDelay: "0.6s" }} />
        <circle cx="225" cy="225" r="3" fill="#3b82f6" className="animate-pulse" style={{ animationDelay: "0.9s" }} />

        {/* Tech markings */}
        <text x="145" y="252" fill="#64748b" fontSize="8" fontFamily="monospace" letterSpacing="2">GOWTHAM.TECH</text>
        <text x="145" y="150" fill="#22c55e" fontSize="7" fontFamily="monospace" fontWeight="bold">BGA REWORK PRO</text>
      </svg>
    </div>
  );
}
