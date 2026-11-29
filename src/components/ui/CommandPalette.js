'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoTerminalOutline, IoCloseOutline, IoArrowForwardOutline, IoFlashOutline } from 'react-icons/io5';

const NAV_LINKS = [
  { label: 'HOME_BASE', href: '#', id: '00', cmd: 'cd ~' },
  { label: 'MISSION_DOSSIER', href: '#about', id: '01', cmd: 'cat about.json' },
  { label: 'NEURAL_ARSENAL', href: '#skills', id: '02', cmd: 'ls /skills' },
  { label: 'FIELD_INTERNSHIPS', href: '#internships', id: '03', cmd: 'cat internships.log' },
  { label: 'HACKATHON_ARENA', href: '#hackathons', id: '04', cmd: 'cat hackathons.log' },
  { label: 'CLASSIFIED_SYSTEMS', href: '#projects', id: '05', cmd: 'ls /projects' },
  { label: 'CREDENTIALS_VAULT', href: '#achievements', id: '06', cmd: 'verify --certs' },
  { label: 'SECURE_UPLINK', href: '#contact', id: '07', cmd: 'ssh dhruv@node' },
];

const COMMAND_OUTPUTS = {
  help: [
    'AVAILABLE COMMANDS:',
    '  whoami      -> Display operator identity & clearance',
    '  scan        -> Run simulated network & system scan',
    '  projects    -> List flagship engineering & security builds',
    '  hack        -> Unlock secret ROOT_ACCESS overdrive',
    '  clear       -> Clear terminal output',
    '  Or click any sector below to teleport immediately.',
  ],
  whoami: [
    'OPERATOR: Dhruv Gohel (GTU-SET Computer Engineering)',
    'ROLE:     OS Security Researcher // AI & Systems Engineer',
    'FOCUS:    Kernel Exploitation, Computer Vision (SARDET), Multi-Agent AI (InfoOS)',
    'STATUS:   ONLINE // READY FOR DEPLOYMENT',
  ],
  scan: [
    '[+] Scanning node 127.0.0.1 // DHRUV_PORTFOLIO_OS...',
    '[+] Port 443  OPEN  -> SARDET Satellite Pipeline (93.05% mAP@50)',
    '[+] Port 8080 OPEN  -> InfoOS Offline Multi-Agent POS (7 Agents)',
    '[+] Port 1337 OPEN  -> Project Shrink OS Security Research',
    '[✓] 0 vulnerabilities found. Perimeter secured.',
  ],
  projects: [
    '01. Project Shrink   [OS SECURITY]     C++, ASM, x64dbg',
    '02. SARDET           [AI / VISION]     PyTorch, YOLO11-OBB, ConvNeXt',
    '03. InfoOS POS       [SYS ARCH]        Electron, Flask, 7-Agent Graph',
    '04. RailQR Logistics [AI / EMBEDDED]   Python, Ollama, QR Telemetry',
    '05. WOFO Assistant   [AI / RAG]        Gemini, Qdrant Vector DB',
    '06. COSO Platform    [FULLSTACK]       Django, PostgreSQL, RBAC',
  ],
};

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [logs, setLogs] = useState([
    'DHRUV_OS v4.6 // CYBERDECK TERMINAL READY. Type "help" or select a sector.',
  ]);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = query.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs(['TERMINAL CLEARED. Type "help" for commands.']);
      setQuery('');
      return;
    }

    if (cmd === 'hack' || cmd === 'overdrive') {
      document.documentElement.classList.toggle('cyber-overdrive');
      window.dispatchEvent(new CustomEvent('cyber-unlock-root'));
      setLogs((prev) => [
        ...prev,
        `> ${query}`,
        '[⚡] ROOT_ACCESS GRANTED! Overdrive visual matrix toggled.',
      ]);
      setQuery('');
      return;
    }

    const matched = COMMAND_OUTPUTS[cmd];
    if (matched) {
      setLogs((prev) => [...prev, `> ${query}`, ...matched]);
    } else {
      // Try matching a nav link
      const linkMatch = NAV_LINKS.find(
        (l) => l.label.toLowerCase().includes(cmd) || l.cmd.toLowerCase().includes(cmd)
      );
      if (linkMatch) {
        setLogs((prev) => [...prev, `> ${query}`, `[→] Teleporting to ${linkMatch.label}...`]);
        setTimeout(() => {
          onClose();
          if (linkMatch.href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.querySelector(linkMatch.href)?.scrollIntoView({ behavior: 'smooth' });
          }
        }, 250);
      } else {
        setLogs((prev) => [
          ...prev,
          `> ${query}`,
          `[!] Unknown command "${cmd}". Try: help, whoami, scan, projects, hack, clear`,
        ]);
      }
    }
    setQuery('');
  };

  const filteredLinks = NAV_LINKS.filter(
    (l) =>
      !query.trim() ||
      l.label.toLowerCase().includes(query.toLowerCase()) ||
      l.cmd.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: '-50%', y: 20 }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: 0 }}
            exit={{ opacity: 0, scale: 0.94, x: '-50%', y: 20 }}
            className="fixed top-8 sm:top-[10%] left-1/2 w-[94%] max-w-2xl z-50 glass-panel border border-cyan-400/40 rounded-xl shadow-[0_0_50px_rgba(0,255,255,0.2)] overflow-hidden"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d0d16] border-b border-cyan-400/25">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_6px_#FF00FF]" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00FFFF]" />
                <span className="ml-2 font-mono text-xs text-cyan-300 tracking-widest uppercase">
                  CYBERDECK_TERMINAL // ROOT@DHRUV
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer"
                aria-label="Close terminal"
              >
                <IoCloseOutline className="text-lg" />
              </button>
            </div>

            {/* Command Input */}
            <form onSubmit={handleCommand} className="flex items-center gap-3 px-4 py-3 border-b border-cyan-400/20 bg-[#0a0a0f]/80">
              <IoTerminalOutline className="text-cyan-400 text-lg flex-shrink-0" />
              <span className="font-mono text-xs text-fuchsia-400 flex-shrink-0">root@dhruv:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Type "help", "scan", "hack", or search sector...'
                className="w-full bg-transparent focus:outline-none text-cyan-100 placeholder:text-cyan-400/35 font-mono text-sm"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 font-mono text-[11px] uppercase hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer"
              >
                RUN
              </button>
            </form>

            {/* Terminal Output Console */}
            <div className="px-4 py-3 bg-black/50 border-b border-cyan-400/15 max-h-36 overflow-y-auto font-mono text-xs space-y-1">
              {logs.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith('>')
                      ? 'text-fuchsia-300'
                      : line.startsWith('[✓]') || line.startsWith('[⚡]')
                      ? 'text-[#39FF14]'
                      : line.startsWith('[!]')
                      ? 'text-yellow-400'
                      : 'text-cyan-200/85'
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Quick Sector Teleport List */}
            <div className="p-2 max-h-64 overflow-y-auto">
              <div className="px-3 py-1.5 flex items-center justify-between text-[11px] font-mono text-cyan-400/60 uppercase tracking-widest">
                <span>SECTOR_TELEPORT</span>
                <span className="flex items-center gap-1 text-fuchsia-400/80">
                  <IoFlashOutline /> QUICK_JUMP
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-1.5 mt-1">
                {filteredLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-transparent hover:border-cyan-400/30 hover:bg-cyan-400/10 group transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[11px] font-mono text-cyan-400/60">{link.id}</span>
                      <div className="truncate">
                        <div className="font-mono text-xs font-semibold text-foreground group-hover:text-cyan-300 truncate">
                          {link.label}
                        </div>
                        <div className="font-mono text-[10px] text-[#6b6b8d] truncate">{link.cmd}</div>
                      </div>
                    </div>
                    <IoArrowForwardOutline className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-cyan-400/20 bg-[#0d0d16] flex items-center justify-between text-[11px] font-mono text-cyan-400/60">
              <span>TRY: help • scan • projects • hack</span>
              <span>ESC TO EXIT</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
