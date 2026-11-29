'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      const target = e.target;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer ring — cyan glow */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[999] mix-blend-screen"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isPointer ? 1.8 : 1,
          borderColor: isPointer ? 'rgba(255,0,255,0.6)' : 'rgba(0,255,255,0.4)',
          boxShadow: isPointer
            ? '0 0 15px rgba(255,0,255,0.3), inset 0 0 15px rgba(255,0,255,0.1)'
            : '0 0 10px rgba(0,255,255,0.2), inset 0 0 10px rgba(0,255,255,0.05)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.3 }}
        style={{ border: '1px solid rgba(0,255,255,0.4)' }}
      />

      {/* Inner dot — bright core */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[999]"
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          backgroundColor: isPointer ? '#FF00FF' : '#00FFFF',
          boxShadow: isPointer
            ? '0 0 8px #FF00FF, 0 0 16px #FF00FF'
            : '0 0 6px #00FFFF, 0 0 12px #00FFFF',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 25, mass: 0.2 }}
      />

      {/* Crosshair lines */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[998]"
        animate={{
          x: position.x,
          y: position.y - 15,
          opacity: isPointer ? 0 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <div className="w-px h-3 bg-cyan-400" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[998]"
        animate={{
          x: position.x,
          y: position.y + 3,
          opacity: isPointer ? 0 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <div className="w-px h-3 bg-cyan-400" />
      </motion.div>
    </>
  );
}
