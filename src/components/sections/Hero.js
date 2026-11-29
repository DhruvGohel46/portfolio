'use client';

import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { IoArrowForwardOutline, IoTerminalOutline, IoShieldCheckmarkOutline, IoHardwareChipOutline } from 'react-icons/io5';

const BOOT_LINES = [
  'NEURAL_LINK // ESTABLISHED',
  'KERNEL_SHIELD // ACTIVE',
  'AI_VISION_CORE // ONLINE',
];

export default function Hero() {
  const [bootIndex, setBootIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBootIndex((prev) => (prev + 1) % BOOT_LINES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // 3D Parallax Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 90, damping: 28 });
  const mouseYSpring = useSpring(y, { stiffness: 90, damping: 28 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);
  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], ['-18px', '18px']);
  const translateY = useTransform(mouseYSpring, [-0.5, 0.5], ['-18px', '18px']);
  const ringTranslateX = useTransform(mouseXSpring, [-0.5, 0.5], ['14px', '-14px']);
  const ringTranslateY = useTransform(mouseYSpring, [-0.5, 0.5], ['14px', '-14px']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden perspective-[1200px]"
    >
      {/* Cyberpunk Radial Reactor Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,255,255,0.10) 0%, rgba(255,0,255,0.04) 35%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-between items-center text-center">
        {/* Top Live Boot Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111118]/90 border border-cyan-400/30 shadow-[0_0_15px_rgba(0,255,255,0.15)] font-mono text-[11px] sm:text-xs tracking-widest uppercase text-cyan-300 mb-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse shadow-[0_0_8px_#39FF14]" />
          <span>{BOOT_LINES[bootIndex]}</span>
          <span className="text-fuchsia-400 hidden sm:inline">// v4.6</span>
        </motion.div>

        {/* Center Stage: Layered Holographic Composition */}
        <div className="relative w-full flex-1 flex flex-col items-center justify-center my-auto min-h-[540px] sm:min-h-[620px] lg:min-h-[680px]">
          {/* Layer 1: Giant Glitch Typography */}
          <h1 className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0">
            <span
              data-text="SECURING"
              className="glitch-text font-cyber text-[13vw] sm:text-[10.5vw] font-black uppercase tracking-[-0.03em] leading-[0.86] text-cyan-400/15 [-webkit-text-stroke:1px_rgba(0,255,255,0.4)] whitespace-nowrap"
            >
              SECURING
            </span>
            <span
              data-text="SYSTEMS."
              className="glitch-text font-cyber text-[13vw] sm:text-[10.5vw] font-black uppercase tracking-[-0.03em] leading-[0.86] text-fuchsia-400/10 [-webkit-text-stroke:1px_rgba(255,0,255,0.35)] whitespace-nowrap mt-2"
            >
              SYSTEMS.
            </span>
          </h1>

          {/* Layer 2: 3D Holographic Rotating Targeting Rings */}
          <motion.div
            style={{ x: ringTranslateX, y: ringTranslateY }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] lg:w-[600px] lg:h-[600px] pointer-events-none z-[1]"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full animate-[spin_28s_linear_infinite]">
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="rgba(0,255,255,0.22)"
                strokeWidth="1"
                strokeDasharray="12 8 2 8"
              />
              <circle
                cx="200"
                cy="200"
                r="165"
                fill="none"
                stroke="rgba(255,0,255,0.18)"
                strokeWidth="1"
                strokeDasharray="40 20"
              />
            </svg>
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full absolute inset-0 animate-[spin_18s_linear_infinite_reverse]"
            >
              <circle
                cx="200"
                cy="200"
                r="140"
                fill="none"
                stroke="rgba(0,255,255,0.3)"
                strokeWidth="1.5"
                strokeDasharray="6 18"
              />
            </svg>
          </motion.div>

          {/* Neon Aura Behind Portrait */}
          <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full bg-cyan-400/15 blur-[90px] pointer-events-none z-[2]" />

          {/* Floating Left Telemetry Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
            className="hidden lg:flex absolute left-[8%] top-[28%] z-20 glass-panel px-3.5 py-2 rounded-lg border border-cyan-400/35 items-center gap-2.5 shadow-[0_0_20px_rgba(0,255,255,0.15)]"
          >
            <IoShieldCheckmarkOutline className="text-cyan-400 text-lg" />
            <div className="text-left font-mono">
              <div className="text-[10px] text-cyan-400/70">CLEARANCE</div>
              <div className="text-xs font-bold text-cyan-200">KERNEL_RESEARCH</div>
            </div>
          </motion.div>

          {/* Floating Right Telemetry Badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
            className="hidden lg:flex absolute right-[8%] top-[36%] z-20 glass-panel px-3.5 py-2 rounded-lg border border-fuchsia-400/35 items-center gap-2.5 shadow-[0_0_20px_rgba(255,0,255,0.15)]"
          >
            <IoHardwareChipOutline className="text-fuchsia-400 text-lg" />
            <div className="text-left font-mono">
              <div className="text-[10px] text-fuchsia-400/70">AI_SYSTEMS</div>
              <div className="text-xs font-bold text-fuchsia-200">SARDET // INFOOS</div>
            </div>
          </motion.div>

          {/* Layer 3: Centered 3D Holographic Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              rotateX,
              rotateY,
              x: translateX,
              y: translateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 flex items-end justify-center h-[420px] sm:h-[520px] lg:h-[600px] max-w-[380px] sm:max-w-[500px] w-full cursor-pointer group"
          >
            {/* HUD Corner Reticles around portrait */}
            <div className="absolute inset-x-8 top-6 bottom-12 pointer-events-none z-20">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400/70" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400/70" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-fuchsia-400/70" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-fuchsia-400/70" />
            </div>

            <img
              src="/profile/profile.png"
              alt="Dhruv Gohel"
              className="relative z-10 max-h-full w-auto object-contain contrast-125 brightness-95 saturate-75 group-hover:saturate-110 transition-all duration-700 [mask-image:radial-gradient(ellipse_80%_82%_at_50%_45%,black_48%,transparent_98%)] drop-shadow-[0_0_25px_rgba(0,255,255,0.32)]"
            />
          </motion.div>

          {/* Layer 4: Foreground Cyber Bio & Interactive Console Buttons */}
          <div className="relative z-20 -mt-6 sm:-mt-10 flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg text-[#a8a8d8] max-w-2xl mx-auto leading-relaxed bg-[#0a0a0f]/75 backdrop-blur-md px-5 py-3 rounded-xl border border-cyan-400/20"
            >
              I am <span className="font-cyber font-bold text-cyan-300 neon-glow">DHRUV GOHEL</span> — OS Security Researcher, AI Systems Architect &amp; Engineer building{' '}
              <span className="text-fuchsia-300 font-medium">kernel-level defenses</span> and{' '}
              <span className="text-cyan-300 font-medium">autonomous intelligence</span>.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6"
            >
              <a
                href="#projects"
                className="cyber-clip-sm inline-flex items-center gap-2.5 px-7 py-3.5 bg-cyan-400 text-black font-mono text-xs sm:text-sm font-bold tracking-widest uppercase hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(0,255,255,0.65)] transition-all cursor-pointer group"
              >
                <span>Explore Systems</span>
                <IoArrowForwardOutline className="text-base group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-cyber-terminal'))}
                className="cyber-clip-sm inline-flex items-center gap-2 px-6 py-3.5 bg-[#111118]/90 border border-cyan-400/40 hover:border-fuchsia-400 hover:text-fuchsia-300 font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-cyan-300 transition-all cursor-pointer shadow-[0_0_15px_rgba(0,255,255,0.12)]"
              >
                <IoTerminalOutline className="text-base" />
                <span>Launch Terminal</span>
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded border border-white/15 hover:border-cyan-400/50 font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#8c8cb8] hover:text-cyan-200 transition-all cursor-pointer"
              >
                <span>Mission Dossier</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
