'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));
      const target = e.target;
      const interactive = Boolean(
        target?.closest?.('a, button, [role="button"], input, textarea, [data-sculpture="true"]')
      );
      setIsInteractive(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[950]" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isInteractive ? 1.65 : 1,
          borderColor: isInteractive ? 'rgba(255, 75, 53, 0.9)' : 'rgba(245, 239, 230, 0.35)',
        }}
        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border will-change-transform"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isInteractive ? 1.4 : 1,
          backgroundColor: isInteractive ? '#FF4B35' : '#F5EFE6',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full"
      />
    </div>
  );
}
