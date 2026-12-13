'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoStarOutline,
  IoRibbonOutline,
  IoCodeSlashOutline,
  IoCloudOutline,
  IoCloseOutline,
  IoEyeOutline,
  IoSparklesOutline,
  IoGlobeOutline,
  IoChevronBackOutline,
  IoChevronForwardOutline,
} from 'react-icons/io5';
import { achievements as achievementsData } from '@/utils/portfolioData';

const iconMap = {
  star: IoStarOutline,
  ribbon: IoRibbonOutline,
  cloud: IoCloudOutline,
  code: IoCodeSlashOutline,
  sparkles: IoSparklesOutline,
  globe: IoGlobeOutline,
};

const achievements = achievementsData.map((ach) => ({
  ...ach,
  icon: iconMap[ach.iconName] || IoRibbonOutline,
}));

export default function Achievements() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [mounted, setMounted] = useState(false);

  const selectedItem = selectedIndex !== null ? achievements[selectedIndex] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % achievements.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + achievements.length) % achievements.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto bg-[#EDE4D8]/95 backdrop-blur-md text-[#171110] border border-[#D5C6B5] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
        {/* Top Vault Exhibition Header + Original Specimen Chamber Artwork */}
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center mb-12 pb-10 border-b border-[#171110]/15">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8F1F12] font-semibold mb-3 flex items-center gap-2.5">
              <span className="w-4 h-[1px] bg-[#C93322]" aria-hidden="true" />
              <span>05 · Outer Orbit — Verified Seals</span>
            </div>
            <h2 className="font-display text-display-lg font-bold tracking-tight text-[#171110] mb-4">
              Archive of <span className="italic font-normal text-[#C93322]">Seals.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#302623] leading-relaxed max-w-[50ch]">
              Eight verified credentials across IIT Madras, IIT Kharagpur, Oracle, Cisco, LangChain,
              and cybersecurity industry training. Select any plate to inspect the original seal.
            </p>
          </div>

          <figure>
            <div className="overflow-hidden border border-[#171110]/20 bg-[#171110]">
              <img
                src="/art/specimen-chamber.webp"
                alt="Minimalist surreal travertine interior traversed by a sculptural electric vermilion light ribbon"
                width={1344}
                height={756}
                loading="lazy"
                className="w-full h-auto object-cover max-h-[260px]"
              />
            </div>
          </figure>
        </div>

        {/* Archival Vault Index Grid (Semantic Buttons) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group text-left bg-[#F5EFE6] border border-[#171110]/15 hover:border-[#FF4B35] p-5 flex flex-col justify-between transition-colors duration-200 cursor-pointer active:scale-[0.98]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-10 h-10 bg-[#171110] text-[#FF4B35] flex items-center justify-center text-lg group-hover:bg-[#FF4B35] group-hover:text-[#171110] transition-colors">
                      <Icon aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] text-[#544743] group-hover:text-[#C93322] inline-flex items-center gap-1">
                      <IoEyeOutline aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </div>

                  <h3 className="font-arch font-bold text-base sm:text-lg text-[#171110] mb-1">
                    {item.title}
                  </h3>
                  <div className="font-mono text-[11px] text-[#544743] uppercase tracking-wider mb-5">
                    {item.institution}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#171110]/15 w-full flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#544743] uppercase">Standing</span>
                  <span className="font-mono text-[11px] font-bold text-[#171110] px-2 py-0.5 bg-[#EDE4D8] border border-[#171110]/15 tabular-nums">
                    {item.score}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Museum Lightbox Viewer (Portaled to document.body to bypass section stacking/pointer rules) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedItem && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Certificate viewer: ${selectedItem.title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                onClick={() => setSelectedIndex(null)}
                className="fixed inset-0 z-[70] pointer-events-auto flex flex-col items-center justify-center bg-[#0D0A09]/95 backdrop-blur-md p-4 md:p-10 cursor-zoom-out overscroll-contain"
              >
                <div
                  className="w-full max-w-5xl flex items-center justify-between mb-3 cursor-default"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="text-[#F5EFE6]">
                    <div className="font-arch font-bold text-base sm:text-lg">
                      {selectedItem.title}
                    </div>
                    <div className="font-mono text-xs text-[#FF705E]">
                      {selectedItem.institution} · {selectedItem.score}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2.5 bg-[#161110] border border-[#2F2421] text-[#F5EFE6] hover:bg-[#FF4B35] hover:text-[#171110] transition-colors cursor-pointer"
                    aria-label="Close certificate viewer"
                  >
                    <IoCloseOutline className="text-2xl" />
                  </button>
                </div>

                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-5xl max-h-[72vh] w-full flex items-center justify-center p-3 bg-[#161110] border border-[#FF4B35]/40 cursor-default"
                >
                  <img
                    src={selectedItem.image}
                    alt={`${selectedItem.title} certificate from ${selectedItem.institution}`}
                    className="max-w-full max-h-[66vh] object-contain"
                  />
                </motion.div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 flex flex-wrap items-center justify-center gap-3 cursor-default"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + achievements.length) % achievements.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#161110] border border-[#2F2421] text-[#F5EFE6] hover:border-[#FF4B35] font-arch text-xs font-semibold cursor-pointer"
                  >
                    <IoChevronBackOutline aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <a
                    href={selectedItem.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF4B35] text-[#171110] hover:bg-[#FF705E] font-arch text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <IoEyeOutline className="text-base" aria-hidden="true" />
                    <span>Open Full Resolution</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % achievements.length)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#161110] border border-[#2F2421] text-[#F5EFE6] hover:border-[#FF4B35] font-arch text-xs font-semibold cursor-pointer"
                  >
                    <span>Next</span>
                    <IoChevronForwardOutline aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
