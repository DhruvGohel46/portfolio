'use client';

import { useState } from 'react';
import {
  IoMailOutline,
  IoLocationOutline,
  IoPaperPlaneOutline,
  IoCheckmarkCircleOutline,
  IoCopyOutline,
} from 'react-icons/io5';
import MagneticButton from '../ui/MagneticButton';
import { useBiosphere } from '../ui/BiosphereContext';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const [monolithTouched, setMonolithTouched] = useState(false);
  const { discoverAnomaly } = useBiosphere();

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('dhruvgohel460@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`[Observatory Inquiry] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:dhruvgohel460@gmail.com?subject=${subject}&body=${body}`;
    setStatus('sent');
    setTimeout(() => setStatus('idle'), 4000);
  };

  const handleMonolithInspect = () => {
    setMonolithTouched((prev) => !prev);
    discoverAnomaly('monolith-seal');
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 relative scroll-mt-20 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Open Central Architectural Aperture exposing 06 Beyond-the-Orbit Portal Arch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#EDE4D8]">
          <span className="inline-flex items-center gap-2.5 bg-[#161110]/90 px-3 py-1.5 border border-[#2F2421]">
            <span className="w-4 h-[1px] bg-[#FF4B35]" aria-hidden="true" />
            <span>06 · Beyond the Orbit — Portal</span>
          </span>
          <span className="text-[#FF705E] bg-[#161110]/90 px-3 py-1.5 border border-[#2F2421]">
            Click Portal Core or Monolith Below
          </span>
        </div>

        {/* Dedicated Open Stage above Flanking Basalt Portal Columns */}
        <div className="hidden lg:block h-[220px] pointer-events-none" aria-hidden="true" />

        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-10 lg:gap-20 items-start min-w-0">
          {/* Left: Monolith Sculpture Discovery + Direct Coordinates */}
          <div className="min-w-0 space-y-8 bg-[#161110]/90 backdrop-blur-md border border-[#2F2421] p-5 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
            <div>
              <h2 className="font-display text-[2.1rem] leading-[1.05] sm:text-display-lg font-bold tracking-tight mb-4 break-words">
                Initiate{' '}
                <span className="italic font-normal text-[#FF4B35]">Connection.</span>
              </h2>
              <p className="text-[#B5A89E] text-base sm:text-lg leading-relaxed max-w-[48ch]">
                Open to OS security research, AI systems engineering, and full-stack
                collaborations. Dispatch a transmission or inspect the monolith below.
              </p>
            </div>

            {/* Interactive Monolith Sculpture Figure (Anomaly #3) */}
            <div className="relative group">
              <button
                type="button"
                onClick={handleMonolithInspect}
                aria-label="Inspect suspended basalt and vermilion monolith sculpture"
                className="w-full text-left block overflow-hidden border border-[#2F2421] hover:border-[#FF4B35]/70 transition-colors cursor-pointer bg-[#161110]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src="/art/memetic-monolith.webp"
                    alt="Floating dark volcanic basalt monolith laced with translucent vermilion organic membranes and brass filaments"
                    width={1152}
                    height={864}
                    loading="lazy"
                    className={`w-full h-auto max-h-[300px] object-cover transition-transform duration-500 ease-out ${
                      monolithTouched ? 'scale-[1.04]' : 'group-hover:scale-[1.02]'
                    }`}
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between font-mono text-xs border-t border-[#2F2421]">
                  <span className="text-[#EDE4D8]">
                    {monolithTouched
                      ? 'Monolith Resonance Active — Harmonic Filament Unlocked'
                      : 'Monolith Specimen — Tap to inspect filament'}
                  </span>
                  <span className="text-[#FF4B35]">III</span>
                </div>
              </button>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-4 bg-[#161110] border border-[#2F2421] min-w-0">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 bg-[#0D0A09] border border-[#2F2421] flex items-center justify-center text-lg text-[#FF4B35] flex-shrink-0">
                    <IoMailOutline aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[10px] text-[#B5A89E] uppercase tracking-wider">
                      Direct Email
                    </div>
                    <div className="text-[#F5EFE6] font-mono text-xs sm:text-sm truncate">
                      dhruvgohel460@gmail.com
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  className="flex-shrink-0 px-3 py-2 border border-[#2F2421] text-[#EDE4D8] hover:bg-[#FF4B35] hover:text-[#171110] hover:border-[#FF4B35] transition-colors cursor-pointer font-mono text-xs flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <IoCheckmarkCircleOutline className="text-base" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <IoCopyOutline className="text-base" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#161110] border border-[#2F2421]">
                <div className="w-10 h-10 bg-[#0D0A09] border border-[#2F2421] flex items-center justify-center text-lg text-[#D9B68C] flex-shrink-0">
                  <IoLocationOutline aria-hidden="true" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-[#B5A89E] uppercase tracking-wider">
                    Location
                  </div>
                  <div className="text-[#F5EFE6] font-mono text-sm">Rajkot, Gujarat, IN</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Dispatch Form */}
          <div className="min-w-0 bg-[#161110]/90 backdrop-blur-md border border-[#2F2421] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] pointer-events-auto">
            <div className="flex items-center justify-between mb-7 pb-4 border-b border-[#2F2421]">
              <h3 className="font-arch font-bold text-lg text-[#F5EFE6]">
                Transmission Dispatch
              </h3>
              <span className="font-mono text-xs text-[#FF705E]">Direct Channel</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[#EDE4D8] uppercase tracking-wider"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace…"
                    className="w-full bg-[#0D0A09] border border-[#2F2421] px-4 py-3 focus:outline-none focus:border-[#FF4B35] transition-colors text-sm font-sans text-[#F5EFE6] placeholder:text-[#8C7E74]"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[#EDE4D8] uppercase tracking-wider"
                  >
                    Return Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com…"
                    className="w-full bg-[#0D0A09] border border-[#2F2421] px-4 py-3 focus:outline-none focus:border-[#FF4B35] transition-colors text-sm font-sans text-[#F5EFE6] placeholder:text-[#8C7E74]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-payload"
                  className="block font-mono text-xs text-[#EDE4D8] uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="contact-payload"
                  name="message"
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share research questions, engineering roles, or collaboration ideas…"
                  className="w-full bg-[#0D0A09] border border-[#2F2421] px-4 py-3 focus:outline-none focus:border-[#FF4B35] transition-colors text-sm font-sans text-[#F5EFE6] placeholder:text-[#8C7E74] resize-y"
                />
              </div>

              <div aria-live="polite">
                <MagneticButton type="submit" variant="vermilion" className="w-full py-4">
                  <span className="flex items-center gap-2">
                    {status === 'sent' ? (
                      <>
                        <span>Mail Client Opened</span>
                        <IoCheckmarkCircleOutline className="text-lg" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <IoPaperPlaneOutline className="text-base" aria-hidden="true" />
                      </>
                    )}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
