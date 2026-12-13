'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { IoArrowForwardOutline, IoLogoGithub, IoDocumentTextOutline } from 'react-icons/io5';
import { projects } from '@/utils/portfolioData';
import { useBiosphere } from '../ui/BiosphereContext';

export const getProjectLinks = (project) => ({
  github: project.github && project.github !== '#' ? project.github : null,
  deployment: project.link && project.link !== '#' ? project.link : null,
  youtubeWin10: project.youtubeWin10 || null,
  youtubeWin11: project.youtubeWin11 || null,
});

const FILTER_OPTIONS = [
  { key: 'all', label: 'All Specimens' },
  { key: 'security', label: 'OS Security' },
  { key: 'ai', label: 'AI & Vision' },
  { key: 'systems', label: 'Systems' },
];

const ROMAN_ORDINALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function Projects() {
  const [highlightedId, setHighlightedId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const { activeProjectIndex, selectProjectIndex } = useBiosphere();

  const focusProjectInAtlas = (projectId) => {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx !== -1) selectProjectIndex(idx);
  };

  useEffect(() => {
    let resetTimer;
    const handleHighlight = (e) => {
      if (e.detail && e.detail.id) {
        setActiveFilter('all');
        setHighlightedId(e.detail.id);
        const idx = projects.findIndex((p) => p.id === e.detail.id);
        if (idx !== -1) selectProjectIndex(idx);
        setTimeout(() => {
          const el = document.getElementById(`specimen-${e.detail.id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => setHighlightedId(null), 3200);
      }
    };
    window.addEventListener('highlight-project', handleHighlight);
    return () => {
      clearTimeout(resetTimer);
      window.removeEventListener('highlight-project', handleHighlight);
    };
  }, [selectProjectIndex]);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  const [leadSpecimen, ...restSpecimens] = visibleProjects;

  const renderLinks = (project) => {
    const { github, deployment, youtubeWin10, youtubeWin11 } = getProjectLinks(project);
    return (
      <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#2F2421] font-arch text-xs font-semibold uppercase tracking-wider">
        <Link
          href={`/systems/${project.id}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FF4B35] text-[#171110] hover:bg-[#FF705E] transition-colors active:scale-[0.97]"
        >
          <IoDocumentTextOutline className="text-sm" aria-hidden="true" />
          <span>Dossier</span>
        </Link>

        {deployment && (
          <a
            href={deployment}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F5EFE6] hover:text-[#FF4B35] transition-colors"
          >
            <span>Deployment</span>
            <IoArrowForwardOutline aria-hidden="true" />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F5EFE6] hover:text-[#FF4B35] transition-colors"
          >
            <IoLogoGithub className="text-base" aria-hidden="true" />
            <span>Repository</span>
          </a>
        )}
        {youtubeWin10 && (
          <a
            href={youtubeWin10}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#EDE4D8] hover:text-[#FF4B35] transition-colors"
          >
            <span>Win 10 Demo</span>
            <IoArrowForwardOutline aria-hidden="true" />
          </a>
        )}
        {youtubeWin11 && (
          <a
            href={youtubeWin11}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#EDE4D8] hover:text-[#FF4B35] transition-colors"
          >
            <span>Win 11 Demo</span>
            <IoArrowForwardOutline aria-hidden="true" />
          </a>
        )}
        {project.experienceMatch && (
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent('highlight-experience', {
                  detail: { id: project.experienceMatch },
                })
              )
            }
            className="inline-flex items-center gap-1.5 text-[#D9B68C] hover:text-[#FF4B35] transition-colors cursor-pointer"
          >
            <span>Hackathon Details</span>
            <IoArrowForwardOutline aria-hidden="true" />
          </button>
        )}
        {!deployment && !github && !youtubeWin10 && !youtubeWin11 && !project.experienceMatch && (
          <span className="font-mono text-[11px] text-[#B5A89E]">[Private / Internal]</span>
        )}
      </div>
    );
  };

  const focusedAtlasProject = projects[activeProjectIndex] || projects[0];

  const handlePavilionSelect = (idx) => {
    selectProjectIndex(idx);
    setActiveFilter('all');
    const targetProject = projects[idx];
    if (targetProject) {
      setHighlightedId(targetProject.id);
      const el = document.getElementById(`specimen-${targetProject.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 bg-[#161110]/90 backdrop-blur-md border border-[#2F2421] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-[#2F2421]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF705E] mb-3 flex items-center gap-2.5">
                <span className="w-4 h-[1px] bg-[#FF4B35]" aria-hidden="true" />
                <span>04 · Third Orbit — Projects</span>
              </div>
              <h2 className="font-display text-display-lg font-bold tracking-tight text-[#F5EFE6]">
                Exhibition <span className="italic font-normal text-[#FF4B35]">Worlds.</span>
              </h2>
              <p className="text-[#EDE4D8]/85 text-sm sm:text-base mt-3 max-w-[56ch]">
                Six miniature floating architectural worlds orbit across the Third Ring. Select an
                installation below or click its 3D world to illuminate that project and inspect its
                full engineering dossier.
              </p>
            </div>

            {/* Filter Lenses */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isSelected = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(opt.key)}
                    className={`px-4 py-2 text-xs font-arch font-semibold tracking-wide border transition-colors duration-150 cursor-pointer active:scale-[0.97] ${
                      isSelected
                        ? 'bg-[#FF4B35] border-[#FF4B35] text-[#171110]'
                        : 'bg-[#0D0A09] border-[#2F2421] text-[#EDE4D8] hover:border-[#FF4B35]/60'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Exhibition Pavilion Strip synced with AtlasWorld Zone 4 Totems */}
          <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {projects.map((p, idx) => {
                const isFocused = idx === activeProjectIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePavilionSelect(idx)}
                    className={`px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                      isFocused
                        ? 'bg-[#FF4B35] border-[#FF4B35] text-[#171110] font-bold'
                        : 'bg-[#0D0A09] border-[#2F2421] text-[#EDE4D8] hover:border-[#FF4B35]/60'
                    }`}
                  >
                    {ROMAN_ORDINALS[idx] || idx + 1} · {p.title.split('—')[0].trim()}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#FF705E]">
              3D Totem Focus: {focusedAtlasProject?.specimenCode}
            </span>
          </div>
        </header>

        {/* Open Architectural Exhibition Stage exposing the 6 Floating 3D Project Worlds */}
        <div className="hidden lg:flex h-[160px] items-end justify-end pb-4 px-2 font-mono text-[11px] uppercase tracking-wider text-[#EDE4D8]/80 pointer-events-none">
          <span>Third Orbit Installations — Click Any Floating World to Highlight</span>
        </div>

        {/* Lead Asymmetric Exhibition Plate */}
        {leadSpecimen && (
          <motion.article
            id={`specimen-${leadSpecimen.id}`}
            onMouseEnter={() => focusProjectInAtlas(leadSpecimen.id)}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-10 grid lg:grid-cols-[1.2fr_1fr] bg-[#161110]/90 backdrop-blur-md border scroll-mt-28 transition-colors duration-300 pointer-events-auto shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
              highlightedId === leadSpecimen.id ||
              projects[activeProjectIndex]?.id === leadSpecimen.id
                ? 'border-[#FF4B35] ring-2 ring-[#FF4B35]/60'
                : 'border-[#2F2421] hover:border-[#FF4B35]/60'
            }`}
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#0D0A09] border-b lg:border-b-0 lg:border-r border-[#2F2421] group">
              <img
                src={leadSpecimen.image}
                alt={leadSpecimen.title}
                width={1264}
                height={848}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </div>

            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs">
                  <span className="text-[#FF705E] font-semibold">{leadSpecimen.category}</span>
                  <span className="text-[#B5A89E]">{leadSpecimen.specimenCode}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F5EFE6] mb-3">
                  {leadSpecimen.title}
                </h3>

                <p className="text-[#EDE4D8] text-sm sm:text-base leading-relaxed mb-6">
                  {leadSpecimen.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {leadSpecimen.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#0D0A09] border border-[#2F2421] font-mono text-xs text-[#EDE4D8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {renderLinks(leadSpecimen)}
            </div>
          </motion.article>
        )}

        {/* Asymmetric Secondary Specimen Plates */}
        {restSpecimens.length > 0 && (
          <div className="grid md:grid-cols-2 gap-7">
            {restSpecimens.map((project, idx) => {
              const isHighlighted =
                highlightedId === project.id || projects[activeProjectIndex]?.id === project.id;
              return (
                <article
                  id={`specimen-${project.id}`}
                  key={project.id}
                  onMouseEnter={() => focusProjectInAtlas(project.id)}
                  className={`group flex flex-col bg-[#161110]/90 backdrop-blur-md border scroll-mt-28 transition-colors duration-200 pointer-events-auto shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${
                    isHighlighted
                      ? 'border-[#FF4B35] ring-2 ring-[#FF4B35]/60'
                      : 'border-[#2F2421] hover:border-[#FF4B35]/60'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0A09] border-b border-[#2F2421]">
                    <img
                      src={project.image}
                      alt={project.title}
                      width={1264}
                      height={848}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-3 mb-3 font-mono text-xs">
                      <span className="text-[#FF705E] font-semibold">{project.category}</span>
                      <span className="text-[#B5A89E]">{project.specimenCode}</span>
                    </div>

                    <h3 className="font-arch text-xl sm:text-2xl font-bold text-[#F5EFE6] group-hover:text-[#FF705E] transition-colors mb-2.5">
                      {project.title}
                    </h3>

                    <p className="text-[#B5A89E] text-sm leading-relaxed mb-5 flex-grow">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-[#0D0A09] border border-[#2F2421] font-mono text-[11px] text-[#EDE4D8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {renderLinks(project)}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
