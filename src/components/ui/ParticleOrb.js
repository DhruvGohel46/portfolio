'use client';

import { useEffect, useRef, useState } from 'react';

export default function ParticleOrb({ size = 100, className = '' }) {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const latCount = 34;
    const lonCount = 46;
    const baseRadius = size * 0.36;

    const render = () => {
      time += isHovered ? 0.032 : 0.018;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.clearRect(0, 0, size, size);

      const centerX = size / 2;
      const centerY = size / 2;

      // Outer holographic containment ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.5);
      ctx.strokeStyle = isHovered ? 'rgba(255, 0, 255, 0.45)' : 'rgba(0, 255, 255, 0.32)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Inner counter-rotating ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(-time * 0.8);
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.25)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const rotX = 0.35 + Math.sin(time * 0.6) * 0.15 + mouseRef.current.y * 0.45;
      const rotY = time * 0.9 + mouseRef.current.x * 0.65;
      const rotZ = Math.cos(time * 0.5) * 0.18;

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

          const lobePinch = 0.16 * (Math.cos(4 * v) * Math.pow(cosU, 2) + Math.cos(4 * u));
          const wave1 = 0.14 * Math.sin(3 * u + time * 2.2) * Math.cos(3 * v + time * 1.8);
          const wave2 = 0.09 * Math.cos(5 * v - time * 2.5) * Math.sin(2 * u + time * 1.3);
          const warp = 1 + lobePinch + wave1 + wave2;
          const r = baseRadius * warp;

          const px = r * cosU * cosV;
          const py = r * sinU;
          const pz = r * cosU * sinV;

          const y1 = py * cosRx - pz * sinRx;
          const z1 = py * sinRx + pz * cosRx;

          const x2 = px * cosRy + z1 * sinRy;
          const z2 = -px * sinRy + z1 * cosRy;

          const x3 = x2 * cosRz - y1 * sinRz;
          const y3 = x2 * sinRz + y1 * cosRz;

          const fov = 170;
          const projScale = fov / (fov + z2 + 50);
          const screenX = centerX + x3 * projScale;
          const screenY = centerY + y3 * projScale;

          points.push({
            x: screenX,
            y: screenY,
            z: z2,
            scale: projScale,
          });
        }
      }

      points.sort((a, b) => a.z - b.z);

      for (let k = 0; k < points.length; k++) {
        const pt = points[k];
        const depthNorm = (pt.z + baseRadius * 1.3) / (baseRadius * 2.6);
        const clampedDepth = Math.max(0, Math.min(1, depthNorm));
        const alpha = 0.18 + clampedDepth * 0.82;
        const dotRadius = Math.max(0.6, (0.75 + clampedDepth * 1.1) * pt.scale);

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);

        if (clampedDepth > 0.84) {
          ctx.fillStyle = isHovered
            ? `rgba(255, 0, 255, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`;
        }

        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [size, isHovered]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.targetX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseRef.current.targetY = (e.clientY - rect.top) / rect.height - 0.5;
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    setIsHovered(false);
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        className="block transition-transform duration-300 pointer-events-none"
      />
    </div>
  );
}
