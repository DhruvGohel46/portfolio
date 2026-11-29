'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  IoTerminalOutline,
  IoPersonOutline,
  IoHardwareChipOutline,
  IoBriefcaseOutline,
  IoCodeSlashOutline,
  IoTrophyOutline,
  IoFlashOutline,
} from 'react-icons/io5';
import CommandPalette from '../ui/CommandPalette';

const navLinks = [
  { name: 'About', href: '#about', code: '01', icon: IoPersonOutline },
  { name: 'Skills', href: '#skills', code: '02', icon: IoHardwareChipOutline },
  { name: 'Intern', href: '#internships', code: '03', icon: IoBriefcaseOutline },
  { name: 'Hacks', href: '#hackathons', code: '04', icon: IoTrophyOutline },
  { name: 'Projects', href: '#projects', code: '05', icon: IoCodeSlashOutline },
];

export default function Navbar() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overdrive, setOverdrive] = useState(false);
  const [clock, setClock] = useState('00:00:00');
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['about', 'skills', 'internships', 'hackathons', 'projects', 'achievements', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) current = id;
        }
      }
      setActiveSection(current);
    };

    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    const updateClock = () => {
      const now = new Date();
      setClock(now.toTimeString().slice(0, 8));
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-cyber-terminal', () => setIsCommandOpen(true));

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-cyber-terminal', () => setIsCommandOpen(true));
    };
  }, []);

  const toggleOverdrive = () => {
    const next = !overdrive;
    setOverdrive(next);
    document.documentElement.classList.toggle('cyber-overdrive', next);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#0a0a0f]/85 backdrop-blur-xl border-b border-cyan-400/25 shadow-[0_4px_30px_rgba(0,255,255,0.08)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Cyberpunk Logo + Live Telemetry */}
          <div className="flex items-center gap-3">
            <a href="#" className="group flex items-center gap-2.5">
              <div className="w-8 h-8 cyber-clip-sm bg-cyan-400/10 border border-cyan-400/50 flex items-center justify-center font-cyber font-black text-xs text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-all shadow-[0_0_12px_rgba(0,255,255,0.25)]">
                DG
              </div>
              <div className="flex flex-col">
                <span className="font-cyber text-base sm:text-lg font-bold tracking-wider text-foreground leading-none">
                  DHRUV<span className="text-cyan-400 neon-glow">.SYS</span>
                </span>
                <span className="hidden sm:block font-mono text-[10px] text-cyan-400/60 tracking-widest mt-0.5">
                  NODE_01 // {clock}
                </span>
              </div>
            </a>
          </div>

          {/* Center HUD Navigation Pill (Desktop) */}
          <div className="hidden md:flex items-center gap-1 bg-[#111118]/85 backdrop-blur-xl border border-cyan-400/20 rounded-lg px-2 py-1.5 shadow-[0_0_20px_rgba(0,255,255,0.06)]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                    isActive
                      ? 'text-black bg-cyan-400 font-bold shadow-[0_0_12px_rgba(0,255,255,0.5)]'
                      : 'text-[#8c8cb8] hover:text-cyan-300 hover:bg-cyan-400/10'
                  }`}
                >
                  <span className={`mr-1.5 text-[10px] ${isActive ? 'text-black/70' : 'text-cyan-400/50'}`}>
                    {link.code}
                  </span>
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right HUD Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleOverdrive}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                overdrive
                  ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-300 shadow-[0_0_15px_rgba(255,0,255,0.35)]'
                  : 'bg-[#111118]/80 border-cyan-400/25 text-cyan-300/80 hover:border-cyan-400 hover:text-cyan-300'
              }`}
              title="Toggle Cyber Overdrive Mode"
            >
              <IoFlashOutline className={overdrive ? 'animate-pulse text-fuchsia-400' : ''} />
              <span>{overdrive ? 'OVERDRIVE: ON' : 'OVERDRIVE'}</span>
            </button>

            <button
              onClick={() => setIsCommandOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-cyan-400/10 border border-cyan-400/40 hover:bg-cyan-400 hover:text-black text-cyan-300 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_12px_rgba(0,255,255,0.15)]"
              title="Open Cyber Terminal (Ctrl+K / Cmd+K)"
            >
              <IoTerminalOutline className="text-base" />
              <span className="hidden sm:inline">TERMINAL</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] rounded bg-black/40 border border-current/25">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Cyber Dock */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] z-40">
        <div className="bg-[#0d0d16]/95 backdrop-blur-xl border border-cyan-400/30 rounded-xl p-1.5 flex justify-between items-center shadow-[0_0_25px_rgba(0,255,255,0.18)]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`flex flex-col items-center justify-center flex-1 h-12 rounded-lg transition-all active:scale-95 ${
                  isActive
                    ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/40'
                    : 'text-[#6b6b8d] hover:text-cyan-300'
                }`}
              >
                <Icon className="text-lg mb-0.5" />
                <span className="text-[10px] font-mono uppercase tracking-tight">{link.name}</span>
              </a>
            );
          })}
        </div>
      </div>

      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  );
}
