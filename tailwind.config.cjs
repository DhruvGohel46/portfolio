/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        surface: "var(--surface)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
        },
        cyber: {
          cyan: "#00ffff",
          magenta: "#ff00ff",
          green: "#39ff14",
          gold: "#ffd700",
          dark: "#0a0a0f",
          panel: "#161622",
          border: "#1e1e30",
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        cyber: ['var(--font-cyber)', 'var(--font-mono)', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 9vw, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.25rem, 5.5vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
      animation: {
        glitch: 'glitch 2.5s infinite linear alternate-reverse',
        scanline: 'scanline 7s linear infinite',
        'neon-pulse': 'neon-pulse 2.4s ease-in-out infinite',
        flicker: 'flicker 4s linear infinite',
        typing: 'typing 1s steps(2, start) infinite',
        'border-flow': 'border-flow 4s ease infinite',
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(to right, rgba(0,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,255,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
