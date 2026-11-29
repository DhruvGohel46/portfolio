'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Internships from '@/components/sections/Internships';
import Hackathons from '@/components/sections/Hackathons';
import Projects from '@/components/sections/Projects';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import AIAssistant from '@/components/ui/AIAssistant';
import CyberHUD from '@/components/ui/CyberHUD';

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative flex min-h-screen flex-col items-center justify-between selection:bg-cyan-400 selection:text-black"
    >
      <Navbar />
      <CyberHUD />
      <div className="w-full relative z-10">
        <Hero />
        <About />
        <Skills />
        <Internships />
        <Hackathons />
        <Projects />
        <Achievements />
        <Contact />
        <Footer />
        <AIAssistant />
      </div>
    </motion.main>
  );
}
