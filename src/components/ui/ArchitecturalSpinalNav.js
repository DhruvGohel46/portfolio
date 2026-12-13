'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBiosphere } from './BiosphereContext';

const CHAMBERS = [
  { id: 'hero', label: '01 · The Core' },
  { id: 'about', label: '02 · First Orbit (About)' },
  { id: 'skills', label: '03 · Second Orbit (Skills)' },
  { id: 'projects', label: '04 · Third Orbit (Projects)' },
  { id: 'internships', label: '05 · Outer Orbit (Practice)' },
  { id: 'hackathons', label: '05 · Outer Orbit (Arenas)' },
  { id: 'achievements', label: '05 · Outer Orbit (Seals)' },
  { id: 'contact', label: '06 · Beyond the Orbit' },
];

export default function ArchitecturalSpinalNav() {
  const [activeId, setActiveId] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);
  const { discovered, totalAnomalies, recentDiscovery } = useBiosphere();

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);

      let current = 'hero';
      for (const ch of CHAMBERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Discovery Toast when an Anomaly is awakened */}
      <AnimatePresence>
        {recentDiscovery && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-24 md:bottom-8 right-4 sm:right-8 z-50 max-w-xs bg-[#161110] border border-[#FF4B35]/70 px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] pointer-events-auto"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FF4B35]">
              <span className="w-2 h-2 rounded-full bg-[#FF4B35]" />
              <span>Anomaly Discovered ({discovered.length}/{totalAnomalies})</span>
            </div>
            <div className="font-arch font-semibold text-sm text-[#F5EFE6] mt-1">
              {recentDiscovery.label}
            </div>
            <p className="text-xs text-[#B5A89E] mt-0.5">{recentDiscovery.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slim Desktop Right-Margin Spinal Wayfinder (zero content overlap) */}
      <aside
        aria-label="Chamber Wayfinder"
        className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col items-center pointer-events-auto"
      >
        <div className="bg-[#161110]/95 border border-[#2F2421] px-2 py-3 flex flex-col items-center gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
          <span
            className="font-mono text-[10px] text-[#FF705E] font-bold tabular-nums"
            title="Scroll Depth"
          >
            {scrollPct}%
          </span>

          <nav aria-label="Chamber quick links" className="relative flex flex-col items-center gap-2 py-1">
            {CHAMBERS.map((ch) => {
              const isActive = activeId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={ch.id === 'hero' ? '#' : `#${ch.id}`}
                  aria-label={`Jump to ${ch.label}`}
                  className="group relative flex items-center justify-center w-5 h-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4B35]"
                >
                  <span
                    className={`rounded-full transition-[width,height,background-color] duration-200 ${
                      isActive
                        ? 'w-2.5 h-2.5 bg-[#FF4B35] shadow-[0_0_10px_rgba(255,75,53,0.75)]'
                        : 'w-1.5 h-1.5 bg-[#5A4843] group-hover:bg-[#F5EFE6] group-hover:w-2 group-hover:h-2'
                    }`}
                  />
                  <span className="pointer-events-none opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-[opacity,transform] duration-150 absolute right-7 whitespace-nowrap bg-[#161110] border border-[#2F2421] px-2.5 py-1 font-arch text-[11px] font-medium text-[#F5EFE6] shadow-lg">
                    {ch.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <span
            className={`font-mono text-[10px] tabular-nums pt-1 border-t border-[#2F2421] ${
              discovered.length === totalAnomalies ? 'text-[#FF4B35] font-bold' : 'text-[#B5A89E]'
            }`}
            title="Discovered Observatory Secrets"
          >
            {discovered.length}/{totalAnomalies}
          </span>
        </div>
      </aside>
    </>
  );
}
