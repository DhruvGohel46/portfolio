'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  IoShieldCheckmarkOutline,
  IoHardwareChipOutline,
  IoAnalyticsOutline,
  IoGitNetworkOutline,
  IoCodeSlashOutline,
  IoArrowForwardOutline,
} from 'react-icons/io5';
import { skills as skillsData, projects } from '@/utils/portfolioData';
import { useBiosphere } from '../ui/BiosphereContext';

// Map the 5 3D sculptural installations in AtlasWorld Zone 3 to Dhruv's real capabilities & portfolioData.js
const STRUCTURE_DISCIPLINES = [
  {
    id: 'cybersecurity',
    structureCode: 'Monolith I · Octahedron',
    title: 'Cybersecurity',
    icon: IoShieldCheckmarkOutline,
    subtitle: 'Kernel isolation, persistence auditing, and offensive-informed OS defense.',
    skills: skillsData[0]?.skills || [],
  },
  {
    id: 'aiml',
    structureCode: 'Monolith II · Neural Knot',
    title: 'AI & ML',
    icon: IoHardwareChipOutline,
    subtitle: 'Multi-stage vision pipelines, state-graph agents, and offline hybrid RAG.',
    skills: ['YOLOv11-OBB', 'ConvNeXt & ViT', 'LangGraph Orchestration', 'FAISS Hybrid RAG', 'Whisper & TTS'],
  },
  {
    id: 'datascience',
    structureCode: 'Monolith III · Polyhedral Prism',
    title: 'Data Science',
    icon: IoAnalyticsOutline,
    subtitle: 'Multi-band satellite fusion, geospatial telemetry, and quantitative scoring.',
    skills: ['Multi-Band SAR Fusion', 'GeoTIFF Geospatial Pipelines', 'SQLite WAL Indexing', 'Anomaly Detection', 'PyTorch Inference'],
  },
  {
    id: 'networking',
    structureCode: 'Monolith IV · Ring Arch',
    title: 'Networking',
    icon: IoGitNetworkOutline,
    subtitle: 'Packet inspection, proxy interception, binary debugging, and tactical tooling.',
    skills: skillsData[2]?.skills || [],
  },
  {
    id: 'engineering',
    structureCode: 'Monolith V · Cantilever Slab',
    title: 'Engineering',
    icon: IoCodeSlashOutline,
    subtitle: 'Offline-first full-stack architectures built for resilience and zero latency.',
    skills: skillsData[1]?.skills || [],
  },
];

const POWER_LEVELS = {
  'OS Security': 95,
  'Kernel Exploitation': 90,
  'Penetration Testing': 92,
  'Digital Forensics': 88,
  'Binary Analysis': 89,
  'YOLOv11-OBB': 93,
  'ConvNeXt & ViT': 90,
  'LangGraph Orchestration': 92,
  'FAISS Hybrid RAG': 91,
  'Whisper & TTS': 89,
  'Multi-Band SAR Fusion': 92,
  'GeoTIFF Geospatial Pipelines': 90,
  'SQLite WAL Indexing': 91,
  'Anomaly Detection': 88,
  'PyTorch Inference': 91,
  Metasploit: 90,
  Wireshark: 92,
  'Burp Suite': 91,
  'GDB / OllyDbg': 87,
  PowerShell: 93,
  'React / Next.js': 95,
  'Python / Django': 94,
  PostgreSQL: 88,
  'Node.js': 91,
  'API Architecture': 93,
};

const SKILL_PROJECT_FALLBACKS = {
  'YOLOv11-OBB': ['sardet'],
  'ConvNeXt & ViT': ['sardet'],
  'LangGraph Orchestration': ['infoos-pos'],
  'FAISS Hybrid RAG': ['wofo-assistant'],
  'Whisper & TTS': ['wofo-assistant', 'coso-platform'],
  'Multi-Band SAR Fusion': ['sardet'],
  'GeoTIFF Geospatial Pipelines': ['sardet'],
  'SQLite WAL Indexing': ['infoos-pos', 'railqr-logistics'],
  'Anomaly Detection': ['project-shrink', 'sardet'],
  'PyTorch Inference': ['sardet'],
};

export default function Skills() {
  const { activeSkillIndex, selectSkillIndex } = useBiosphere();
  const activeCategory = STRUCTURE_DISCIPLINES[activeSkillIndex] || STRUCTURE_DISCIPLINES[0];
  const [selectedSkill, setSelectedSkill] = useState(activeCategory.skills[0]);

  // Keep selected individual skill synchronized when clicking a 3D totem in AtlasWorld
  useEffect(() => {
    const nextCat = STRUCTURE_DISCIPLINES[activeSkillIndex] || STRUCTURE_DISCIPLINES[0];
    if (!nextCat.skills.includes(selectedSkill)) {
      setSelectedSkill(nextCat.skills[0]);
    }
  }, [activeSkillIndex, selectedSkill]);

  const handleStructureSelect = (idx) => {
    selectSkillIndex(idx);
    const nextCat = STRUCTURE_DISCIPLINES[idx];
    if (nextCat?.skills?.[0]) {
      setSelectedSkill(nextCat.skills[0]);
    }
  };

  const fallbackIds = SKILL_PROJECT_FALLBACKS[selectedSkill] || [];
  const connectedProjects = projects.filter(
    (p) =>
      fallbackIds.includes(p.id) ||
      (Array.isArray(p.relatedSkills) &&
        p.relatedSkills.some((rs) => rs.toLowerCase() === selectedSkill.toLowerCase()))
  );

  const jumpToProject = (projectId) => {
    window.dispatchEvent(new CustomEvent('highlight-project', { detail: { id: projectId } }));
  };

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-[#161110]/90 backdrop-blur-md border border-[#2F2421] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF705E] mb-3 flex items-center gap-2.5">
              <span className="w-4 h-[1px] bg-[#FF4B35]" aria-hidden="true" />
              <span>03 · Second Orbit — Skills</span>
            </div>
            <h2 className="font-display text-display-lg font-bold tracking-tight text-[#F5EFE6]">
              Orbital <span className="italic font-normal text-[#FF4B35]">Structures.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-[#EDE4D8]/90 max-w-md">
            Five sculptural structures travel along the Second Orbit representing Cybersecurity, AI
            &amp; ML, Data Science, Networking, and Engineering. Click any structure or its 3D form.
          </p>
        </header>

        {/* Open Architectural Aperture framing the 5 3D Skill Totems */}
        <div className="hidden lg:flex h-[180px] items-end justify-end pb-3 px-2 font-mono text-[11px] uppercase tracking-wider text-[#EDE4D8]/80 pointer-events-none">
          <span>Interactive 3D Gallery Stage — Click Any Totem</span>
        </div>

        <div className="grid lg:grid-cols-[0.95fr_1.55fr] gap-8 lg:gap-10 items-start min-w-0">
          {/* 5 Sculptural Domain Plates */}
          <div
            role="tablist"
            aria-label="Engineering sculptural structures"
            className="min-w-0 max-w-full flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 pointer-events-auto"
          >
            {STRUCTURE_DISCIPLINES.map((cat, idx) => {
              const isActive = idx === activeSkillIndex;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleStructureSelect(idx)}
                  className={`relative flex-shrink-0 flex items-center justify-between gap-4 px-5 py-4 border text-left transition-colors duration-200 cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#FF4B35] border-[#FF4B35] text-[#171110] shadow-[0_14px_34px_rgba(255,75,53,0.3)]'
                      : 'bg-[#161110]/90 backdrop-blur-md border-[#2F2421] text-[#F5EFE6] hover:border-[#FF4B35]/70'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Icon className="text-xl flex-shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          isActive ? 'text-[#171110]/80' : 'text-[#B5A89E]'
                        }`}
                      >
                        {cat.structureCode}
                      </div>
                      <span className="font-arch font-bold text-base whitespace-nowrap block">
                        {cat.title}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-[#171110]/85 font-semibold' : 'text-[#B5A89E]'
                    }`}
                  >
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Resonant Matrix Panel */}
          <div className="min-w-0 bg-[#161110]/90 backdrop-blur-md border border-[#2F2421] p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            >
                <div className="mb-7 pb-4 border-b border-[#2F2421] flex flex-wrap justify-between items-end gap-3">
                  <div>
                    <div className="font-mono text-[11px] text-[#FF705E] mb-1">
                      {activeCategory.structureCode}
                    </div>
                    <h3 className="font-arch text-xl sm:text-2xl font-bold text-[#F5EFE6]">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#B5A89E] max-w-xs text-left sm:text-right">
                    {activeCategory.subtitle}
                  </span>
                </div>

                <ul className="space-y-4">
                  {activeCategory.skills.map((skill) => {
                    const pct = POWER_LEVELS[skill] || 89;
                    const isPicked = selectedSkill === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          onMouseEnter={() => setSelectedSkill(skill)}
                          className={`w-full text-left p-3 border transition-colors duration-150 cursor-pointer ${
                            isPicked
                              ? 'bg-[#211917] border-[#FF4B35]/60'
                              : 'bg-transparent border-transparent hover:border-[#2F2421]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 mb-2">
                            <span
                              className={`font-arch font-medium text-base sm:text-lg ${
                                isPicked ? 'text-[#FF705E]' : 'text-[#F5EFE6]'
                              }`}
                            >
                              {skill}
                            </span>
                            <span className="font-mono text-xs text-[#EDE4D8] tabular-nums">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#0D0A09] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                              className={`h-full ${
                                isPicked ? 'bg-[#FF4B35]' : 'bg-[#8F1F12]'
                              }`}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Connected Specimens Cross-Reference */}
                <div className="mt-8 pt-5 border-t border-[#2F2421]">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#B5A89E] mb-3">
                    Applied in Exhibition ({selectedSkill})
                  </div>
                  {connectedProjects.length > 0 ? (
                    <div className="flex flex-wrap gap-2.5">
                      {connectedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => jumpToProject(proj.id)}
                          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0D0A09] border border-[#2F2421] hover:border-[#FF4B35] text-xs font-arch font-medium text-[#F5EFE6] hover:text-[#FF705E] transition-colors cursor-pointer active:scale-[0.97]"
                        >
                          <span>{proj.title}</span>
                          <IoArrowForwardOutline aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-mono text-[#B5A89E]">
                      Cross-cutting defensive and operational engineering toolset.
                    </p>
                  )}
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
