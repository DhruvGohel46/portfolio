'use client';

import { motion } from 'framer-motion';
import { IoArrowForwardOutline, IoTerminalOutline, IoSparklesOutline } from 'react-icons/io5';
import { useBiosphere } from '../ui/BiosphereContext';

const SPECIMEN_WHISPERS = [
  'OS Kernel Persistence & Binary Integrity',
  '13-Stage Satellite SAR & Optical Vision',
  '7-Agent Offline State-Graph Orchestration',
];

export default function Hero() {
  const { pulseSignal, triggerCorePulse } = useBiosphere();

  const activeWhisper = SPECIMEN_WHISPERS[pulseSignal % SPECIMEN_WHISPERS.length];

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-24 sm:pt-28 pb-24 sm:pb-24 px-4 sm:px-6 overflow-hidden pointer-events-none"
    >
      {/* Open viewport aperture so AtlasWorld Zone 1 Hero Organism remains directly interactive */}
      <div
        data-sculpture="true"
        className="w-full max-w-7xl mx-auto pt-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#B5A89E]"
      >
        <span className="inline-flex items-center gap-2.5">
          <span className="w-4 h-[1px] bg-[#FF4B35]" aria-hidden="true" />
          <span>01 · The Core — Identity</span>
        </span>
        <span className="hidden sm:inline text-[#D9B68C]">Touch Core to Pulse Orbital Field</span>
      </div>

      {/* Foreground Asymmetric Architectural Composition */}
      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 grid lg:grid-cols-[1.25fr_0.9fr] gap-8 lg:gap-6 items-end pt-4 sm:pt-8 pointer-events-none">
        {/* Left Monumental Typography & Thesis */}
        <div className="space-y-6 pb-2 lg:pb-8 pointer-events-auto">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="text-[2.45rem] leading-[0.95] sm:text-display-xl text-[#F5EFE6] tracking-tight drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          >
            <span className="block font-arch font-black uppercase">Securing</span>
            <span className="block font-display italic font-normal text-[#FF4B35] -my-1 sm:-my-2">
              living
            </span>
            <span className="block font-arch font-black uppercase">Systems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-base sm:text-lg text-[#EDE4D8] max-w-[48ch] leading-relaxed bg-[#0D0A09]/75 backdrop-blur-md px-4 py-3 border border-[#2F2421]"
          >
            Dhruv Gohel — OS Security Researcher, Computer Vision Engineer &amp; AI Systems
            Architect crafting kernel-level defenses and autonomous offline software.
          </motion.p>

          {/* Interactive Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FF4B35] text-[#171110] font-arch text-sm font-bold tracking-wide hover:bg-[#FF634F] transition-colors duration-150 active:scale-[0.97] group shadow-[0_12px_32px_rgba(255,75,53,0.3)]"
            >
              <span>Explore Exhibition</span>
              <IoArrowForwardOutline
                className="text-base group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-biosphere-console'))}
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#161110]/85 backdrop-blur-md border border-[#2F2421] hover:border-[#FF4B35] text-[#F5EFE6] font-arch text-sm font-medium transition-colors duration-150 cursor-pointer active:scale-[0.97]"
            >
              <IoTerminalOutline className="text-[#FF4B35]" aria-hidden="true" />
              <span>Open Console</span>
            </button>

            <button
              type="button"
              onClick={triggerCorePulse}
              className="group inline-flex items-center gap-2 px-4 py-3.5 bg-[#0D0A09]/85 backdrop-blur-md border border-[#FF4B35]/65 hover:bg-[#FF4B35] hover:text-[#171110] text-[#F5EFE6] font-mono text-xs uppercase tracking-wider transition-colors duration-150 cursor-pointer active:scale-[0.97]"
            >
              <IoSparklesOutline className="text-[#FF4B35] group-hover:text-current" aria-hidden="true" />
              <span>Pulse Organism</span>
            </button>
          </motion.div>

          {/* Live Specimen Whisper Feedback */}
          <div className="pt-1">
            <div className="inline-flex items-center gap-3 font-mono text-xs text-[#EDE4D8] bg-[#0D0A09]/75 backdrop-blur-sm px-3 py-1.5 border border-[#2F2421]">
              <span className="w-2 h-2 rounded-full bg-[#FF4B35]" aria-hidden="true" />
              <span>{activeWhisper}</span>
              {pulseSignal > 0 && (
                <span className="text-[#FF705E] tabular-nums">({pulseSignal}x resonance)</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Sculptural Portrait Plinth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="relative flex flex-col items-center lg:items-end justify-end pointer-events-auto"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[380px] pt-6 px-5 bg-[#161110]/80 backdrop-blur-md border border-[#2F2421] overflow-hidden">
            {/* Warm Vermilion Arch Backdrop behind Portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-6 bottom-0 rounded-t-full opacity-90"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,75,53,0.92) 0%, rgba(143,31,18,0.58) 58%, rgba(22,17,16,0.95) 100%)',
              }}
            />

            <img
              src="/profile/profile.png"
              alt="Dhruv Gohel portrait"
              width={1824}
              height={2680}
              className="relative z-10 w-full h-auto max-h-[380px] sm:max-h-[450px] object-contain object-bottom contrast-115 drop-shadow-[0_18px_36px_rgba(13,10,9,0.7)]"
            />

            <div className="relative z-20 -mx-5 px-5 py-3 bg-[#0D0A09]/95 border-t border-[#2F2421] flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#F5EFE6]">GTU-SET · B.Tech CS</span>
              <span className="text-[#FF705E]">Rajkot, IN</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
