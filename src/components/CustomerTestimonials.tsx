"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
  accent: "blue" | "green";
}

export default function CustomerTestimonials() {
  const reviews: Testimonial[] = [
    {
      name: "Ravi Teja K.",
      role: "Lead Software Architect",
      company: "Tech Mahindra, Vijayawada",
      avatar: "R",
      rating: 5,
      review: "My high-end MacBook had a liquid spill and went completely dead. Other repair shops told me to replace the motherboard which would cost 45k. Gowtham solved it at a chip-level under 8k! Unbelievable knowledge and service.",
      accent: "blue",
    },
    {
      name: "Pranitha Reddy",
      role: "B.Tech Student",
      company: "VR Siddhartha Engineering College",
      avatar: "P",
      rating: 5,
      review: "I had my engineering project data locked in a dead SSD. They recovered 100% of my files within 24 hours. The pricing was student-friendly and they saved my academic year! Recommended highly.",
      accent: "green",
    },
    {
      name: "Sandeep Kumar",
      role: "Pro Gamer & Streamer",
      company: "VJA Esports Clan",
      avatar: "S",
      rating: 5,
      review: "My gaming desktop was shutting down due to overheating, and a GPU reballing was required. The BGA rework they performed is flawless. The frame rates are stable now, thermal pastes are premium, and repair time was fast.",
      accent: "blue",
    },
    {
      name: "K. Venkateswarlu",
      role: "Business Owner",
      company: "Venkata Sai Enterprises",
      avatar: "K",
      rating: 5,
      review: "We rely on Gowtham Technologies for our office desktop repairs. Their fast turnaround and genuine components make them our number one choice. They diagnose problems in minutes without wasting time.",
      accent: "green",
    },
    {
      name: "John Wesley",
      role: "System Administrator",
      company: "Narayana Educational Institutions",
      avatar: "J",
      rating: 5,
      review: "We had a batch of 15 institutional systems with motherboard power failures. They repaired all motherboards on a chip-level within 4 days. Fast diagnosis, reliable work, and highly professional service.",
      accent: "blue",
    },
    {
      name: "Srikanth M.",
      role: "Owner",
      company: "VJA Computer Solutions Shop",
      avatar: "M",
      rating: 5,
      review: "As a computer shop owner, I outsource all complex chip-level and motherboard reballing jobs to Gowtham Technologies. They have advanced machines and are the ultimate technicians for tough hardware issues.",
      accent: "green",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {reviews.map((r, idx) => (
        <motion.div
          key={r.name}
          className={`p-6 rounded-2xl glass flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
            r.accent === "blue"
              ? "glass-blue hover:shadow-[0_0_25px_rgba(59,130,246,0.1)]"
              : "glass-green hover:shadow-[0_0_25px_rgba(34,197,94,0.1)]"
          }`}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          whileHover={{ y: -5 }}
        >
          {/* Quote mark ornament */}
          <span className="absolute right-6 top-6 text-7xl font-serif text-white/5 pointer-events-none select-none">
            “
          </span>

          <div>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-amber-400 stroke-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]"
                />
              ))}
            </div>

            <p className="text-zinc-300 text-sm leading-relaxed mb-6 font-normal italic">
              &ldquo;{r.review}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-auto">
            {/* Avatar block */}
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm border ${
                r.accent === "blue"
                  ? "bg-accent-blue/15 text-accent-blue border-accent-blue/30"
                  : "bg-accent-green/15 text-accent-green border-accent-green/30"
              }`}
            >
              {r.avatar}
            </div>

            <div>
              <h4 className="text-sm font-bold text-white leading-tight">
                {r.name}
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5 font-normal">
                {r.role} • <span className="text-zinc-500">{r.company}</span>
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
