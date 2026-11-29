'use client';

import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = "",
  scanline = false,
  hover = true,
  animate = true,
  neonColor = 'cyan' // 'cyan' | 'magenta' | 'green'
}) {
  const glowColors = {
    cyan: 'rgba(0,255,255,0.15)',
    magenta: 'rgba(255,0,255,0.15)',
    green: 'rgba(57,255,20,0.15)',
  };

  const borderColors = {
    cyan: 'rgba(0,255,255,0.2)',
    magenta: 'rgba(255,0,255,0.2)',
    green: 'rgba(57,255,20,0.2)',
  };

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 20 } : false}
      whileInView={animate ? { opacity: 1, y: 0 } : false}
      viewport={{ once: true }}
      whileHover={hover ? {
        y: -4,
        boxShadow: `0 0 20px ${glowColors[neonColor]}, 0 0 40px ${glowColors[neonColor]}`,
        transition: { duration: 0.3 }
      } : {}}
      className={`glass-panel relative overflow-hidden group ${className}`}
      style={{
        borderColor: borderColors[neonColor],
      }}
    >
      {/* Scanline Effect */}
      {scanline && (
        <div className="scanline-overlay" />
      )}

      {/* Top edge neon line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${neonColor === 'cyan' ? '#00FFFF' : neonColor === 'magenta' ? '#FF00FF' : '#39FF14'}, transparent)`
        }}
      />

      {/* Corner brackets decoration */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyan-400/40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan-400/40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyan-400/40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-cyan-400/40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>

      {/* Hover glow sweep */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${glowColors[neonColor]}, transparent 50%)`
        }}
      />
    </motion.div>
  );
}
