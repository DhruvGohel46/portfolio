'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Internships from '@/components/sections/Internships';
import Hackathons from '@/components/sections/Hackathons';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import AIAssistant from '@/components/ui/AIAssistant';
import ArchitecturalSpinalNav from '@/components/ui/ArchitecturalSpinalNav';

const AtlasWorld = dynamic(() => import('@/components/three/AtlasWorld'), {
  ssr: false,
});

export default function Home() {
  return (
    <div id="atlas-scroll-root" className="relative min-h-screen flex flex-col justify-between">
      {/* Continuous GSAP ScrollTrigger + Three.js Biomorphic Architecture Universe */}
      <AtlasWorld />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 flex min-h-screen flex-col justify-between pointer-events-none"
      >
        <Navbar />
        <ArchitecturalSpinalNav />
        <main id="main-content" className="w-full relative z-10 xl:pr-12 2xl:pr-0 pointer-events-none">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Internships />
          <Hackathons />
          <Achievements />
          <Contact />
        </main>
        <Footer />
        <AIAssistant />
      </motion.div>
    </div>
  );
}
