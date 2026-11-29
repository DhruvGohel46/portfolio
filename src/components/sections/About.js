'use client';

import { motion } from 'framer-motion';
import { IoFingerPrintOutline, IoLayersOutline, IoPulseOutline } from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';
import GlassCard from '../ui/GlassCard';

const STAT_METRICS = [
  { label: 'OS_SEC', value: 94 },
  { label: 'AI_VISION', value: 92 },
  { label: 'SYS_ARCH', value: 90 },
  { label: 'AGENTS', value: 89 },
  { label: 'EXPLOITS', value: 86 },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-16">
          <div className="mb-5">
            <SystemTag label="IDENT_FILE" value="DHRUV.JSON" />
          </div>
          <h2 className="font-cyber text-display-lg font-extrabold tracking-tight text-foreground">
            Mission &amp; <span className="text-cyan-400 neon-glow">Architecture.</span>
          </h2>
        </header>

        <div className="grid lg:grid-cols-[1.15fr_1.35fr] gap-8 lg:gap-12 items-start border-t border-cyan-400/20 pt-10 sm:pt-12">
          {/* Left: Biometric Narrative + Radar Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-base sm:text-lg text-[#a0a0cc] leading-relaxed"
          >
            <p>
              I am a <span className="font-semibold text-cyan-300">Security Researcher</span> and Computer Engineering student at{' '}
              <span className="text-foreground font-medium">GTU-SET</span>, driven by a deep fascination with how systems break and how to make them unbreakable.
            </p>
            <p>
              Beyond traditional software engineering, I specialize in{' '}
              <span className="text-fuchsia-300 font-medium">OS-level security</span>, low-level binary analysis, and resilient multi-agent AI architectures. Security is not an afterthought — it is the bedrock of modern infrastructure.
            </p>

            {/* Biometric Stat Bars + Mini SVG Radar */}
            <GlassCard className="p-5 sm:p-6 rounded-xl" scanline>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-cyan-400/20">
                <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
                  BIOMETRIC_TELEMETRY // CORE_METRICS
                </span>
                <span className="font-mono text-[11px] text-[#39FF14]">VERIFIED</span>
              </div>

              <div className="grid sm:grid-cols-[1fr_140px] gap-6 items-center">
                <div className="space-y-3">
                  {STAT_METRICS.map((m) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-cyan-200/80">{m.label}</span>
                        <span className="text-cyan-400">{m.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#0a0a0f] rounded-full overflow-hidden border border-cyan-400/15">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_8px_#00FFFF]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom SVG Cyber Pentagon Radar */}
                <svg viewBox="0 0 120 120" className="w-32 h-32 mx-auto">
                  <polygon
                    points="60,10 108,45 90,102 30,102 12,45"
                    fill="none"
                    stroke="rgba(0,255,255,0.22)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="60,26 92,50 80,88 40,88 28,50"
                    fill="none"
                    stroke="rgba(0,255,255,0.15)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="60,15 102,47 84,95 36,92 18,48"
                    fill="rgba(0,255,255,0.18)"
                    stroke="#00FFFF"
                    strokeWidth="1.5"
                  />
                  <circle cx="60" cy="15" r="2.5" fill="#00FFFF" />
                  <circle cx="102" cy="47" r="2.5" fill="#FF00FF" />
                  <circle cx="84" cy="95" r="2.5" fill="#00FFFF" />
                  <circle cx="36" cy="92" r="2.5" fill="#00FFFF" />
                  <circle cx="18" cy="48" r="2.5" fill="#FF00FF" />
                </svg>
              </div>
            </GlassCard>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <SystemTag label="DISCIPLINE" value="Kernel Security" />
              <SystemTag label="STATUS" value="Active / On-Site" />
            </div>
          </motion.div>

          {/* Right: 3 Tactical Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-5"
          >
            {[
              {
                icon: IoFingerPrintOutline,
                code: 'MOD_01',
                title: 'Tactical Thinking',
                desc: "Approaching every system with an adversary's mindset to anticipate and neutralize threats before they manifest.",
                color: 'cyan',
              },
              {
                icon: IoLayersOutline,
                code: 'MOD_02',
                title: 'Full-Stack Resilience',
                desc: 'Engineering offline-first applications with security baked into every layer — from UI validation to cryptographic audit trails.',
                color: 'magenta',
              },
              {
                icon: IoPulseOutline,
                code: 'MOD_03',
                title: 'Continuous Research',
                desc: 'Constantly auditing OS internals, deep learning pipelines, and autonomous agent orchestration to stay ahead of the curve.',
                color: 'cyan',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <GlassCard
                  key={pillar.code}
                  neonColor={pillar.color}
                  className="p-6 sm:p-7 rounded-xl"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-2xl text-cyan-300 flex-shrink-0 group-hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all">
                      <Icon />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] text-fuchsia-400/80 tracking-widest mb-1">
                        {pillar.code}
                      </div>
                      <h3 className="font-cyber font-bold text-lg text-foreground group-hover:text-cyan-300 transition-colors mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#8c8cb8] leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
