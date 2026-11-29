'use client';

import { useScramble } from '@/hooks/useScramble';

export default function SystemTag({ label, value }) {
  const { displayText } = useScramble(value, 8000);

  return (
    <div className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-wider uppercase font-mono max-w-full">
      {label && (
        <span className="text-cyan-400/60 flex items-center gap-1.5 flex-shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {label}
        </span>
      )}
      <span className="inline-grid text-cyan-300 px-2.5 py-0.5 rounded bg-cyan-400/5 border border-cyan-400/20 shadow-[0_0_8px_rgba(0,255,255,0.1)] font-mono tracking-widest whitespace-nowrap overflow-hidden">
        {/* Invisible reference locks exact width & height so scramble never wraps or vibrates */}
        <span className="col-start-1 row-start-1 invisible select-none" aria-hidden="true">
          {value}
        </span>
        <span className="col-start-1 row-start-1 truncate">
          {displayText}
        </span>
      </span>
    </div>
  );
}
