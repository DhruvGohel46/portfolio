'use client';

import { useState } from 'react';
import { IoMailOutline, IoLocationOutline, IoPaperPlaneOutline, IoCheckmarkCircleOutline, IoCopyOutline } from 'react-icons/io5';
import SystemTag from '../ui/SystemTag';
import GlassCard from '../ui/GlassCard';
import MagneticButton from '../ui/MagneticButton';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sent
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('dhruv@example.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`[CYBER_UPLINK] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:dhruv@example.com?subject=${subject}&body=${body}`;
    setStatus('sent');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-16 items-center">
          <div>
            <div className="mb-5">
              <SystemTag label="COMMUNICATION" value="SECURE_CHANNEL" />
            </div>

            <h2 className="font-cyber text-display-lg font-extrabold tracking-tight mb-6">
              Initiate <br />
              <span className="text-cyan-400 neon-glow">Connection.</span>
            </h2>

            <p className="text-[#9a9ac6] text-base sm:text-lg mb-10 leading-relaxed max-w-[52ch]">
              Open to OS security research, AI systems engineering, and full-stack collaborations. Establish an encrypted handshake via the uplink console.
            </p>

            <div className="space-y-6 pl-4 border-l border-cyan-400/35">
              <div className="flex items-center justify-between gap-4 max-w-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-xl text-cyan-300">
                    <IoMailOutline />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-cyan-400/70 tracking-widest uppercase mb-0.5">
                      ENCRYPTED_EMAIL
                    </div>
                    <div className="text-foreground font-mono text-sm">dhruv@example.com</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded border border-cyan-400/25 text-cyan-300 hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copied ? <IoCheckmarkCircleOutline className="text-base" /> : <IoCopyOutline className="text-base" />}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-fuchsia-400/10 border border-fuchsia-400/30 flex items-center justify-center text-xl text-fuchsia-300">
                  <IoLocationOutline />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-fuchsia-400/70 tracking-widest uppercase mb-0.5">
                    NODE_LOCATION
                  </div>
                  <div className="text-foreground font-mono text-sm">Rajkot, Gujarat, IN</div>
                </div>
              </div>
            </div>
          </div>

          <GlassCard className="p-6 sm:p-8 rounded-xl" scanline hover={false}>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-cyan-400/20">
              <span className="font-mono text-xs text-cyan-300 uppercase tracking-widest">
                TRANSMISSION_CONSOLE // TLS_1.3
              </span>
              <span className="flex items-center gap-2 font-mono text-[11px] text-[#39FF14]">
                <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse shadow-[0_0_8px_#39FF14]" />
                READY
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="font-mono text-[11px] text-cyan-400/80 uppercase tracking-widest">
                    USER_IDENTITY
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Operator Name"
                    className="w-full bg-[#0a0a0f]/90 border border-cyan-400/25 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm font-mono text-foreground placeholder:text-[#6b6b8d]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="font-mono text-[11px] text-cyan-400/80 uppercase tracking-widest">
                    RETURN_ADDR
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@domain.com"
                    className="w-full bg-[#0a0a0f]/90 border border-cyan-400/25 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm font-mono text-foreground placeholder:text-[#6b6b8d]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-payload" className="font-mono text-[11px] text-cyan-400/80 uppercase tracking-widest">
                  PAYLOAD_DATA
                </label>
                <textarea
                  id="contact-payload"
                  rows="5"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter transmission payload..."
                  className="w-full bg-[#0a0a0f]/90 border border-cyan-400/25 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm font-mono text-foreground placeholder:text-[#6b6b8d] resize-none"
                />
              </div>

              <MagneticButton primary className="w-full py-4 rounded-lg group">
                <span className="flex items-center gap-2">
                  {status === 'sent' ? (
                    <>
                      Packet Dispatched <IoCheckmarkCircleOutline className="text-lg" />
                    </>
                  ) : (
                    <>
                      Transmit Data{' '}
                      <IoPaperPlaneOutline className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </span>
              </MagneticButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
