'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  IoTerminalOutline,
  IoPersonOutline,
  IoHardwareChipOutline,
  IoBriefcaseOutline,
  IoTrophyOutline,
  IoCodeSlashOutline,
} from 'react-icons/io5';
import CommandPalette from '../ui/CommandPalette';

const navLinks = [
  { name: 'About', href: '/#about', id: 'about', icon: IoPersonOutline },
  { name: 'Skills', href: '/#skills', id: 'skills', icon: IoHardwareChipOutline },
  { name: 'Projects', href: '/#projects', id: 'projects', icon: IoCodeSlashOutline },
  { name: 'Practice', href: '/#internships', id: 'internships', icon: IoBriefcaseOutline },
  { name: 'Arenas', href: '/#hackathons', id: 'hackathons', icon: IoTrophyOutline },
];

export default function Navbar() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = ['about', 'skills', 'projects', 'internships', 'hackathons', 'achievements', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) current = id;
        }
      }
      setActiveSection(current);
    };

    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    const openConsole = () => setIsCommandOpen(true);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-biosphere-console', openConsole);
    window.addEventListener('open-cyber-terminal', openConsole);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-biosphere-console', openConsole);
      window.removeEventListener('open-cyber-terminal', openConsole);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-colors duration-200 pointer-events-auto ${
          scrolled
            ? 'py-3 bg-[#0D0A09]/90 backdrop-blur-md border-b border-[#2F2421]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-baseline gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4B35]"
          >
            <span className="font-display italic font-bold text-xl sm:text-2xl tracking-tight text-[#F5EFE6] whitespace-nowrap">
              Dhruv Gohel
            </span>
            <span className="hidden lg:inline font-mono text-[11px] text-[#FF4B35] tracking-wider">
              Observatory
            </span>
          </Link>

          {/* Desktop Architectural Navigation */}
          <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-xs font-arch font-medium tracking-wide transition-colors duration-150 ${
                    isActive
                      ? 'text-[#FF4B35] font-semibold'
                      : 'text-[#B5A89E] hover:text-[#F5EFE6]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-[#FF4B35]"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="/#contact"
              className={`relative px-3.5 py-2 text-xs font-arch font-medium tracking-wide transition-colors duration-150 ${
                activeSection === 'contact'
                  ? 'text-[#FF4B35] font-semibold'
                  : 'text-[#B5A89E] hover:text-[#F5EFE6]'
              }`}
            >
              Portal
            </a>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#161110]/90 border border-[#FF4B35]/50 hover:bg-[#FF4B35] hover:text-[#171110] text-[#F5EFE6] font-arch text-xs font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.97]"
              title="Open Biosphere Console (Cmd+K / Ctrl+K)"
            >
              <IoTerminalOutline className="text-sm" aria-hidden="true" />
              <span>Console</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-[#0D0A09]/70 text-[#B5A89E] border border-[#2F2421]">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Touch Navigation Dock (44px+ accessible targets) */}
      <nav
        aria-label="Mobile section navigation"
        className="lg:hidden fixed bottom-3 inset-x-3 mx-auto max-w-md z-40 pointer-events-auto"
      >
        <div className="bg-[#161110]/95 backdrop-blur-md border border-[#2F2421] px-1 py-1 grid grid-cols-5 items-center shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`min-w-0 flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors touch-manipulation active:scale-95 ${
                  isActive
                    ? 'text-[#FF4B35] font-semibold'
                    : 'text-[#B5A89E] hover:text-[#F5EFE6]'
                }`}
              >
                <Icon className="text-base mb-0.5" aria-hidden="true" />
                <span className="text-[10px] font-arch leading-none truncate max-w-full">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  );
}
