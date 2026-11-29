'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoChevronDownOutline,
  IoLogoGithub,
  IoDocumentTextOutline,
  IoVideocamOutline,
  IoArrowForwardOutline,
} from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';

export default function ExperienceSection({
  id,
  tagLabel = 'TIMELINE',
  tagValue,
  title,
  items,
  muted = false,
}) {
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const handleHighlight = (e) => {
      const targetId = e.detail && e.detail.id;
      if (!targetId || !items.some((item) => item.id === targetId)) return;
      setExpanded(targetId);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    };
    window.addEventListener('highlight-experience', handleHighlight);
    return () => window.removeEventListener('highlight-experience', handleHighlight);
  }, [items]);

  return (
    <section
      id={id}
      className={`py-20 sm:py-32 px-4 sm:px-6 relative ${
        muted ? 'bg-[#0d0d15]/60 border-y border-cyan-400/10' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-16">
          <div className="mb-5">
            <SystemTag label={tagLabel} value={tagValue} />
          </div>
          <h2 className="font-cyber text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {title}
          </h2>
        </header>

        {/* Cyberpunk Conduit Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-cyan-400/30 space-y-5">
          {items.map((exp, index) => {
            const isExpanded = expanded === exp.id;
            const Icon = exp.icon;

            return (
              <motion.div
                id={exp.id}
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative scroll-mt-28"
              >
                {/* Glowing Timeline Node */}
                <span
                  className={`absolute -left-[31px] sm:-left-[47px] top-7 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                    isExpanded
                      ? 'bg-fuchsia-400 border-fuchsia-200 shadow-[0_0_12px_#FF00FF] scale-125'
                      : 'bg-[#0a0a0f] border-cyan-400 shadow-[0_0_8px_#00FFFF]'
                  }`}
                />

                <div
                  className={`glass-panel rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
                    isExpanded
                      ? 'border-cyan-400/60 shadow-[0_0_30px_rgba(0,255,255,0.14)]'
                      : 'border-cyan-400/20 hover:border-cyan-400/45'
                  }`}
                  onClick={() => setExpanded(isExpanded ? null : exp.id)}
                >
                  <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
                      <div
                        className={`text-xl sm:text-2xl p-3 sm:p-3.5 rounded-lg border transition-all flex-shrink-0 ${
                          isExpanded
                            ? 'bg-cyan-400 text-black border-cyan-300 shadow-[0_0_14px_#00FFFF]'
                            : 'bg-[#0a0a0f] border-cyan-400/25 text-cyan-400'
                        }`}
                      >
                        <Icon />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-cyan-300 bg-cyan-400/10 px-2.5 py-0.5 rounded border border-cyan-400/30">
                            {exp.type}
                          </span>
                          <span className="font-mono text-xs text-fuchsia-300/80">{exp.period}</span>
                        </div>
                        <h3
                          className={`font-cyber text-lg sm:text-xl font-bold mb-1 transition-colors ${
                            isExpanded ? 'text-cyan-300' : 'text-foreground'
                          }`}
                        >
                          {exp.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-mono text-[#9c9cc8]">{exp.role}</p>
                      </div>
                    </div>

                    <IoChevronDownOutline
                      className={`text-xl text-cyan-400 transition-transform duration-300 self-end md:self-center ${
                        isExpanded ? 'rotate-180 text-fuchsia-400' : ''
                      }`}
                    />
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-5 pb-6 sm:px-7 sm:pb-7 border-t border-cyan-400/20 pt-5 cursor-default"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <p className="text-[#b0b0dc] leading-relaxed md:w-3/4 mb-5 text-sm sm:text-base">
                            {exp.desc}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {exp.details.map((detail) => (
                              <span
                                key={detail}
                                className="px-2.5 py-1 rounded bg-[#0a0a0f] border border-cyan-400/25 font-mono text-xs text-cyan-200"
                              >
                                {detail}
                              </span>
                            ))}
                          </div>

                          {(exp.github || exp.blog || exp.docs || exp.youtube || exp.projectMatch) && (
                            <div className="flex flex-wrap gap-5 pt-5 border-t border-cyan-400/15 font-mono text-xs uppercase tracking-wider">
                              {exp.github && (
                                <a
                                  href={exp.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-cyan-300 hover:text-fuchsia-300 transition-colors"
                                >
                                  <IoLogoGithub className="text-base" /> GitHub
                                </a>
                              )}
                              {exp.blog && (
                                <a
                                  href={exp.blog}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-cyan-300 hover:text-fuchsia-300 transition-colors"
                                >
                                  <IoDocumentTextOutline className="text-base" /> Blog
                                </a>
                              )}
                              {exp.docs && (
                                <a
                                  href={exp.docs}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-cyan-300 hover:text-fuchsia-300 transition-colors"
                                >
                                  <IoDocumentTextOutline className="text-base" /> Docs
                                </a>
                              )}
                              {exp.youtube && (
                                <a
                                  href={exp.youtube}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-cyan-300 hover:text-fuchsia-300 transition-colors"
                                >
                                  <IoVideocamOutline className="text-base" /> Demo
                                </a>
                              )}
                              {exp.projectMatch && (
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    window.dispatchEvent(
                                      new CustomEvent('highlight-project', { detail: { id: exp.projectMatch } })
                                    );
                                  }}
                                  className="flex items-center gap-2 text-fuchsia-300 hover:text-cyan-300 transition-colors cursor-pointer bg-transparent border-0 p-0"
                                >
                                  <IoArrowForwardOutline className="text-base" /> Inspect Project
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
