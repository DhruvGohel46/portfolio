'use client';

import { useEffect, useRef } from 'react';

export default function BackgroundGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Digital rain columns
    const fontSize = 14;
    const getColumns = () => Math.floor(canvas.width / fontSize);
    let drops = Array(getColumns()).fill(1);

    // Rain characters — katakana + digits + symbols
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF><{}[]|/\\';

    const render = () => {
      time += 0.016;

      // Semi-transparent black overlay creates trail effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cols = getColumns();
      // Resize drops array if window changed
      while (drops.length < cols) drops.push(1);

      for (let i = 0; i < cols; i++) {
        // Random character
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Leading character is bright cyan
        if (Math.random() > 0.5) {
          ctx.fillStyle = `rgba(0, 255, 255, ${0.7 + Math.random() * 0.3})`;
        } else {
          ctx.fillStyle = `rgba(0, 255, 255, ${0.15 + Math.random() * 0.2})`;
        }

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillText(char, x, y);

        // Reset drop to top randomly
        if (y > canvas.height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Digital Rain Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-[0.12]"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Cyber Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundSize: '80px 80px',
          backgroundImage: `
            linear-gradient(to right, rgba(0,255,255,0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,255,255,0.3) 1px, transparent 1px)
          `
        }}
      />

      {/* Perspective grid floor fading into distance */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[40vh] opacity-[0.08]"
        style={{
          background: `
            linear-gradient(to top, rgba(0,255,255,0.2), transparent),
            repeating-linear-gradient(90deg, rgba(0,255,255,0.3) 0px, rgba(0,255,255,0.3) 1px, transparent 1px, transparent 80px),
            repeating-linear-gradient(0deg, rgba(0,255,255,0.15) 0px, rgba(0,255,255,0.15) 1px, transparent 1px, transparent 40px)
          `,
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom center'
        }}
      />

      {/* Top atmospheric neon glow — cyan */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(0,255,255,0.12), rgba(0,255,255,0.05), transparent 70%)'
        }}
      />

      {/* Left magenta ambient glow */}
      <div
        className="absolute top-[30%] -left-[100px] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'rgba(255,0,255,0.06)' }}
      />

      {/* Right cyan ambient glow */}
      <div
        className="absolute top-[60%] -right-[100px] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'rgba(0,255,255,0.06)' }}
      />

      {/* Bottom magenta horizon glow */}
      <div
        className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[900px] h-[400px] blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom, rgba(255,0,255,0.1), rgba(0,255,255,0.05), transparent 70%)'
        }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,10,15,0.8) 100%)'
        }}
      />
    </div>
  );
}
