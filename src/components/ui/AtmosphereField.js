'use client';

export default function AtmosphereField() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm Electric Vermilion atmospheric top resonance */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[540px] rounded-full blur-[150px] opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,75,53,0.42) 0%, rgba(143,31,18,0.18) 55%, transparent 80%)',
        }}
      />

      {/* Organic topographic contour filaments */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.07]"
      >
        <path
          d="M-60,260 C240,120 420,460 760,300 C1080,150 1240,420 1520,240"
          fill="none"
          stroke="#FF4B35"
          strokeWidth="1.2"
        />
        <path
          d="M-80,540 C260,390 520,720 860,510 C1140,340 1320,610 1540,480"
          fill="none"
          stroke="#D9B68C"
          strokeWidth="0.9"
        />
        <path
          d="M120,-40 C340,260 180,580 560,780 C820,920 1040,680 1280,940"
          fill="none"
          stroke="#FF4B35"
          strokeWidth="0.8"
          strokeDasharray="6 10"
        />
      </svg>

      {/* Quiet peripheral basalt vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 38%, rgba(13,10,9,0.75) 100%)',
        }}
      />
    </div>
  );
}
