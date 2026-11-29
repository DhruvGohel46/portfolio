'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoShieldCheckmarkOutline, IoCodeSlashOutline, IoTerminalOutline } from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';
import GlassCard from '../ui/GlassCard';
import { skills as skillsData } from '@/utils/portfolioData';

const iconMap = {
  sec: IoShieldCheckmarkOutline,
  web: IoCodeSlashOutline,
  tools: IoTerminalOutline,
};

const powerLevels = {
  'OS Security': 95,
  'Kernel Exploitation': 90,
  'Penetration Testing': 92,
  'Digital Forensics': 88,
  'Binary Analysis': 89,
  'React / Next.js': 95,
  'Python / Django': 94,
  PostgreSQL: 88,
  'Node.js': 91,
  'API Architecture': 93,
  Metasploit: 90,
  Wireshark: 92,
  'Burp Suite': 91,
  'GDB / OllyDbg': 87,
  PowerShell: 93,
};

const categories = skillsData.map((cat) => ({
  ...cat,
  icon: iconMap[cat.id],
}));

export default function Skills() {
  const [active, setActive] = useState(categories[0].id);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActive((prev) => {
        const idx = categories.findIndex((cat) => cat.id === prev);
        return categories[(idx + 1) % categories.length].id;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="skills" className="py-20 sm:py-32 px-4 sm:px-6 relative bg-[#0d0d15]/60 border-y border-cyan-400/10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="mb-5">
              <SystemTag label="CAPABILITY" value="CORE_STACK" />
            </div>
            <h2 className="font-cyber text-display-lg font-extrabold tracking-tight">
              Technical <span className="text-cyan-400 neon-glow">Arsenal.</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-cyan-400/70 border border-cyan-400/25 px-3 py-1.5 rounded bg-[#0a0a0f]/80">
            {isPaused ? '[MANUAL_OVERRIDE]' : '[AUTO_CYCLE: ACTIVE]'}
          </div>
        </header>

        <div
          className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Module Selector Tabs */}
          <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {categories.map((cat, idx) => {
              const isActive = active === cat.id;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`flex-shrink-0 flex items-center justify-between gap-4 p-4 sm:p-5 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
                    isActive
                      ? 'bg-cyan-400/10 border-cyan-400/60 shadow-[0_0_24px_rgba(0,255,255,0.18)]'
                      : 'bg-[#111118]/70 border-white/10 hover:border-cyan-400/35'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl border ${
                        isActive
                          ? 'bg-cyan-400 text-black border-cyan-300 shadow-[0_0_12px_#00FFFF]'
                          : 'bg-[#0a0a0f] text-cyan-400/70 border-cyan-400/20'
                      }`}
                    >
                      <Icon />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-fuchsia-400/80 tracking-widest">
                        NODE_0{idx + 1}
                      </div>
                      <div
                        className={`font-cyber font-bold text-sm sm:text-base whitespace-nowrap ${
                          isActive ? 'text-cyan-200' : 'text-[#8c8cb8]'
                        }`}
                      >
                        {cat.title}
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Circuit Module Panel */}
          <GlassCard className="p-6 sm:p-8 md:p-10 rounded-xl" scanline hover={false}>
            <AnimatePresence mode="wait">
              {categories.map((cat) => {
                if (cat.id !== active) return null;
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="h-full flex flex-col"
                  >
                    <div className="mb-8 pb-4 border-b border-cyan-400/20 flex flex-wrap justify-between items-center gap-3">
                      <h3 className="font-cyber text-xl sm:text-2xl font-bold text-cyan-200">
                        {cat.title}
                      </h3>
                      <span className="font-mono text-xs px-3 py-1 rounded bg-[#39FF14]/10 border border-[#39FF14]/40 text-[#39FF14] uppercase tracking-wider">
                        MODULE_ONLINE
                      </span>
                    </div>

                    <ul className="space-y-5 flex-grow">
                      {cat.skills.map((skill, index) => {
                        const pct = powerLevels[skill] || 88;
                        return (
                          <li key={skill} className="group space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-cyan-400/60 group-hover:text-cyan-300">
                                  0{index + 1}
                                </span>
                                <span className="w-px h-4 bg-cyan-400/30" />
                                <span className="font-medium text-base sm:text-lg text-foreground group-hover:text-cyan-300 transition-colors">
                                  {skill}
                                </span>
                              </div>
                              <span className="font-mono text-xs text-cyan-400">{pct}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-[#0a0a0f] rounded-full overflow-hidden border border-cyan-400/15">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.6, delay: index * 0.06 }}
                                className="h-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-fuchsia-500"
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-8 pt-4 border-t border-cyan-400/15">
                      <SystemTag label="DIAGNOSTIC" value="Deep OS integration & resilient backend systems" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
