"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MotherboardIllustration() {
  return (
    <div className="relative w-full max-w-[450px] aspect-[4/3] flex items-center justify-center pointer-events-none select-none">
      {/* Background glow */}
      <div className="absolute w-[85%] h-[80%] rounded-full bg-accent-green/5 blur-[50px]"></div>

      {/* SVG Container */}
      <svg
        viewBox="0 0 500 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_25px_rgba(34,197,94,0.15)]"
      >
        {/* Motherboard PCB Base */}
        <rect
          x="30"
          y="20"
          width="440"
          height="335"
          rx="16"
          fill="#020617"
          stroke="#1e293b"
          strokeWidth="3"
        />

        {/* Bus lanes / Parallel Traces */}
        <g stroke="#1e293b" strokeWidth="1.5">
          <line x1="50" y1="50" x2="450" y2="50" strokeDasharray="5 5" />
          <line x1="50" y1="70" x2="450" y2="70" />
          <line x1="50" y1="90" x2="450" y2="90" strokeDasharray="2 10" />
          <line x1="50" y1="310" x2="450" y2="310" />
          <line x1="50" y1="330" x2="450" y2="330" strokeDasharray="5 5" />
        </g>

        {/* Diagnostic Grid pins (BGA Reballing socket) */}
        <rect
          x="70"
          y="110"
          width="120"
          height="120"
          rx="8"
          fill="#0b1329"
          stroke="#3b82f6"
          strokeWidth="1.5"
          className="animate-glow-blue"
        />

        {/* Pin grid array dots */}
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <circle
              key={`dot-${r}-${c}`}
              cx={90 + c * 16}
              cy={130 + r * 16}
              r="2"
              fill={Math.random() > 0.5 ? "#22c55e" : "#3b82f6"}
              className="animate-pulse"
              style={{ animationDelay: `${(r + c) * 0.1}s` }}
            />
          ))
        )}

        {/* BIOS EEPROM Chip */}
        <rect
          x="260"
          y="110"
          width="80"
          height="60"
          rx="4"
          fill="#111827"
          stroke="#4b5563"
          strokeWidth="2"
        />
        <text
          x="278"
          y="145"
          fill="#22c55e"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="1"
        >
          BIOS
        </text>

        {/* Pins on the BIOS Chip */}
        {Array.from({ length: 4 }).map((_, i) => (
          <g key={`pins-${i}`}>
            {/* Left side pins */}
            <rect x="250" y="118 + i * 12" width="10" height="4" fill="#6b7280" />
            {/* Right side pins */}
            <rect x="340" y="118 + i * 12" width="10" height="4" fill="#6b7280" />
          </g>
        ))}

        {/* Cylindrical Solid Capacitors */}
        {Array.from({ length: 3 }).map((_, i) => (
          <g key={`cap-${i}`}>
            <circle cx={250 + i * 35} cy={240} r="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <circle cx={250 + i * 35} cy={240} r="7" fill="#0f172a" />
            <path
              d={`M ${245 + i * 35} 240 L ${255 + i * 35} 240`}
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <path
              d={`M ${250 + i * 35} 235 L ${250 + i * 35} 245`}
              stroke="#3b82f6"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* High-speed glowing tracing paths */}
        <path
          d="M 190 170 L 260 170"
          stroke="#22c55e"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-dash"
        />
        <circle cx="260" cy="170" r="3.5" fill="#22c55e" className="animate-pulse" />

        <path
          d="M 130 230 L 130 280 L 220 280"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-dash"
          style={{ animationDelay: "0.8s" }}
        />
        <circle cx="220" cy="280" r="3.5" fill="#3b82f6" className="animate-pulse" />

        {/* Laboratory testing probe target */}
        <g transform="translate(390, 160)">
          <circle cx="0" cy="0" r="18" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="10" stroke="#ef4444" strokeWidth="1.5" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#ef4444" strokeWidth="1" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#ef4444" strokeWidth="1" />
          <circle cx="0" cy="0" r="2.5" fill="#ef4444" className="animate-ping" />
          <text x="-32" y="32" fill="#ef4444" fontSize="8" fontFamily="monospace">PROBE AREA</text>
        </g>

        {/* Transistor Arrays */}
        <rect x="70" y="255" width="24" height="24" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1" />
        <rect x="78" y="263" width="8" height="8" rx="1" fill="#ef4444" />

        {/* Text Details / Branding */}
        <text
          x="350"
          y="300"
          fill="#334155"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="1"
        >
          VER: 4.10.BGA
        </text>
      </svg>
    </div>
  );
}
