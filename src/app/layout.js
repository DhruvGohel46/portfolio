import { Bodoni_Moda, Archivo, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import AtmosphereField from '@/components/ui/AtmosphereField';
import CustomCursor from '@/components/ui/CustomCursor';
import { BiosphereProvider } from '@/components/ui/BiosphereContext';
import './globals.css';

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
  adjustFontFallback: false,
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hanken',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Dhruv Gohel — Biomorphic Systems & Security Observatory',
  description:
    'OS Security Researcher, AI Systems Architect, and Full-Stack Engineer. Exploring kernel internals, satellite vision, and autonomous multi-agent systems.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D0A09',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${bodoniModa.variable} ${archivo.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} bg-[#0D0A09] text-[#F5EFE6] antialiased selection:bg-[#FF4B35] selection:text-[#171110] overflow-x-hidden min-h-screen relative`}
      >
        <BiosphereProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2.5 focus:bg-[#FF4B35] focus:text-[#171110] focus:font-arch focus:font-bold focus:text-sm focus:rounded"
          >
            Skip to main content
          </a>
          <AtmosphereField />
          <CustomCursor />
          {children}
        </BiosphereProvider>
      </body>
    </html>
  );
}
