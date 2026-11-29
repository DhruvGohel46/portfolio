'use client';

import { IoLogoGithub, IoLogoLinkedin, IoLogoTwitter } from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-4 sm:px-6 pb-28 md:pb-10 border-t border-cyan-400/20 bg-[#08080d]/90 mt-16 sm:mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col">
          <div className="font-cyber text-xl font-bold tracking-wider text-foreground mb-1">
            DHRUV<span className="text-cyan-400 neon-glow">.SYS</span>
          </div>
          <p className="text-cyan-400/70 text-xs font-mono tracking-widest uppercase">
            SEC_ENGINEER // AI_ARCHITECT // RESEARCHER
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/DhruvGohel46"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-lg bg-[#111118] border border-cyan-400/25 flex items-center justify-center text-cyan-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_15px_rgba(0,255,255,0.45)] transition-all text-lg"
          >
            <IoLogoGithub />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-lg bg-[#111118] border border-cyan-400/25 flex items-center justify-center text-cyan-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_15px_rgba(0,255,255,0.45)] transition-all text-lg"
          >
            <IoLogoLinkedin />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="w-10 h-10 rounded-lg bg-[#111118] border border-cyan-400/25 flex items-center justify-center text-cyan-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_15px_rgba(0,255,255,0.45)] transition-all text-lg"
          >
            <IoLogoTwitter />
          </a>
        </div>

        <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2">
          <SystemTag label="SESSION" value="ACTIVE" />
          <div className="text-xs font-mono text-[#6b6b8d]">
            © {currentYear} DHRUV_GOHEL // ALL_RIGHTS_RESERVED
          </div>
        </div>
      </div>
    </footer>
  );
}
