'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { IoFingerPrintOutline, IoLayersOutline, IoPulseOutline } from 'react-icons/io5';
import { useBiosphere } from '../ui/BiosphereContext';

const STAT_METRICS = [
  {
    id: 'os_sec',
    label: 'OS_SEC',
    value: 94,
    note: 'Windows kernel boundary auditing, token mechanics & silent persistence defenses.',
    pt: [60, 14],
  },
  {
    id: 'ai_vision',
    label: 'AI_VISION',
    value: 92,
    note: 'Multi-model YOLO11-OBB & ConvNeXt pipelines across optical and SAR satellite feeds.',
    pt: [104, 46],
  },
  {
    id: 'sys_arch',
    label: 'SYS_ARCH',
    value: 90,
    note: 'Zero-latency offline-first execution cores backed by SQLite & deterministic sync.',
    pt: [86, 97],
  },
  {
    id: 'agents',
    label: 'AGENTS',
    value: 89,
    note: 'State-graph multi-agent orchestration with human-in-the-loop safety gates.',
    pt: [35, 95],
  },
  {
    id: 'exploits',
    label: 'EXPLOITS',
    value: 86,
    note: 'Dynamic binary debugging, privilege vector modeling & defensive forensics.',
    pt: [17, 48],
  },
];

const PILLARS = [
  {
    icon: IoFingerPrintOutline,
    index: 'I',
    title: 'Tactical Thinking',
    desc: "Approaching every system with an adversary's mindset to anticipate and neutralize threats before they manifest.",
  },
  {
    icon: IoLayersOutline,
    index: 'II',
    title: 'Full-Stack Resilience',
    desc: 'Engineering offline-first applications with security baked into every layer — from UI validation to cryptographic audit trails.',
  },
  {
    icon: IoPulseOutline,
    index: 'III',
    title: 'Continuous Research',
    desc: 'Constantly auditing OS internals, deep learning pipelines, and autonomous agent orchestration to stay ahead of the curve.',
  },
];

export default function About() {
  const [activeMetric, setActiveMetric] = useState(STAT_METRICS[0]);
  const [oculusAwakened, setOculusAwakened] = useState(false);
  const { discoverAnomaly } = useBiosphere();

  const handleOculusClick = () => {
    setOculusAwakened((prev) => !prev);
    discoverAnomaly('oculus-sun');
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Asymmetric Landscape Composition: Travertine Narrative Plaque + Open 3D Arches Aperture */}
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-start pb-12">
          <div className="bg-[#EDE4D8]/95 backdrop-blur-md text-[#171110] border border-[#D5C6B5] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8F1F12] font-semibold mb-4 flex items-center gap-2.5">
              <span className="w-4 h-[1px] bg-[#C93322]" aria-hidden="true" />
              <span>02 · First Orbit — About</span>
            </div>

            <h2 className="font-display text-display-lg font-bold tracking-tight text-[#171110] mb-6">
              Mission &amp;{' '}
              <span className="italic font-normal text-[#C93322]">Architecture.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#302623] leading-relaxed max-w-[54ch]">
              <p>
                I am a <strong className="font-semibold text-[#171110]">Security Researcher</strong> and
                Computer Engineering student at{' '}
                <strong className="font-semibold text-[#171110]">GTU-SET</strong>, driven by a deep
                fascination with how systems break and how to make them unbreakable.
              </p>
              <p>
                Beyond conventional software engineering, I specialize in{' '}
                <strong className="font-semibold text-[#C93322]">OS-level security</strong>, low-level
                binary analysis, and resilient multi-agent AI architectures. Security is not an
                afterthought — it is the bedrock of modern infrastructure.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs">
              <span className="px-3 py-1.5 bg-[#171110] text-[#F5EFE6]">
                Discipline · Kernel Security
              </span>
              <span className="px-3 py-1.5 border border-[#171110]/30 text-[#171110]">
                Status · Active / On-Site
              </span>
            </div>
          </div>

          {/* Right Column: Open Spatial Corridor + Sanctuary Plate */}
          <div className="flex flex-col justify-between gap-6 lg:pt-28">
            <div className="hidden lg:flex items-center justify-end font-mono text-[11px] uppercase tracking-wider text-[#EDE4D8]/85 px-2">
              <span>First Orbit Sanctuary · Touch Vermilion Core Sphere →</span>
            </div>

            {/* Original Biomorphic Sanctuary Artwork */}
            <figure className="relative bg-[#EDE4D8]/95 backdrop-blur-md text-[#171110] p-4 border border-[#D5C6B5] shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
              <div className="relative overflow-hidden border border-[#171110]/20 bg-[#171110]">
                <img
                  src="/art/vermilion-sanctuary.webp"
                  alt="Surrealist travertine and obsidian pavilion cradling a suspended electric vermilion sphere over still dark water"
                  width={1344}
                  height={756}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#302623]">
                <span>Sanctuary I — Travertine Ribs &amp; Suspended Vermilion Core</span>
                <span className="font-semibold text-[#8F1F12]">Architectural Study</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Biometric Observatory + Three Architectural Pillars */}
        <div className="grid lg:grid-cols-[1.05fr_1.2fr] gap-8 lg:gap-12 pt-4 items-start">
          {/* Interactive Biometric Pentagon Observatory */}
          <div className="bg-[#161110]/95 backdrop-blur-md text-[#F5EFE6] p-6 sm:p-8 border border-[#2F2421] shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#2F2421]">
              <h3 className="font-arch font-bold text-base sm:text-lg text-[#F5EFE6]">
                Core Telemetry Observatory
              </h3>
              <span className="font-mono text-[11px] text-[#FF705E] uppercase tracking-wider">
                Click vertex or core
              </span>
            </div>

            <div className="grid sm:grid-cols-[1fr_160px] gap-6 items-center">
              <div className="space-y-3">
                {STAT_METRICS.map((m) => {
                  const isActive = activeMetric.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMetric(m)}
                      onMouseEnter={() => setActiveMetric(m)}
                      className={`w-full text-left p-2.5 transition-colors cursor-pointer ${
                        isActive ? 'bg-[#211917]' : 'hover:bg-[#211917]/50'
                      }`}
                    >
                      <div className="flex justify-between font-mono text-xs mb-1.5 tabular-nums">
                        <span className={isActive ? 'text-[#FF705E] font-bold' : 'text-[#EDE4D8]'}>
                          {m.label}
                        </span>
                        <span className="text-[#F5EFE6]">{m.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#0D0A09] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
                          className="h-full bg-[#FF4B35]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive SVG Sanctuary Pentagon + Hidden Oculus Anomaly */}
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 120 120" className="w-36 h-36">
                  <polygon
                    points="60,10 108,45 90,102 30,102 12,45"
                    fill="none"
                    stroke="rgba(237,228,216,0.22)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="60,26 92,50 80,88 40,88 28,50"
                    fill="none"
                    stroke="rgba(237,228,216,0.14)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="60,14 104,46 86,97 35,95 17,48"
                    fill={oculusAwakened ? 'rgba(255,75,53,0.34)' : 'rgba(255,75,53,0.18)'}
                    stroke="#FF4B35"
                    strokeWidth="1.5"
                  />
                  {/* Hidden Central Vermilion Oculus Button */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Awaken Sanctuary Oculus secret"
                    onClick={handleOculusClick}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOculusClick();
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={oculusAwakened ? 10 : 7}
                      fill="#FF4B35"
                      className="transition-[r,fill] duration-200"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={oculusAwakened ? 16 : 12}
                      fill="none"
                      stroke="#D9B68C"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  </g>

                  {STAT_METRICS.map((m) => {
                    const isActive = activeMetric.id === m.id;
                    return (
                      <circle
                        key={m.id}
                        cx={m.pt[0]}
                        cy={m.pt[1]}
                        r={isActive ? 4.2 : 2.6}
                        fill={isActive ? '#F5EFE6' : '#FF4B35'}
                        className="cursor-pointer"
                        onClick={() => setActiveMetric(m)}
                      />
                    );
                  })}
                </svg>
                <span className="font-mono text-[10px] text-[#B5A89E] mt-1">
                  {oculusAwakened ? 'Oculus Awakened' : 'Touch Core Node'}
                </span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#2F2421] min-h-[52px]">
              <p className="text-sm text-[#EDE4D8] leading-relaxed">
                <strong className="font-mono text-[#FF705E] mr-2">{activeMetric.label}:</strong>
                {activeMetric.note}
              </p>
            </div>
          </div>

          {/* Architectural Triptych Pillars */}
          <div className="bg-[#EDE4D8]/95 backdrop-blur-md text-[#171110] border border-[#D5C6B5] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] divide-y divide-[#171110]/15 pointer-events-auto">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.index} className="py-7 first:pt-2 last:pb-2 flex items-start gap-5">
                  <div className="w-11 h-11 bg-[#171110] text-[#FF4B35] flex items-center justify-center text-xl flex-shrink-0">
                    <Icon aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display italic text-lg text-[#C93322] font-bold">
                        {pillar.index}.
                      </span>
                      <h3 className="font-arch font-bold text-xl text-[#171110]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#302623] leading-relaxed max-w-[54ch]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
