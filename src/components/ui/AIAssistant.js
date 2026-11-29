'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoTerminalOutline,
  IoCloseOutline,
  IoSend,
  IoSparklesOutline,
  IoExpandOutline,
  IoContractOutline,
  IoRefreshOutline,
} from 'react-icons/io5';
import ReactMarkdown from 'react-markdown';
import ParticleOrb from './ParticleOrb';

const DEFAULT_WELCOME_MESSAGE = {
  role: 'assistant',
  content: JSON.stringify({
    heading: 'NEURAL_GUIDE // ONLINE',
    paragraphs: [
      "Welcome to Dhruv's Cyberdeck! I'm his AI portfolio guide. Ask me about his OS security research, SARDET satellite vision pipeline, InfoOS multi-agent retail suite, or hackathon builds.",
      'I remember our conversation context so you can ask follow-ups or request repository links anytime.',
    ],
    bullets: [
      'Ask about SARDET (YOLO11-OBB + ConvNeXt) or InfoOS POS',
      'Explore Smart India Hackathon, GDG Autonomous Hacks & Hack Innovate',
      'Inspect Project Shrink OS privilege escalation research & certifications',
    ],
    closing: 'Which system would you like to decrypt first?',
  }),
};

const STORAGE_KEY = 'dhruv_portfolio_chat_history_v2';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState([DEFAULT_WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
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
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleClearChat = () => {
    setMessages([DEFAULT_WELCOME_MESSAGE]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const currentMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(currentMessages);
    setIsLoading(true);
    setCurrentStep('Querying neural portfolio index...');

    const historyPayload = currentMessages
      .filter((m) => m.role === 'user' || m.role === 'assistant' || m.role === 'model')
      .slice(-10);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage, history: historyPayload }),
      });

      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      const steps = data.thinkingSteps || [];
      const text = data.text || '';

      for (const rawStep of steps) {
        const match = rawStep.match(/setThinkingStep\(['"](.*)['"]\)/);
        setCurrentStep(match ? match[1] : rawStep);
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      const rawText = typeof text === 'object' ? JSON.stringify(text) : text;
      setMessages((prev) => [...prev, { role: 'assistant', content: rawText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: JSON.stringify({
            heading: 'UPLINK_RETRY',
            paragraphs: [
              'Encountered a temporary signal interference, but the local neural guide is still online.',
              'Try asking again about SARDET, InfoOS, Project Shrink, or hackathons.',
            ],
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
      setCurrentStep(null);
    }
  };

  const renderMessageContent = (content) => {
    const mdComponents = {
      a: ({ href, children }) => (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-fuchsia-300 underline font-bold"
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
              <h4 className="font-cyber text-xs sm:text-sm font-bold text-cyan-300 tracking-wider mb-1.5">
                {parsed.heading}
              </h4>
            )}
            {parsed.paragraphs &&
              parsed.paragraphs.map((para, idx) => (
                <div key={idx} className="text-[#d6d6f5] leading-relaxed whitespace-pre-wrap">
                  <ReactMarkdown components={mdComponents}>{para}</ReactMarkdown>
                </div>
              ))}
            {parsed.bullets && parsed.bullets.length > 0 && (
              <ul className="list-none space-y-1.5 pl-1 my-2">
                {parsed.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[#d6d6f5]">
                    <span className="text-cyan-400 font-bold select-none">›</span>
                    <span className="flex-1">
                      <ReactMarkdown components={mdComponents}>{bullet}</ReactMarkdown>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {parsed.closing && (
              <div className="text-xs font-mono text-cyan-400/80 border-t border-cyan-400/20 pt-2 mt-2">
                <ReactMarkdown components={mdComponents}>{parsed.closing}</ReactMarkdown>
              </div>
            )}
          </div>
        );
      }
    } catch {}

    return (
      <div className="prose prose-sm prose-invert max-w-none break-words font-sans text-sm leading-relaxed text-left [&_a]:text-cyan-300 [&_a]:underline">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{
              opacity: { duration: 0.35 },
              scale: { type: 'spring', stiffness: 300, damping: 25 },
              y: { repeat: Infinity, duration: 2.8, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-[88px] sm:bottom-6 left-4 sm:left-6 z-50 group cursor-pointer flex items-center select-none"
            role="button"
            aria-label="Open Dhruv's AI Assistant"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-cyan-400/25 blur-2xl opacity-60 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
              <div className="hidden sm:block">
                <ParticleOrb size={112} />
              </div>
              <div className="sm:hidden">
                <ParticleOrb size={84} />
              </div>
            </div>

            <div className="ml-2 pointer-events-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <div className="glass-panel border border-cyan-400/50 rounded-lg px-3.5 py-2 shadow-[0_0_20px_rgba(0,255,255,0.25)] flex items-center gap-2 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  NEURAL_AI_GUIDE
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`fixed z-50 flex flex-col overflow-hidden glass-panel border border-cyan-400/40 shadow-[0_0_45px_rgba(0,255,255,0.2)] bottom-0 left-0 w-full rounded-t-2xl sm:bottom-6 sm:left-6 sm:rounded-xl transition-all duration-300 ${
              isMaximized
                ? 'h-[94vh] sm:w-[680px] sm:h-[780px] sm:max-h-[90vh]'
                : 'h-[86vh] sm:w-[410px] sm:h-[560px] sm:max-h-[82vh]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3.5 border-b border-cyan-400/25 bg-[#0d0d16]/90">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-lg bg-[#0a0a0f] border border-cyan-400/40 flex items-center justify-center overflow-hidden">
                  <ParticleOrb size={32} />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#39FF14]" />
                </div>
                <div>
                  <h3 className="font-cyber font-bold text-xs sm:text-sm text-cyan-200 tracking-wide">
                    NEURAL_GUIDE // AI
                  </h3>
                  <div className="font-mono text-[10px] text-cyan-400/75 uppercase tracking-wider">
                    Context-Aware • Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearChat}
                  className="p-2 text-cyan-400/70 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-colors cursor-pointer"
                  aria-label="Clear chat"
                >
                  <IoRefreshOutline className="text-lg" />
                </button>
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="p-2 text-cyan-400/70 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-colors cursor-pointer"
                  aria-label={isMaximized ? 'Minimize' : 'Maximize'}
                >
                  {isMaximized ? <IoContractOutline className="text-lg" /> : <IoExpandOutline className="text-lg" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-cyan-400/70 hover:text-fuchsia-300 hover:bg-fuchsia-400/10 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close chat"
                >
                  <IoCloseOutline className="text-lg" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0a0a0f]/75">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-cyan-400 text-black rounded-tr-none font-sans text-sm font-semibold shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                        : 'bg-[#12121d] border border-cyan-400/25 text-foreground rounded-tl-none'
                    }`}
                  >
                    {msg.role !== 'user' && (
                      <div className="font-mono text-[10px] text-cyan-400 mb-2 flex items-center gap-1.5 border-b border-cyan-400/15 pb-1">
                        <IoSparklesOutline />
                        <span>NEURAL_RESPONSE</span>
                      </div>
                    )}
                    {renderMessageContent(msg.content)}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#12121d] border border-cyan-400/25 rounded-xl rounded-tl-none p-3.5 w-[85%]">
                    {currentStep && (
                      <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                        <IoTerminalOutline className="animate-pulse" />
                        <span className="animate-pulse">{currentStep}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3.5 border-t border-cyan-400/25 bg-[#0d0d16]/95">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about SARDET, InfoOS, security..."
                  className="flex-1 bg-[#0a0a0f] border border-cyan-400/30 rounded-lg px-3.5 py-2.5 focus:outline-none focus:border-cyan-400 text-sm font-mono text-foreground placeholder:text-[#6b6b8d]"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 rounded-lg bg-cyan-400 text-black flex items-center justify-center disabled:opacity-40 hover:bg-cyan-300 transition-colors cursor-pointer shadow-[0_0_12px_rgba(0,255,255,0.4)]"
                  aria-label="Send message"
                >
                  <IoSend className="text-sm ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
