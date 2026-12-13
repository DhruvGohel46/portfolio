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
        vermilion: {
          DEFAULT: "#FF4B35",
          bright: "#FF705E",
          ember: "#C93322",
          deep: "#8F1F12",
          mist: "rgba(255, 75, 53, 0.14)",
        },
        obsidian: {
          DEFAULT: "#0D0A09",
          basalt: "#161110",
          shelf: "#211917",
          rim: "#2F2421",
        },
        travertine: {
          DEFAULT: "#EDE4D8",
          bone: "#F5EFE6",
          warm: "#DFD3C3",
          ash: "#B5A89E",
          ink: "#171110",
          inkMuted: "#544743",
        },
        patina: "#D9B68C",
      },
      fontFamily: {
        display: ['var(--font-bodoni)', 'Georgia', 'serif'],
        arch: ['var(--font-archivo)', 'sans-serif'],
        sans: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.15rem, 9.2vw, 8.25rem)', { lineHeight: '0.88', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2.25rem, 5.2vw, 4.5rem)', { lineHeight: '0.96', letterSpacing: '-0.025em' }],
      },
    },
  },
  plugins: [],
};
