'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SECTORS = [
  { id: 'about', label: '01 IDENT' },
  { id: 'skills', label: '02 ARSENAL' },
  { id: 'internships', label: '03 OPS' },
  { id: 'hackathons', label: '04 ARENA' },
  { id: 'projects', label: '05 SYSTEMS' },
  { id: 'achievements', label: '06 VAULT' },
  { id: 'contact', label: '07 UPLINK' },
];

export default function CyberHUD() {
  const [visited, setVisited] = useState([]);
  const [scrollPct, setScrollPct] = useState(0);
  const [rootUnlocked, setRootUnlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);

      const newlyVisited = [];
      for (const s of SECTORS) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.75) {
            newlyVisited.push(s.id);
          }
        }
      }
      if (newlyVisited.length > 0) {
        setVisited((prev) => Array.from(new Set([...prev, ...newlyVisited])));
      }
    };

    const onRoot = () => setRootUnlocked(true);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('cyber-unlock-root', onRoot);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('cyber-unlock-root', onRoot);
    };
  }, []);

  const syncPct = Math.round((visited.length / SECTORS.length) * 100);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
      aria-label="Sector Exploration HUD"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3 w-36 glass-panel p-3 rounded-xl border border-cyan-400/25 shadow-[0_0_25px_rgba(0,255,255,0.08)]"
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-cyan-400 border-b border-cyan-400/20 pb-2">
        <span>SYNC_HUD</span>
        <span className={syncPct === 100 || rootUnlocked ? 'text-[#39FF14]' : 'text-fuchsia-400'}>
          {rootUnlocked ? 'ROOT' : `${syncPct}%`}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-[#0a0a0f] rounded-full overflow-hidden border border-cyan-400/20">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300"
          style={{ width: `${Math.max(8, syncPct)}%` }}
        />
      </div>

      {/* Sector Nodes */}
      <div className="flex flex-col gap-1.5">
        {SECTORS.map((s) => {
          const isSeen = visited.includes(s.id);
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`flex items-center justify-between px-2 py-1 rounded text-[10px] font-mono tracking-wider transition-all ${
                isSeen
                  ? 'text-cyan-200 bg-cyan-400/10 border border-cyan-400/25'
                  : 'text-[#6b6b8d] hover:text-cyan-300'
              }`}
            >
              <span>{s.label}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSeen ? 'bg-cyan-400 shadow-[0_0_6px_#00FFFF]' : 'bg-[#2a2a40]'
                }`}
              />
            </a>
          );
        })}
      </div>

      <div className="pt-2 border-t border-cyan-400/20 flex items-center justify-between font-mono text-[10px] text-[#6b6b8d]">
        <span>DEPTH</span>
        <span className="text-cyan-300">{scrollPct}%</span>
      </div>
    </motion.aside>
  );
}
