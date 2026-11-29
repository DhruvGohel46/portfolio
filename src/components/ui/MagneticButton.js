'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ children, className = "", onClick, primary = false, neonColor = 'cyan' }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    const intensity = 0.25;
    setPosition({ x: x * intensity, y: y * intensity });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const colors = {
    cyan: {
      border: 'border-cyan-400/50',
      hoverBorder: 'hover:border-cyan-400',
      hoverShadow: 'hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]',
      text: 'text-cyan-400',
      bg: 'bg-cyan-400',
      bgText: 'text-black',
    },
    magenta: {
      border: 'border-fuchsia-400/50',
      hoverBorder: 'hover:border-fuchsia-400',
      hoverShadow: 'hover:shadow-[0_0_20px_rgba(255,0,255,0.3)]',
      text: 'text-fuchsia-400',
      bg: 'bg-fuchsia-400',
      bgText: 'text-black',
    }
  };

  const c = colors[neonColor] || colors.cyan;

  const baseStyle = "relative inline-flex items-center justify-center font-mono font-semibold tracking-wider uppercase text-sm transition-all duration-300 cursor-pointer";

  const variantStyle = primary
    ? `${c.bg} ${c.bgText} border border-transparent ${c.hoverShadow} hover:brightness-110`
    : `bg-transparent ${c.text} border ${c.border} ${c.hoverBorder} ${c.hoverShadow} hover:bg-cyan-400/5`;

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={`${baseStyle} ${variantStyle} ${className}`}
    >
      {/* Scan line effect on hover */}
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] opacity-0 group-hover:opacity-100 pointer-events-none">
        <div className="absolute inset-0 animate-scanline bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent" />
      </div>
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
