import { Inter, JetBrains_Mono, Orbitron } from 'next/font/google';
import BackgroundGrid from '@/components/ui/BackgroundGrid';
import CustomCursor from '@/components/ui/CustomCursor';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-cyber',
  display: 'swap',
});

export const metadata = {
  title: 'Dhruv Gohel | Security Researcher & Developer // CYBERPUNK',
  description:
    'OS Security Researcher, AI Systems Architect, and Full-Stack Engineer. Exploring kernel exploitation, satellite vision, and autonomous multi-agent systems.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${orbitron.variable} bg-[#0a0a0f] text-[#e0e0ff] antialiased selection:bg-cyan-400 selection:text-black overflow-x-hidden min-h-screen relative`}
      >
        <BackgroundGrid />
        <CustomCursor />
        {/* Moving global laser scanline */}
        <div
          aria-hidden="true"
          className="fixed left-0 right-0 h-[2px] pointer-events-none z-[850] animate-scanline opacity-25"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.8), rgba(255,0,255,0.5), transparent)',
            boxShadow: '0 0 12px rgba(0,255,255,0.6)',
          }}
        />
        {children}
      </body>
    </html>
  );
}
