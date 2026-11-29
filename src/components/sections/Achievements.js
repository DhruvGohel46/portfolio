'use client';

import { useState, useEffect } from 'react';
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
} from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';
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
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-32 px-4 sm:px-6 relative bg-[#0d0d15]/60 border-y border-cyan-400/10"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-16">
          <div className="mb-5">
            <SystemTag label="RECORDS" value="CERTIFICATIONS" />
          </div>
          <h2 className="font-cyber text-display-lg font-extrabold tracking-tight">
            Verified <span className="text-cyan-400 neon-glow">Vault.</span>
          </h2>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div
                  onClick={() => setSelectedImage(item.image)}
                  className="glass-panel p-6 h-full flex flex-col rounded-xl group border-cyan-400/20 hover:border-cyan-400/70 hover:shadow-[0_0_25px_rgba(0,255,255,0.2)] cursor-pointer transition-all duration-300 relative overflow-hidden"
                >
                  <div className="w-11 h-11 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-xl text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-all duration-300 mb-5">
                    <Icon />
                  </div>

                  <h3 className="font-cyber font-bold text-base sm:text-lg mb-1.5 text-foreground group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <div className="font-mono text-[11px] text-[#8c8cb8] tracking-wider uppercase mb-6">
                    {item.institution}
                  </div>

                  <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-cyan-300 flex items-center gap-1 font-mono text-[11px]">
                    <IoEyeOutline className="text-sm" /> INSPECT
                  </div>

                  <div className="mt-auto pt-4 border-t border-cyan-400/15 w-full flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#6b6b8d] uppercase">SCORE</span>
                    <span className="font-mono text-[11px] font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/30">
                      {item.score}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cyber HUD Certificate Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-10 cursor-zoom-out"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-cyan-300 hover:text-black hover:bg-cyan-400 transition-colors p-2.5 bg-[#111118] border border-cyan-400/40 rounded-lg z-50 cursor-pointer"
              aria-label="Close modal"
            >
              <IoCloseOutline className="text-2xl" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[80vh] w-full flex flex-col items-center justify-center p-3 rounded-xl glass-panel border border-cyan-400/50 shadow-[0_0_50px_rgba(0,255,255,0.25)] overflow-hidden cursor-default"
            >
              <img
                src={selectedImage}
                alt="Certificate View"
                className="max-w-full max-h-[74vh] object-contain rounded-lg"
              />
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              href={selectedImage}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-5 px-6 py-3 rounded-lg bg-cyan-400 text-black hover:bg-cyan-300 transition-all font-mono text-xs font-bold tracking-widest uppercase flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,255,255,0.4)]"
            >
              <IoEyeOutline className="text-base" /> Open Full Resolution
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
