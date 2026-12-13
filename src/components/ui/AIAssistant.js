'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoCloseOutline,
  IoArrowForwardOutline,
  IoExpandOutline,
  IoContractOutline,
  IoRefreshOutline,
  IoCompassOutline,
} from 'react-icons/io5';
import ReactMarkdown from 'react-markdown';
import ParticleOrb from './ParticleOrb';

const DEFAULT_WELCOME_MESSAGE = {
  role: 'assistant',
  content: JSON.stringify({
    heading: 'Atlas Architecture & Research Guide',
    paragraphs: [
      "Welcome inside Dhruv Gohel's Observatory. Query any orbital installation—from kernel-level security research and satellite SAR computer vision to 7-agent offline orchestration.",
      'Context persists across turns, so feel free to ask follow-up questions about codebases, benchmarks, hackathons, or credentials.',
    ],
    bullets: [
      'SARDET — 93.05% mAP@50 optical & 79.28% SAR satellite intelligence pipeline',
      'InfoOS POS — 7-agent offline state graph & 0-token fast-path SQLite core',
      'Project Shrink — Windows 10/11 privilege boundaries & persistence research',
    ],
    closing: 'Select a research thread below or enter any question directly.',
  }),
};

const QUICK_THREADS = [
  { label: 'SARDET Pipeline', prompt: 'Tell me about SARDET' },
  { label: 'InfoOS Architecture', prompt: 'Explain InfoOS POS multi-agent architecture' },
  { label: 'OS Security', prompt: 'What is Project Shrink?' },
  { label: 'Contact & Seals', prompt: 'Share contact email and certifications' },
];

const STORAGE_KEY = 'dhruv_portfolio_atlas_chat_v3';

export default function AIAssistant() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState([DEFAULT_WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      if (messages.length > 0) localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleClearChat = () => {
    setMessages([DEFAULT_WELCOME_MESSAGE]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const sendQuery = async (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed || isLoading) return;

    setInput('');
    const currentMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(currentMessages);
    setIsLoading(true);
    setCurrentStep('Indexing Atlas archives…');

    const historyPayload = currentMessages
      .filter((m) => m.role === 'user' || m.role === 'assistant' || m.role === 'model')
      .slice(-10);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed, history: historyPayload }),
      });

      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      const steps = data.thinkingSteps || [];
      const text = data.text || '';

      for (const rawStep of steps) {
        const match = rawStep.match(/setThinkingStep\(['"](.*)['"]\)/);
        setCurrentStep(match ? match[1] : rawStep);
        await new Promise((resolve) => setTimeout(resolve, 320));
      }

      const rawText = typeof text === 'object' ? JSON.stringify(text) : text;
      setMessages((prev) => [...prev, { role: 'assistant', content: rawText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: JSON.stringify({
            heading: 'Signal Interrupted',
            paragraphs: [
              'The remote model did not respond cleanly, while local repository indexing remains active.',
              'Try querying SARDET, InfoOS POS, Project Shrink, hackathons, or contact details.',
            ],
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
      setCurrentStep(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(input);
  };

  const renderMessageContent = (content) => {
    const mdComponents = {
      a: ({ href, children }) => (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FF705E] hover:text-[#EDE4D8] underline decoration-[#FF4B35]/60 underline-offset-4 font-semibold transition-colors"
        >
          {children}
        </a>
      ),
      p: ({ children }) => <span className="inline">{children}</span>,
    };

    try {
      const parsed = JSON.parse(content);
      if (parsed && (parsed.paragraphs || parsed.heading || parsed.bullets)) {
        return (
          <div className="space-y-3 font-sans text-sm leading-relaxed text-left">
            {parsed.heading && (
              <h4 className="font-display text-lg font-bold text-[#F5EFE6] tracking-tight">
                {parsed.heading}
              </h4>
            )}
            {parsed.paragraphs &&
              parsed.paragraphs.map((para, idx) => (
                <div key={idx} className="text-[#EDE4D8] leading-relaxed whitespace-pre-wrap">
                  <ReactMarkdown components={mdComponents}>{para}</ReactMarkdown>
                </div>
              ))}
            {parsed.bullets && parsed.bullets.length > 0 && (
              <ul className="list-none space-y-2 pt-1">
                {parsed.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[#EDE4D8]">
                    <span
                      className="w-1.5 h-1.5 mt-2 bg-[#FF4B35] flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="flex-1 text-[13.5px]">
                      <ReactMarkdown components={mdComponents}>{bullet}</ReactMarkdown>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {parsed.closing && (
              <div className="text-[11.5px] font-mono text-[#B5A89E] border-t border-[#2F2421] pt-2.5 mt-3">
                <ReactMarkdown components={mdComponents}>{parsed.closing}</ReactMarkdown>
              </div>
            )}
          </div>
        );
      }
    } catch {}

    return (
      <div className="prose prose-sm prose-invert max-w-none break-words font-sans text-sm leading-relaxed text-left [&_a]:text-[#FF705E] [&_a]:underline">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 lg:bottom-6 left-4 sm:left-6 z-40 group cursor-pointer flex items-center gap-3.5 select-none bg-[#161110]/95 backdrop-blur-md border border-[#FF4B35]/75 hover:border-[#FF4B35] pl-2 pr-4 sm:pr-5 py-2 sm:py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4B35] pointer-events-auto"
            aria-label="Open Dhruv's AI Atlas Guide"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#0D0A09] border border-[#FF4B35]/45 group-hover:border-[#FF4B35] flex items-center justify-center flex-shrink-0 transition-colors">
              <ParticleOrb size={46} />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="font-arch text-sm sm:text-base font-bold tracking-wide text-[#F5EFE6] flex items-center gap-2">
                <span>Ask Atlas</span>
                <span className="w-2 h-2 rounded-full bg-[#FF4B35]" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] text-[#FF705E] uppercase tracking-wider mt-0.5">
                AI Research Guide
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Atlas Intelligence Guide"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 14 }}
                transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                style={{ transformOrigin: 'bottom left' }}
                className={`fixed z-[75] flex flex-col overflow-hidden bg-[#0D0A09]/95 backdrop-blur-xl border border-[#2F2421] border-t-2 border-t-[#FF4B35] shadow-[0_32px_90px_rgba(0,0,0,0.85)] bottom-0 inset-x-0 md:inset-x-auto md:bottom-5 md:left-5 overscroll-contain pointer-events-auto ${
                  isMaximized
                    ? 'h-[92dvh] md:w-[680px] md:h-[760px] md:max-h-[88vh]'
                    : 'h-[85dvh] md:w-[445px] md:h-[590px] md:max-h-[82vh]'
                }`}
              >
                {/* Architectural Masthead */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2F2421] bg-[#161110]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-[#0D0A09] border border-[#FF4B35]/40 flex items-center justify-center flex-shrink-0">
                      <ParticleOrb size={30} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#F5EFE6] leading-none">
                        Atlas <span className="italic font-normal text-[#FF4B35]">Guide</span>
                      </h3>
                      <div className="font-mono text-[10px] text-[#B5A89E] uppercase tracking-widest mt-1 truncate">
                        Observatory &amp; Systems Compendium
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={handleClearChat}
                      className="w-9 h-9 flex items-center justify-center text-[#B5A89E] hover:text-[#F5EFE6] hover:bg-[#211917] transition-colors cursor-pointer"
                      aria-label="Reset conversation"
                      title="Reset thread"
                    >
                      <IoRefreshOutline className="text-lg" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMaximized(!isMaximized)}
                      className="hidden md:flex w-9 h-9 items-center justify-center text-[#B5A89E] hover:text-[#F5EFE6] hover:bg-[#211917] transition-colors cursor-pointer"
                      aria-label={isMaximized ? 'Restore size' : 'Expand window'}
                      title={isMaximized ? 'Restore window' : 'Expand window'}
                    >
                      {isMaximized ? (
                        <IoContractOutline className="text-lg" />
                      ) : (
                        <IoExpandOutline className="text-lg" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="w-9 h-9 flex items-center justify-center text-[#B5A89E] hover:text-[#171110] hover:bg-[#FF4B35] transition-colors cursor-pointer"
                      aria-label="Close AI guide"
                    >
                      <IoCloseOutline className="text-xl" />
                    </button>
                  </div>
                </div>

                {/* Quick Research Threads Strip */}
                <div className="px-4 py-2.5 bg-[#161110]/75 border-b border-[#2F2421] flex items-center gap-2 overflow-x-auto">
                  <IoCompassOutline className="text-[#FF4B35] text-sm flex-shrink-0" aria-hidden="true" />
                  {QUICK_THREADS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      disabled={isLoading}
                      onClick={() => sendQuery(item.prompt)}
                      className="flex-shrink-0 px-2.5 py-1 bg-[#0D0A09] border border-[#2F2421] hover:border-[#FF4B35] text-[11px] font-mono text-[#EDE4D8] hover:text-[#FF705E] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Editorial Message Plates */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                  {messages.map((msg, idx) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div
                        key={idx}
                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[90%] ${
                            isUser
                              ? 'bg-[#EDE4D8] text-[#171110] border border-[#D5C6B5] px-4 py-3 font-arch text-sm font-semibold'
                              : 'bg-[#161110] border border-[#2F2421] border-l-2 border-l-[#FF4B35] p-4 text-[#F5EFE6]'
                          }`}
                        >
                          <div
                            className={`font-mono text-[10px] uppercase tracking-wider mb-2 flex items-center justify-between gap-4 pb-1.5 border-b ${
                              isUser
                                ? 'text-[#8F1F12] border-[#171110]/15'
                                : 'text-[#FF705E] border-[#2F2421]'
                            }`}
                          >
                            <span>{isUser ? 'Visitor Inquiry' : 'Atlas Oracle Plate'}</span>
                            <span className="tabular-nums opacity-70">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          {renderMessageContent(msg.content)}
                        </div>
                      </div>
                    );
                  })}

                  {isLoading && (
                    <div className="flex justify-start" aria-live="polite">
                      <div className="bg-[#161110] border border-[#2F2421] border-l-2 border-l-[#FF4B35] px-4 py-3.5 w-[88%] flex items-center gap-3">
                        <span className="w-2 h-2 bg-[#FF4B35] animate-pulse flex-shrink-0" />
                        <span className="font-mono text-xs text-[#EDE4D8]">
                          {currentStep || 'Traversing portfolio archives…'}
                        </span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Architectural Input Tray */}
                <div className="p-4 border-t border-[#2F2421] bg-[#161110]">
                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2 bg-[#0D0A09] border border-[#2F2421] focus-within:border-[#FF4B35] p-1.5 transition-colors"
                  >
                    <label htmlFor="ai-guide-input" className="sr-only">
                      Ask about Dhruv Gohel&apos;s work
                    </label>
                    <input
                      id="ai-guide-input"
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about SARDET, InfoOS, OS security, contact…"
                      className="flex-1 bg-transparent px-2.5 py-2 focus:outline-none text-sm font-sans text-[#F5EFE6] placeholder:text-[#8C7E74]"
                      disabled={isLoading}
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || isLoading}
                      className="w-10 h-10 bg-[#FF4B35] text-[#171110] flex items-center justify-center disabled:opacity-40 hover:bg-[#FF705E] transition-colors cursor-pointer active:scale-[0.97] flex-shrink-0"
                      aria-label="Send message"
                    >
                      <IoArrowForwardOutline className="text-lg" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
