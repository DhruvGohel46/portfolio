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
import { useBiosphere } from '../ui/BiosphereContext';

export default function ExperienceSection({
  id,
  title,
  accentWord,
  subtitle,
  items,
  theme = 'obsidian', // 'obsidian' | 'vermilion'
}) {
  const [expanded, setExpanded] = useState(items[0]?.id || null);
  const { selectExperienceIndex } = useBiosphere();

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

  const isVermilion = theme === 'vermilion';

  return (
    <section
      id={id}
      className="py-16 sm:py-24 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div
        className={`max-w-7xl mx-auto p-6 sm:p-10 lg:p-12 border shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto backdrop-blur-md ${
          isVermilion
            ? 'bg-[#FF4B35]/95 text-[#171110] border-[#FF705E]/70'
            : 'bg-[#161110]/90 text-[#F5EFE6] border-[#2F2421]'
        }`}
      >
        <header className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div
              className={`font-mono text-[11px] uppercase tracking-[0.22em] mb-3 flex items-center gap-2.5 ${
                isVermilion ? 'text-[#171110]/85 font-semibold' : 'text-[#FF705E]'
              }`}
            >
              <span
                className={`w-4 h-[1px] ${isVermilion ? 'bg-[#171110]' : 'bg-[#FF4B35]'}`}
                aria-hidden="true"
              />
              <span>05 · Outer Orbit — Journey</span>
            </div>
            <h2 className="font-display text-display-lg font-bold tracking-tight">
              {title}{' '}
              {accentWord && (
                <span
                  className={`italic font-normal ${
                    isVermilion
                      ? 'text-[#171110] underline decoration-[#171110]/40 underline-offset-8'
                      : 'text-[#FF4B35]'
                  }`}
                >
                  {accentWord}
                </span>
              )}
            </h2>
          </div>
          {subtitle && (
            <p
              className={`text-sm max-w-sm leading-relaxed ${
                isVermilion ? 'text-[#171110]/85 font-medium' : 'text-[#B5A89E]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </header>

        {/* Architectural Ledger List */}
        <div
          className={`divide-y border-y ${
            isVermilion
              ? 'divide-[#171110]/20 border-[#171110]/25'
              : 'divide-[#2F2421] border-[#2F2421]'
          }`}
        >
          {items.map((exp, idx) => {
            const isExpanded = expanded === exp.id;
            const Icon = exp.icon;

            return (
              <div id={exp.id} key={exp.id} className="scroll-mt-28">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => {
                    setExpanded(isExpanded ? null : exp.id);
                    selectExperienceIndex(idx % 6);
                  }}
                  className={`w-full text-left py-6 px-3 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                    isVermilion
                      ? isExpanded
                        ? 'bg-[#171110] text-[#F5EFE6]'
                        : 'hover:bg-[#171110]/10 text-[#171110]'
                      : isExpanded
                      ? 'bg-[#161110]'
                      : 'hover:bg-[#161110]/60'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1 min-w-0">
                    <div
                      className={`w-11 h-11 flex items-center justify-center text-xl flex-shrink-0 border ${
                        isVermilion
                          ? isExpanded
                            ? 'bg-[#FF4B35] text-[#171110] border-[#FF4B35]'
                            : 'bg-[#171110] text-[#FF4B35] border-[#171110]'
                          : isExpanded
                          ? 'bg-[#FF4B35] text-[#171110] border-[#FF4B35]'
                          : 'bg-[#161110] text-[#FF705E] border-[#2F2421]'
                      }`}
                    >
                      <Icon aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider tabular-nums ${
                            isVermilion && !isExpanded ? 'text-[#171110]/80 font-semibold' : 'text-[#FF705E]'
                          }`}
                        >
                          {exp.period}
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase ${
                            isVermilion && !isExpanded ? 'text-[#171110]/70' : 'text-[#B5A89E]'
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-arch text-lg sm:text-2xl font-bold tracking-tight">
                        {exp.title}
                      </h3>
                      <p
                        className={`text-sm font-sans mt-0.5 ${
                          isVermilion && !isExpanded ? 'text-[#171110]/85 font-medium' : 'text-[#B5A89E]'
                        }`}
                      >
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <IoChevronDownOutline
                    aria-hidden="true"
                    className={`text-xl flex-shrink-0 transition-transform duration-200 self-end md:self-center ${
                      isExpanded ? 'rotate-180 text-[#FF4B35]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-4 sm:px-8 pb-7 pt-5 ${
                          isVermilion
                            ? 'bg-[#171110] text-[#F5EFE6] border-t border-[#2F2421]'
                            : 'bg-[#161110] text-[#F5EFE6] border-t border-[#2F2421]'
                        }`}
                      >
                        <p className="text-[#EDE4D8] leading-relaxed max-w-[68ch] mb-5 text-sm sm:text-base">
                          {exp.desc}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-5">
                          {exp.details.map((detail) => (
                            <span
                              key={detail}
                              className="px-3 py-1 bg-[#0D0A09] border border-[#2F2421] font-mono text-xs text-[#F5EFE6]"
                            >
                              {detail}
                            </span>
                          ))}
                        </div>

                        {(exp.github || exp.blog || exp.docs || exp.youtube || exp.projectMatch) && (
                          <div className="flex flex-wrap gap-5 pt-4 border-t border-[#2F2421] font-arch text-xs font-semibold uppercase tracking-wider">
                            {exp.github && (
                              <a
                                href={exp.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF705E] hover:text-[#F5EFE6] transition-colors"
                              >
                                <IoLogoGithub className="text-base" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {exp.blog && (
                              <a
                                href={exp.blog}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF705E] hover:text-[#F5EFE6] transition-colors"
                              >
                                <IoDocumentTextOutline className="text-base" aria-hidden="true" />
                                <span>Blog</span>
                              </a>
                            )}
                            {exp.docs && (
                              <a
                                href={exp.docs}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF705E] hover:text-[#F5EFE6] transition-colors"
                              >
                                <IoDocumentTextOutline className="text-base" aria-hidden="true" />
                                <span>Docs</span>
                              </a>
                            )}
                            {exp.youtube && (
                              <a
                                href={exp.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF705E] hover:text-[#F5EFE6] transition-colors"
                              >
                                <IoVideocamOutline className="text-base" aria-hidden="true" />
                                <span>Demo</span>
                              </a>
                            )}
                            {exp.projectMatch && (
                              <button
                                type="button"
                                onClick={() =>
                                  window.dispatchEvent(
                                    new CustomEvent('highlight-project', {
                                      detail: { id: exp.projectMatch },
                                    })
                                  )
                                }
                                className="inline-flex items-center gap-2 text-[#D9B68C] hover:text-[#FF4B35] transition-colors cursor-pointer"
                              >
                                <IoArrowForwardOutline className="text-base" aria-hidden="true" />
                                <span>Inspect Specimen</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
