"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  MapPin,
  CheckCircle,
  Cpu,
  Layers,
  Database,
  Award,
  Clock,
  DollarSign,
  Shield,
  Zap,
  HardDrive,
  Users,
} from "lucide-react";

// Component imports
import BackgroundParticles from "@/components/BackgroundParticles";
import ChipIllustration from "@/components/ChipIllustration";
import MotherboardIllustration from "@/components/MotherboardIllustration";
import CountUp from "@/components/CountUp";
import ServicesBento from "@/components/ServicesBento";
import ProcessTimeline from "@/components/ProcessTimeline";
import CustomerTestimonials from "@/components/CustomerTestimonials";
import FAQSection from "@/components/FAQSection";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* Decorative ambient particle backgrounds */}
      <BackgroundParticles />
      <FloatingCTA />

      {/* SECTION: PREMIUM HEADER */}
      <header className="sticky top-0 z-50 w-full glass border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Glowing Tech Logo */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-blue to-accent-green flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <Cpu className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg md:text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-zinc-400">
                GOWTHAM
              </span>
              <span className="text-[10px] md:text-xs font-mono font-bold block text-accent-green tracking-widest leading-none">
                TECHNOLOGIES
              </span>
            </div>
          </div>

          {/* Quick Header Contacts */}
          <div className="flex items-center gap-4">
            <a
              href="tel:9014386595"
              className="hidden sm:flex items-center gap-2 text-sm font-mono font-bold text-zinc-300 hover:text-accent-blue transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-blue" />
              <span>9014386595</span>
            </a>
            <a
              href="https://wa.me/919014386595"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-green border-accent-green/20 hover:bg-accent-green/10 text-white font-mono text-xs md:text-sm px-4 py-2 rounded-xl transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.1)] cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-accent-green fill-accent-green" />
              <span className="hidden xs:inline">WhatsApp Support</span>
              <span className="xs:hidden">Chat</span>
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO SECTION */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Content Column */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/5 mb-6 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
            >
              <Zap className="w-3.5 h-3.5 text-accent-blue animate-pulse" />
              <span className="text-[10px] md:text-xs font-mono font-bold text-accent-blue tracking-wider uppercase">
                #1 Chip-Level Repair Lab in Vijayawada
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
            >
              Professional{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-cyan-400">
                Chip-Level
              </span>{" "}
              &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-emerald-400">
                Hardware
              </span>{" "}
              Repair Experts
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-zinc-400 mb-8 max-w-xl leading-relaxed"
            >
              Data Recovery • Motherboard Repair • Password Unlocking • Laptop Service • BGA Rework • Hardware Upgrades
            </motion.p>

            {/* Direct Conversion Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col xs:flex-row gap-4 w-full xs:w-auto mb-12"
            >
              <a
                href="tel:9014386595"
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-accent-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_35px_rgba(59,130,246,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Phone className="w-5 h-5 fill-white stroke-none" />
                <span className="font-mono text-base tracking-wide">CALL: 9014386595</span>
              </a>
              <a
                href="https://wa.me/919014386595?text=Hi%20Gowtham%20Technologies,%20I%20need%20assistance%20with%20my%20device."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 glass glass-green hover:bg-accent-green/10 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-accent-green fill-accent-green" />
                <span className="font-mono text-base tracking-wide">WHATSAPP NOW</span>
              </a>
            </motion.div>

            {/* Hero trust badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full border-t border-white/5 pt-8"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-zinc-300">10+ Years Exp</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-accent-blue flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-zinc-300">Expert Techs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-zinc-300">Fast Turnaround</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-accent-blue flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-zinc-300">Affordable Rates</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Animated Chip Column */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <ChipIllustration />
          </div>

        </div>
      </section>

      {/* SECTION 2: WHY CHOOSE US */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-green">
                Gowtham Technologies
              </span>
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              With over a decade of hardware experience, we run a dedicated testing lab inside Vijayawada to recover broken devices on a microscopic level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-blue hover:shadow-[0_0_25px_rgba(59,130,246,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-blue/20 mb-5 group-hover:bg-accent-blue/10 transition-colors">
                <Cpu className="w-6 h-6 text-accent-blue" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Chip-Level Repair Expertise</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                We trace short circuits under advanced microscopes, repairing burnt MOSFETs, power IC loops, capacitors, and complex components.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-green hover:shadow-[0_0_25px_rgba(34,197,94,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-green/20 mb-5 group-hover:bg-accent-green/10 transition-colors">
                <Database className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Advanced Data Recovery</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                Recover critical databases, operating file directories, and memories from completely dead, physical, or logical damaged hard disks and SSDs.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-blue hover:shadow-[0_0_25px_rgba(59,130,246,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-blue/20 mb-5 group-hover:bg-accent-blue/10 transition-colors">
                <Layers className="w-6 h-6 text-accent-blue" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">BGA Rework Station</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                Dedicated infrared and hot air reballing machines for repairing GPU chips, core processor sockets, and south bridges.
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-green hover:shadow-[0_0_25px_rgba(34,197,94,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-green/20 mb-5 group-hover:bg-accent-green/10 transition-colors">
                <Clock className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Fast Diagnosis</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                Same-day hardware isolation tests. We pinpoint screen, keyboard, power, RAM, or motherboard bottlenecks within minutes.
              </p>
            </motion.div>

            {/* Card 5 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-blue hover:shadow-[0_0_25px_rgba(59,130,246,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-blue/20 mb-5 group-hover:bg-accent-blue/10 transition-colors">
                <DollarSign className="w-6 h-6 text-accent-blue" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Affordable Pricing</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                Up to 70% cheaper than motherboard replacements at official service centers. Premium micro-component repairs fit budgets perfectly.
              </p>
            </motion.div>

            {/* Card 6 */}
            <motion.div
              className="p-6 rounded-2xl glass glass-green hover:shadow-[0_0_25px_rgba(34,197,94,0.1)] transition-all duration-300 flex flex-col items-start group hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-accent-green/20 mb-5 group-hover:bg-accent-green/10 transition-colors">
                <Shield className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Genuine Components</h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                All screens, keyboards, batteries, power supplies, and logic board ICs are high-grade, authentic spares with service warranty coverage.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES BENTO GRID */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-accent-blue uppercase">
              Full Spectrum Repairs
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-4">
              Comprehensive Hardware Services
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              Select our specialized services below. From cleanroom data retrieval to heavy duty reballing, our engineers solve hardware faults easily.
            </p>
          </div>

          <ServicesBento />
        </div>
      </section>

      {/* SECTION 4: PROCESS SECTION */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-accent-green uppercase">
              Work Process Flowchart
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-4">
              How We Repair Your Device
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              A transparent, rigorous 6-step workflow that ensures maximum board stability and zero data loss on every computer service.
            </p>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* SECTION 5: STATISTICS SECTION */}
      <section className="py-20 px-6 relative z-10 border-t border-white/5 bg-gradient-to-r from-slate-950 via-[#0b1329] to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            
            <div className="p-6 rounded-2xl glass border-white/5 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-accent-blue" />
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
                <CountUp end={5000} suffix="+" />
              </h3>
              <p className="text-xs md:text-sm font-bold text-zinc-400 tracking-wider uppercase font-mono mt-2">
                Devices Repaired
              </p>
            </div>

            <div className="p-6 rounded-2xl glass border-white/5 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
                <CountUp end={98} suffix="%" />
              </h3>
              <p className="text-xs md:text-sm font-bold text-zinc-400 tracking-wider uppercase font-mono mt-2">
                Customer Satisfaction
              </p>
            </div>

            <div className="p-6 rounded-2xl glass border-white/5 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-accent-blue" />
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
                <CountUp end={1000} suffix="+" />
              </h3>
              <p className="text-xs md:text-sm font-bold text-zinc-400 tracking-wider uppercase font-mono mt-2">
                Data Recovery Cases
              </p>
            </div>

            <div className="p-6 rounded-2xl glass border-white/5 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
                <CountUp end={10} suffix="+" />
              </h3>
              <p className="text-xs md:text-sm font-bold text-zinc-400 tracking-wider uppercase font-mono mt-2">
                Years Experience
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: DATA RECOVERY SPECIALIST */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto glass glass-blue rounded-3xl p-8 md:p-16 relative overflow-hidden">
          {/* Ambient blob */}
          <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-accent-blue/10 blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span className="text-[10px] md:text-xs font-mono font-bold text-red-400 tracking-wider uppercase">
                  Emergency Recovery Center
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Lost Important Data? We Can Help.
              </h2>
              <p className="text-sm md:text-base text-zinc-400 mb-8 max-w-xl leading-relaxed">
                Do not write new files or attempt raw recovery scripts if your hard disk or SSD is clicking or dead. This can lead to permanent data overwrite. Let our professional laboratory extract it securely.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-accent-blue" />
                  <span className="text-sm font-bold text-zinc-300">Deleted Files Recovery</span>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-accent-blue" />
                  <span className="text-sm font-bold text-zinc-300">Corrupted Hard Drive Recovery</span>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-accent-blue" />
                  <span className="text-sm font-bold text-zinc-300">SSD Logical/Hardware Recovery</span>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-accent-blue" />
                  <span className="text-sm font-bold text-zinc-300">External Media & USB Recovery</span>
                </div>
                <div className="flex items-center gap-3 sm:col-span-2">
                  <HardDrive className="w-5 h-5 text-accent-blue" />
                  <span className="text-sm font-bold text-zinc-300">Business ERP Database & Accounts Recovery</span>
                </div>
              </div>

              <a
                href="https://wa.me/919014386595?text=Hi%20Gowtham%20Technologies,%20I%20have%20lost%20important%20data%20and%20need%20emergency%20recovery."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all cursor-pointer"
              >
                <Database className="w-5 h-5" />
                <span className="font-mono text-sm tracking-wide">EMERGENCY DATA RECOVERY</span>
              </a>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              {/* HDD Vector Graphic */}
              <div className="w-full max-w-[280px] aspect-[3/4] p-4 bg-slate-900/80 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-grid-mesh opacity-20" />
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[9px] font-mono text-accent-blue">DEVICE: SATA-SSD/HDD</span>
                  <span className="text-[9px] font-mono text-emerald-400">LAB STATUS: READY</span>
                </div>
                
                {/* Physical Platter visual representation */}
                <div className="my-6 relative flex items-center justify-center flex-1">
                  <div className="w-36 h-36 rounded-full border-4 border-slate-700 flex items-center justify-center animate-spin-slow">
                    <div className="w-12 h-12 rounded-full border border-slate-600 bg-slate-950" />
                  </div>
                  {/* Read/Write actuator arm */}
                  <div className="absolute top-1/2 left-1/2 w-20 h-2.5 bg-accent-blue/80 origin-left -rotate-[45deg] rounded-full blur-[0.5px]"></div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-lg border border-white/5 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent-green" />
                  <span className="text-[10px] font-mono text-zinc-400">Firmware Emulator Connected</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: CHIP LEVEL SPECIALIZATION */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Graphics Illustration Column */}
            <div className="lg:col-span-5 flex items-center justify-center order-2 lg:order-1">
              <MotherboardIllustration />
            </div>

            {/* Text description Column */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <span className="text-xs font-mono font-bold tracking-widest text-accent-green uppercase">
                Precision Lab Diagnostics
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-6">
                Advanced Chip-Level Repair Lab
              </h2>
              <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal mb-8">
                Unlike local multi-brand centers that rely on swapping motherboards, our technicians have years of circuit-level tracing experience. We debug individual hardware tracks using digital microscopes, logic-probes, thermal cameras, and BGA reballing controllers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">SMD Component Replacement</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">Burnt IC Repair & Resoldering</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">MOSFET & Capacitor Diagnostics</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">Power Section Voltage Balancing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">BIOS Programming & ROM Flashing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-300">GPU BGA Reballing & Socket Rework</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 8: CUSTOMER TESTIMONIALS */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-accent-blue uppercase">
              Customer Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              Real testimonials from software employees, students, gaming enthusiasts, and computer shop owners inside Andhra Pradesh.
            </p>
          </div>

          <CustomerTestimonials />
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-accent-green uppercase">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-normal">
              Find answers below about chip-level motherboard diagnostics, BGA reworks, recovery warranty timelines, and spares.
            </p>
          </div>

          <FAQSection />
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-5xl mx-auto glass glass-green rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-mesh opacity-20 pointer-events-none" />
          
          <span className="text-xs font-mono font-bold tracking-widest text-accent-green uppercase block mb-4">
            Instant Diagnostic Assistance
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Need Laptop, Desktop or Motherboard Repair?
          </h2>
          <p className="text-sm md:text-base text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Get expert assistance today. Speak directly with a chip-level technician, explain the issue, and receive a fast, free estimate.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="tel:9014386595"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-accent-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-8 py-4.5 rounded-2xl w-full sm:w-auto shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
            >
              <Phone className="w-5 h-5 fill-white stroke-none animate-bounce" />
              <span className="font-mono text-base tracking-wide">Call: 9014386595</span>
            </a>
            <a
              href="https://wa.me/919014386595?text=Hi%20Gowtham%20Technologies,%20I%20need%20urgent%20hardware%20repair%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4.5 rounded-2xl w-full sm:w-auto shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white stroke-none" />
              <span className="font-mono text-base tracking-wide">WhatsApp: 9014386595</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 text-zinc-500 text-xs font-mono">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent-green" />
              <span>Vijayawada, Andhra Pradesh, India</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <div>Open: Monday - Saturday (9:30 AM - 8:00 PM)</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 px-6 relative z-10 text-zinc-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue to-accent-green flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-white">
                Gowtham Technologies
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Vijayawada's premium chip-level and micro-soldering laboratory. Specializing in advanced laptop motherboards and cleanroom data recovery.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest font-mono font-bold text-white uppercase mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="hover:text-accent-blue transition-colors">Laptop Repair Services</span>
              </li>
              <li>
                <span className="hover:text-accent-blue transition-colors">Desktop Repair & Assembly</span>
              </li>
              <li>
                <span className="hover:text-accent-blue transition-colors">Chip-Level Motherboard Diagnostics</span>
              </li>
              <li>
                <span className="hover:text-accent-blue transition-colors">BGA Rework & Reballing</span>
              </li>
              <li>
                <span className="hover:text-accent-blue transition-colors">Secure Data Recovery</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest font-mono font-bold text-white uppercase mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent-blue" />
                <span className="text-zinc-300">9014386595</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-accent-green" />
                <span className="text-zinc-300">9014386595 (WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent-blue" />
                <span className="text-zinc-400">Vijayawada, Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest font-mono font-bold text-white uppercase mb-4">
              Business Hours
            </h4>
            <ul className="space-y-2 text-xs">
              <li>Monday - Saturday: 9:30 AM - 8:00 PM</li>
              <li className="text-red-400/80">Sunday: Closed</li>
              <li className="text-accent-green/80 font-bold border border-accent-green/20 bg-accent-green/5 px-2 py-1 rounded inline-block mt-2">
                ✓ Walk-ins Welcome
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs">
          <p>© {new Date().getFullYear()} Gowtham Technologies. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-zinc-300 transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-zinc-300 transition-colors">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
