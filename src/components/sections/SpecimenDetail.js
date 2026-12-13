'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  IoArrowBackOutline,
  IoArrowForwardOutline,
  IoLogoGithub,
  IoOpenOutline,
  IoVideocamOutline,
} from 'react-icons/io5';
import Navbar from './Navbar';
import Footer from './Footer';
import AIAssistant from '../ui/AIAssistant';
import { projects, experiences } from '@/utils/portfolioData';
import { getProjectLinks } from './Projects';

export default function SpecimenDetail({ projectId }) {
  const index = projects.findIndex((p) => p.id === projectId);
  const project = projects[index] || projects[0];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const relatedExp = project.experienceMatch
    ? experiences.find((e) => e.id === project.experienceMatch)
    : null;

  const { github, deployment, youtubeWin10, youtubeWin11 } = getProjectLinks(project);

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#0D0A09] text-[#F5EFE6]">
      <Navbar />

      <main id="main-content" className="relative z-10 pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#2F2421]">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-arch font-semibold uppercase tracking-wider text-[#EDE4D8] hover:text-[#FF4B35] transition-colors"
            >
              <IoArrowBackOutline aria-hidden="true" />
              <span>Return to Specimen Gallery</span>
            </Link>
            <span className="font-mono text-xs text-[#FF705E]">
              {project.specimenCode} · {project.category}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          >
            <h1 className="font-display text-display-lg font-bold tracking-tight text-[#F5EFE6] mb-5">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-[#EDE4D8] leading-relaxed max-w-[66ch] mb-10">
              {project.desc}
            </p>

            {/* Primary Visual Exhibition Plate */}
            <div className="grid lg:grid-cols-[1.35fr_0.95fr] gap-8 items-start mb-14">
              <div className="border border-[#2F2421] bg-[#161110] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  width={1264}
                  height={848}
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-[#EDE4D8] text-[#171110] p-6 sm:p-8 border border-[#D5C6B5] space-y-6">
                <div>
                  <h2 className="font-display italic text-2xl font-bold text-[#171110] mb-2">
                    Architectural Thesis
                  </h2>
                  <p className="text-sm sm:text-base text-[#302623] leading-relaxed">
                    {project.architectureThesis}
                  </p>
                </div>

                {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                  <div className="pt-4 border-t border-[#171110]/15">
                    <h3 className="font-arch font-bold text-xs uppercase tracking-wider text-[#C93322] mb-3">
                      Key Engineering Traits
                    </h3>
                    <ul className="space-y-2 text-sm text-[#171110]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="text-[#FF4B35] font-bold" aria-hidden="true">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-[#171110]/15">
                  <div className="font-arch font-bold text-xs uppercase tracking-wider text-[#544743] mb-3">
                    Stack Components
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-[#171110] text-[#F5EFE6] font-mono text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* External Artifacts & Related Arena */}
            <div className="grid md:grid-cols-2 gap-6 mb-14">
              <div className="bg-[#161110] border border-[#2F2421] p-6 sm:p-7">
                <h2 className="font-arch font-bold text-base text-[#F5EFE6] mb-4">
                  Artifacts &amp; Repositories
                </h2>
                <div className="flex flex-wrap gap-3">
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF4B35] text-[#171110] hover:bg-[#FF705E] font-arch text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <IoLogoGithub className="text-base" aria-hidden="true" />
                      <span>Source Repository</span>
                    </a>
                  )}
                  {deployment && (
                    <a
                      href={deployment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D0A09] border border-[#2F2421] hover:border-[#FF4B35] text-[#F5EFE6] font-arch text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <IoOpenOutline aria-hidden="true" />
                      <span>External Documentation</span>
                    </a>
                  )}
                  {youtubeWin10 && (
                    <a
                      href={youtubeWin10}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D0A09] border border-[#2F2421] hover:border-[#FF4B35] text-[#F5EFE6] font-arch text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <IoVideocamOutline aria-hidden="true" />
                      <span>Windows 10 Demo</span>
                    </a>
                  )}
                  {youtubeWin11 && (
                    <a
                      href={youtubeWin11}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D0A09] border border-[#2F2421] hover:border-[#FF4B35] text-[#F5EFE6] font-arch text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <IoVideocamOutline aria-hidden="true" />
                      <span>Windows 11 Demo</span>
                    </a>
                  )}
                  {!github && !deployment && !youtubeWin10 && !youtubeWin11 && (
                    <span className="font-mono text-xs text-[#B5A89E]">
                      Private / Internal Research Specimen — Ask the Biosphere AI Guide for architectural details.
                    </span>
                  )}
                </div>
              </div>

              {relatedExp ? (
                <div className="bg-[#FF4B35] text-[#171110] p-6 sm:p-7">
                  <div className="font-mono text-xs uppercase tracking-wider mb-1 font-semibold">
                    Originating Arena · {relatedExp.period}
                  </div>
                  <h2 className="font-arch font-bold text-xl mb-2">{relatedExp.title}</h2>
                  <p className="text-sm text-[#171110]/90 leading-relaxed mb-4">
                    {relatedExp.desc}
                  </p>
                  <Link
                    href={`/#${relatedExp.id}`}
                    className="inline-flex items-center gap-2 font-arch text-xs font-bold uppercase tracking-wider underline underline-offset-4"
                  >
                    <span>View in Chronicle</span>
                    <IoArrowForwardOutline aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="bg-[#161110] border border-[#2F2421] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <h2 className="font-arch font-bold text-base text-[#F5EFE6] mb-2">
                      Need Deeper Technical Context?
                    </h2>
                    <p className="text-sm text-[#B5A89E]">
                      Open the Biosphere AI companion in the bottom-left corner to query specifics on{' '}
                      {project.title} or press Cmd+K / Ctrl+K to jump anywhere.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Prev / Next Specimen Traversal */}
            <nav
              aria-label="Adjacent specimens"
              className="grid sm:grid-cols-2 gap-4 pt-8 border-t border-[#2F2421]"
            >
              <Link
                href={`/systems/${prevProject.id}`}
                className="group p-5 bg-[#161110] border border-[#2F2421] hover:border-[#FF4B35] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-mono text-[11px] text-[#B5A89E] mb-1">
                    Previous Specimen
                  </div>
                  <div className="font-arch font-bold text-base text-[#F5EFE6] group-hover:text-[#FF705E]">
                    {prevProject.title}
                  </div>
                </div>
                <IoArrowBackOutline className="text-lg text-[#FF4B35]" aria-hidden="true" />
              </Link>

              <Link
                href={`/systems/${nextProject.id}`}
                className="group p-5 bg-[#161110] border border-[#2F2421] hover:border-[#FF4B35] transition-colors flex items-center justify-between gap-4 text-right"
              >
                <IoArrowForwardOutline className="text-lg text-[#FF4B35]" aria-hidden="true" />
                <div className="ml-auto">
                  <div className="font-mono text-[11px] text-[#B5A89E] mb-1">
                    Next Specimen
                  </div>
                  <div className="font-arch font-bold text-base text-[#F5EFE6] group-hover:text-[#FF705E]">
                    {nextProject.title}
                  </div>
                </div>
              </Link>
            </nav>
          </motion.div>
        </div>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
