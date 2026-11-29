'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IoArrowForwardOutline, IoLogoGithub } from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';
import { projects } from '@/utils/portfolioData';

export const getProjectLinks = (project) => ({
  github: project.github && project.github !== '#' ? project.github : null,
  deployment: project.link && project.link !== '#' ? project.link : null,
  youtubeWin10: project.youtubeWin10 || null,
  youtubeWin11: project.youtubeWin11 || null,
});

export default function Projects() {
  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
    const handleHighlight = (e) => {
      if (e.detail && e.detail.id) {
        setHighlightedId(e.detail.id);
        setTimeout(() => {
          const isMobile = window.innerWidth < 768;
          const targetId = isMobile ? `mob-${e.detail.id}` : `desk-${e.detail.id}`;
          const el = document.getElementById(targetId) || document.getElementById(e.detail.id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
        const timer = setTimeout(() => setHighlightedId(null), 3000);
        return () => clearTimeout(timer);
      }
    };
    window.addEventListener('highlight-project', handleHighlight);
    return () => window.removeEventListener('highlight-project', handleHighlight);
  }, []);

  const renderCard = (project, index, isDuplicate = false, isMobile = false) => {
    const isHighlighted = !isDuplicate && highlightedId === project.id;
    const { github, deployment, youtubeWin10, youtubeWin11 } = getProjectLinks(project);

    const cardInner = (
      <>
        <div className="relative aspect-[2/1] overflow-hidden bg-[#0a0a0f] border-b border-cyan-400/20">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top saturate-50 contrast-125 group-hover:saturate-110 group-hover:scale-105 transition-all duration-700"
          />
          <div className="scanline-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent pointer-events-none" />

          {/* Category HUD Tag */}
          <div className="absolute top-3 left-3 bg-[#0a0a0f]/90 backdrop-blur-md border border-cyan-400/40 px-3 py-1 rounded font-mono text-[11px] font-bold tracking-widest uppercase text-cyan-300 shadow-[0_0_12px_rgba(0,255,255,0.2)]">
            {project.category}
          </div>

          {/* Index Stamp */}
          <div className="absolute top-3 right-3 font-mono text-[11px] text-fuchsia-400/90 bg-[#0a0a0f]/80 px-2 py-0.5 rounded border border-fuchsia-400/30">
            SYS_0{index + 1}
          </div>
        </div>

        <div className="p-5 sm:p-7 flex flex-col flex-grow">
          <h3 className="font-cyber text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-foreground group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-[#9a9ac6] text-sm leading-relaxed mb-5 flex-grow">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-[#0a0a0f]/80 rounded font-mono text-[11px] text-cyan-200 border border-cyan-400/20"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-cyan-400/15 font-mono text-xs uppercase tracking-wider">
            {deployment && (
              <a
                href={deployment}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-cyan-300 hover:text-fuchsia-300 transition-colors group/link"
              >
                <span>Deployment</span>
                <IoArrowForwardOutline className="group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-cyan-300 hover:text-fuchsia-300 transition-colors"
              >
                <IoLogoGithub className="text-base" />
                <span>Repository</span>
              </a>
            )}
            {youtubeWin10 && (
              <a
                href={youtubeWin10}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-cyan-300 hover:text-fuchsia-300 transition-colors"
              >
                <span>Win 10 Demo</span>
                <IoArrowForwardOutline />
              </a>
            )}
            {youtubeWin11 && (
              <a
                href={youtubeWin11}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-cyan-300 hover:text-fuchsia-300 transition-colors"
              >
                <span>Win 11 Demo</span>
                <IoArrowForwardOutline />
              </a>
            )}
            {project.experienceMatch && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent('highlight-experience', { detail: { id: project.experienceMatch } })
                  );
                }}
                className="flex items-center gap-1.5 text-fuchsia-300 hover:text-cyan-300 transition-colors cursor-pointer bg-transparent border-0 p-0"
              >
                <span>Hackathon Details</span>
                <IoArrowForwardOutline />
              </button>
            )}
            {!deployment && !github && !youtubeWin10 && !youtubeWin11 && !project.experienceMatch && (
              <span className="text-xs font-mono text-[#6b6b8d] tracking-widest">
                [CLASSIFIED_INTERNAL]
              </span>
            )}
          </div>
        </div>
      </>
    );

    const cardClasses = `group relative flex flex-col glass-panel rounded-xl overflow-hidden transition-all duration-500 scroll-mt-28 ${
      isMobile ? 'flex-shrink-0 w-[82vw] sm:w-[440px]' : 'w-full'
    } ${
      isHighlighted
        ? 'border-cyan-400 ring-2 ring-cyan-400/60 shadow-[0_0_35px_rgba(0,255,255,0.45)] scale-[1.02]'
        : 'border-cyan-400/20 hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(0,255,255,0.16)]'
    }`;

    if (isMobile && isDuplicate) {
      return (
        <div key={`${project.title}-dup-${index}`} className={cardClasses}>
          {cardInner}
        </div>
      );
    }

    return (
      <motion.div
        id={isMobile ? `mob-${project.id}` : `desk-${project.id}`}
        key={`${project.title}-${isMobile ? 'mob' : 'desk'}-${index}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08, duration: 0.45 }}
        className={cardClasses}
      >
        {cardInner}
      </motion.div>
    );
  };

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-cyan-400/20 pb-8 md:pb-10">
          <div>
            <div className="mb-5">
              <SystemTag label="DIRECTORY" value="RESEARCH_OUTPUT" />
            </div>
            <h2 className="font-cyber text-display-lg font-extrabold tracking-tight">
              Featured <span className="text-cyan-400 neon-glow">Systems.</span>
            </h2>
          </div>
          <div className="max-w-xs text-left md:text-right">
            <p className="text-[#8c8cb8] font-mono text-xs sm:text-sm leading-relaxed">
              // Tactical engineering, satellite vision &amp; defensive architectures built for zero-failure environments.
            </p>
          </div>
        </header>

        {/* Mobile Marquee */}
        <div className="md:hidden relative w-full overflow-hidden -mx-4 px-4">
          <div className="animate-marquee flex gap-5 pb-6">
            <div className="flex gap-5 flex-shrink-0">
              {projects.map((p, i) => renderCard(p, i, false, true))}
            </div>
            <div className="flex gap-5 flex-shrink-0" aria-hidden="true">
              {projects.map((p, i) => renderCard(p, i, true, true))}
            </div>
          </div>
        </div>

        {/* Desktop 2-Column Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-7">
          {projects.map((p, i) => renderCard(p, i, false, false))}
        </div>
      </div>
    </section>
  );
}
