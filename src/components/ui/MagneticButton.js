'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  variant = 'vermilion', // 'vermilion' | 'obsidian' | 'travertine'
  disabled = false,
}) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 20, mass: 0.25 });
  const sy = useSpring(my, { stiffness: 220, damping: 20, mass: 0.25 });

  const handlePointerMove = (e) => {
    if (disabled || !ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const styles = {
    vermilion:
      'bg-[#FF4B35] text-[#171110] hover:bg-[#FF634F] border border-transparent shadow-[0_10px_28px_rgba(255,75,53,0.28)]',
    obsidian:
      'bg-[#161110] text-[#F5EFE6] border border-[#FF4B35]/45 hover:border-[#FF4B35] hover:bg-[#211917]',
    travertine:
      'bg-[#171110] text-[#F5EFE6] border border-[#171110] hover:bg-[#2D221F]',
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: sx, y: sy }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={`relative inline-flex items-center justify-center font-arch font-semibold tracking-wide text-sm px-6 py-3.5 transition-colors duration-200 cursor-pointer touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed ${
        styles[variant] || styles.vermilion
      } ${className}`}
    >
      {children}
    </motion.button>
  );
}
