'use client';

import { useEffect, useRef, useState } from 'react';

export default function ParticleOrb({ size = 96, className = '' }) {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let time = 0;
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const latCount = 26;
    const lonCount = 34;
    const baseRadius = size * 0.35;

    const renderFrame = () => {
      if (!prefersReducedMotion) {
        time += isHovered ? 0.028 : 0.015;
      }

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.clearRect(0, 0, size, size);

      const centerX = size / 2;
      const centerY = size / 2;

      // Single delicate sculptural orbit ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.35);
      ctx.strokeStyle = isHovered ? 'rgba(255, 112, 94, 0.72)' : 'rgba(255, 75, 53, 0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.45, size * 0.38, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const rotX = 0.35 + Math.sin(time * 0.55) * 0.14 + mouseRef.current.y * 0.45;
      const rotY = time * 0.8 + mouseRef.current.x * 0.6;
      const rotZ = Math.cos(time * 0.45) * 0.14;

      const cosRx = Math.cos(rotX);
      const sinRx = Math.sin(rotX);
      const cosRy = Math.cos(rotY);
      const sinRy = Math.sin(rotY);
      const cosRz = Math.cos(rotZ);
      const sinRz = Math.sin(rotZ);

      const points = [];

      for (let i = 0; i < latCount; i++) {
        const u = -Math.PI / 2 + (Math.PI * (i + 0.5)) / latCount;
        const cosU = Math.cos(u);
        const sinU = Math.sin(u);

        for (let j = 0; j < lonCount; j++) {
          const v = (2 * Math.PI * j) / lonCount;
          const cosV = Math.cos(v);
          const sinV = Math.sin(v);

          const lobe = 0.15 * (Math.cos(3 * v) * Math.pow(cosU, 2) + Math.cos(4 * u));
          const wave = 0.12 * Math.sin(3 * u + time * 1.9) * Math.cos(3 * v + time * 1.5);
          const r = baseRadius * (1 + lobe + wave);

          const px = r * cosU * cosV;
          const py = r * sinU;
          const pz = r * cosU * sinV;

          const y1 = py * cosRx - pz * sinRx;
          const z1 = py * sinRx + pz * cosRx;

          const x2 = px * cosRy + z1 * sinRy;
          const z2 = -px * sinRy + z1 * cosRy;

          const x3 = x2 * cosRz - y1 * sinRz;
          const y3 = x2 * sinRz + y1 * cosRz;

          const fov = 165;
          const projScale = fov / (fov + z2 + 48);
          points.push({
            x: centerX + x3 * projScale,
            y: centerY + y3 * projScale,
            z: z2,
            scale: projScale,
          });
        }
      }

      points.sort((a, b) => a.z - b.z);

      for (let k = 0; k < points.length; k++) {
        const pt = points[k];
        const depthNorm = Math.max(0, Math.min(1, (pt.z + baseRadius * 1.25) / (baseRadius * 2.5)));
        const alpha = 0.22 + depthNorm * 0.78;
        const dotRadius = Math.max(0.6, (0.7 + depthNorm * 1.05) * pt.scale);

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);

        if (depthNorm > 0.85) {
          ctx.fillStyle = `rgba(245, 239, 230, ${alpha})`;
        } else if (depthNorm > 0.45) {
          ctx.fillStyle = `rgba(255, 75, 53, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(143, 31, 18, ${alpha})`;
        }

        ctx.fill();
      }

      if (!prefersReducedMotion && !document.hidden) {
        animFrameRef.current = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const onVisibility = () => {
      if (!document.hidden && !prefersReducedMotion) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [size, isHovered]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.targetX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseRef.current.targetY = (e.clientY - rect.top) / rect.height - 0.5;
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        mouseRef.current.targetX = 0;
        mouseRef.current.targetY = 0;
        setIsHovered(false);
      }}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        className="block pointer-events-none"
      />
    </div>
  );
}
