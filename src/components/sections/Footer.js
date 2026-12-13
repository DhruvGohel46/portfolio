'use client';

import { IoLogoGithub, IoMailOutline, IoArrowUpOutline } from 'react-icons/io5';
import { ANOMALY_CATALOG, useBiosphere } from '../ui/BiosphereContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { discovered, totalAnomalies } = useBiosphere();

  return (
    <footer className="py-12 px-4 sm:px-6 pb-28 md:pb-24 lg:pb-14 xl:pr-14 2xl:pr-6 border-t border-[#2F2421] bg-[#0D0A09]/95 backdrop-blur-md text-[#F5EFE6] pointer-events-auto">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="font-display italic font-bold text-2xl text-[#F5EFE6]">
              Dhruv Gohel
            </div>
            <p className="text-[#B5A89E] text-xs font-mono tracking-wider uppercase mt-1">
              OS Security · Computer Vision · Autonomous Systems
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/DhruvGohel46"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dhruv Gohel on GitHub"
              className="w-11 h-11 bg-[#161110] border border-[#2F2421] flex items-center justify-center text-[#F5EFE6] hover:bg-[#FF4B35] hover:text-[#171110] hover:border-[#FF4B35] transition-colors text-lg"
            >
              <IoLogoGithub aria-hidden="true" />
            </a>
            <a
              href="mailto:dhruvgohel460@gmail.com"
              aria-label="Email Dhruv Gohel"
              className="w-11 h-11 bg-[#161110] border border-[#2F2421] flex items-center justify-center text-[#F5EFE6] hover:bg-[#FF4B35] hover:text-[#171110] hover:border-[#FF4B35] transition-colors text-lg"
            >
              <IoMailOutline aria-hidden="true" />
            </a>
            <a
              href="#hero"
              aria-label="Return to top of observatory"
              className="w-11 h-11 bg-[#161110] border border-[#2F2421] flex items-center justify-center text-[#F5EFE6] hover:bg-[#FF4B35] hover:text-[#171110] hover:border-[#FF4B35] transition-colors text-lg"
            >
              <IoArrowUpOutline aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Curiosity Exploration Strip */}
        <div className="pt-6 border-t border-[#2F2421] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#B5A89E]">
            <span>
              Observatory Secrets Discovered:{' '}
              <strong className="text-[#FF705E] tabular-nums">
                {discovered.length}/{totalAnomalies}
              </strong>
            </span>
            <span className="hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5" aria-label="Discovered secret seals">
              {ANOMALY_CATALOG.map((item) => {
                const found = discovered.includes(item.id);
                return (
                  <span
                    key={item.id}
                    title={found ? `${item.label} (Discovered)` : `Undiscovered: ${item.hint}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      found ? 'bg-[#FF4B35]' : 'bg-[#2F2421]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="text-xs font-mono text-[#B5A89E]">
            © {currentYear} Dhruv Gohel
          </div>
        </div>
      </div>
    </footer>
  );
}
