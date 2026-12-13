'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { IoTerminalOutline, IoCloseOutline, IoArrowForwardOutline, IoSparklesOutline } from 'react-icons/io5';
import { ANOMALY_CATALOG, useBiosphere } from './BiosphereContext';
import { projects } from '@/utils/portfolioData';

const NAV_LINKS = [
  { label: '01 · The Core (Identity)', href: '/#hero', cmd: 'cd core' },
  { label: '02 · First Orbit (About)', href: '/#about', cmd: 'orbit 1' },
  { label: '03 · Second Orbit (Skills)', href: '/#skills', cmd: 'orbit 2' },
  { label: '04 · Third Orbit (Projects)', href: '/#projects', cmd: 'orbit 3' },
  { label: '05 · Outer Orbit (Internships)', href: '/#internships', cmd: 'orbit 4' },
  { label: '05 · Outer Orbit (Hackathons)', href: '/#hackathons', cmd: 'read arenas' },
  { label: '05 · Outer Orbit (Archive of Seals)', href: '/#achievements', cmd: 'verify seals' },
  { label: '06 · Beyond the Orbit (Portal)', href: '/#contact', cmd: 'open portal' },
];

const COMMAND_OUTPUTS = {
  help: [
    'BIOSPHERE CONSOLE COMMANDS:',
    '  whoami     -> Identity & research focus',
    '  scan       -> Inspect active systems & benchmarks',
    '  projects   -> List the 6 architectural specimens',
    '  anomalies  -> Show hidden discoveries (3 total)',
    '  clear      -> Clear console log',
  ],
  whoami: [
    'DHRUV GOHEL — GTU-SET Computer Engineering (Class of 2028)',
    'DISCIPLINE: OS Security Research · Computer Vision · Offline Multi-Agent AI',
    'EMAIL:      dhruvgohel460@gmail.com · BASE: Rajkot, Gujarat, IN',
  ],
  scan: [
    '[OK] SARDET       -> 93.05% mAP@50 Optical · 79.28% SAR · 98.73% Aircraft',
    '[OK] InfoOS POS   -> 7-Agent State Graph · 0-Token Fast Path · Offline SQLite',
    '[OK] RailVision   -> 52 FPS RTX 2050 · 96.2% OCR Accuracy (Hack Innovate Top 6)',
    '[OK] SaHaay Grid  -> <200ms Dispatch · Clockless GSM/SMS State Machine',
    '[OK] Shrink       -> Windows 10/11 Privilege & Persistence Study',
  ],
  projects: projects.map(
    (p) => `${p.specimenCode}  ${p.title.padEnd(24, ' ')} [${p.category}]`
  ),
};

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [logs, setLogs] = useState([
    'VERMILION BIOSPHERE CONSOLE READY. Type "help", "anomalies", or jump directly to any chamber.',
  ]);
  const inputRef = useRef(null);
  const { discovered } = useBiosphere();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleCommand = (e) => {
    e.preventDefault();
    const raw = query.trim();
    const cmd = raw.toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs(['Console cleared. Type "help" for commands.']);
      setQuery('');
      return;
    }

    if (cmd === 'anomalies' || cmd === 'secrets') {
      const statusLines = ANOMALY_CATALOG.map((item) => {
        const found = discovered.includes(item.id);
        return found
          ? `[FOUND]  ${item.label}`
          : `[HIDDEN] ${item.hint}`;
      });
      setLogs((prev) => [...prev, `> ${raw}`, ...statusLines]);
      setQuery('');
      return;
    }

    const matched = COMMAND_OUTPUTS[cmd];
    if (matched) {
      setLogs((prev) => [...prev, `> ${raw}`, ...matched]);
    } else {
      const linkMatch = NAV_LINKS.find(
        (l) => l.label.toLowerCase().includes(cmd) || l.cmd.toLowerCase().includes(cmd)
      );
      if (linkMatch) {
        setLogs((prev) => [...prev, `> ${raw}`, `-> Moving to ${linkMatch.label}`]);
        setTimeout(() => {
          onClose();
          const hash = linkMatch.href.replace('/', '');
          if (hash === '#hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.location.href = linkMatch.href;
            }
          }
        }, 180);
      } else {
        setLogs((prev) => [
          ...prev,
          `> ${raw}`,
          `[?] Unknown command "${cmd}". Try: help, whoami, scan, projects, anomalies, clear`,
        ]);
      }
    }
    setQuery('');
  };

  const filteredLinks = NAV_LINKS.filter(
    (l) =>
      !query.trim() ||
      l.label.toLowerCase().includes(query.toLowerCase()) ||
      l.cmd.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#0D0A09]/80 backdrop-blur-sm pointer-events-auto"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Biosphere Command Console"
            initial={{ opacity: 0, scale: 0.96, x: '-50%', y: 12 }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: 0 }}
            exit={{ opacity: 0, scale: 0.96, x: '-50%', y: 12 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-6 sm:top-[10%] left-1/2 w-[94%] max-w-2xl z-50 bg-[#161110] border border-[#FF4B35]/45 shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden overscroll-contain pointer-events-auto"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0D0A09] border-b border-[#2F2421]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4B35]" />
                <span className="font-mono text-xs text-[#F5EFE6] tracking-widest uppercase">
                  BIOSPHERE_CONSOLE // DHRUV_GOHEL
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#B5A89E] hover:text-[#171110] hover:bg-[#FF4B35] transition-colors cursor-pointer"
                aria-label="Close console"
              >
                <IoCloseOutline className="text-lg" />
              </button>
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleCommand}
              className="flex items-center gap-3 px-4 py-3 border-b border-[#2F2421] bg-[#161110]"
            >
              <IoTerminalOutline className="text-[#FF4B35] text-lg flex-shrink-0" aria-hidden="true" />
              <label htmlFor="biosphere-console-input" className="sr-only">
                Console command or chamber filter
              </label>
              <input
                id="biosphere-console-input"
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type help, scan, anomalies, or search chambers…"
                className="w-full bg-transparent focus:outline-none text-[#F5EFE6] placeholder:text-[#8C7E74] font-mono text-sm"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-[#FF4B35] text-[#171110] font-mono text-xs font-bold uppercase hover:bg-[#FF705E] transition-colors cursor-pointer active:scale-[0.97]"
              >
                Run
              </button>
            </form>

            {/* Console Output */}
            <div className="px-4 py-3 bg-[#0D0A09] border-b border-[#2F2421] max-h-40 overflow-y-auto font-mono text-xs space-y-1">
              {logs.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith('>')
                      ? 'text-[#FF705E]'
                      : line.startsWith('[OK]') || line.startsWith('[FOUND]') || line.startsWith('[SEAL]')
                      ? 'text-[#D9B68C]'
                      : 'text-[#F5EFE6]/85'
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Chambers & Specimen Dossiers */}
            <div className="p-3 max-h-72 overflow-y-auto space-y-4">
              <div>
                <div className="px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B5A89E]">
                  Chambers
                </div>
                <div className="grid sm:grid-cols-2 gap-1.5 mt-1">
                  {filteredLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href === '/#hero' ? '/' : link.href}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2.5 border border-transparent hover:border-[#FF4B35]/40 hover:bg-[#211917] group transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-arch text-sm font-medium text-[#F5EFE6] group-hover:text-[#FF705E] truncate">
                          {link.label}
                        </div>
                        <div className="font-mono text-[11px] text-[#8C7E74] truncate">
                          {link.cmd}
                        </div>
                      </div>
                      <IoArrowForwardOutline className="opacity-0 group-hover:opacity-100 transition-opacity text-[#FF4B35] flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#2F2421]">
                <div className="px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B5A89E] flex items-center gap-1.5">
                  <IoSparklesOutline className="text-[#FF4B35]" />
                  <span>Direct Specimen Dossiers</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2 px-2">
                  {projects.map((p) => (
                    <Link
                      key={p.id}
                      href={`/systems/${p.id}`}
                      onClick={onClose}
                      className="px-3 py-1.5 bg-[#211917] border border-[#2F2421] hover:border-[#FF4B35] text-xs font-mono text-[#F5EFE6] hover:text-[#FF705E] transition-colors"
                    >
                      {p.specimenCode} · {p.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 py-2.5 border-t border-[#2F2421] bg-[#0D0A09] flex items-center justify-between text-[11px] font-mono text-[#B5A89E]">
              <span>Discoveries: {discovered.length}/{ANOMALY_CATALOG.length}</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
