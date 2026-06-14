'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from '@/components/Navbar';
import ChatAssistant from '@/components/ChatAssistant';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Education from '@/sections/Education';
import Experience from '@/sections/Experience';
import Skills from '@/sections/Skills';
import Projects from '@/sections/Projects';
import Certifications from '@/sections/Certifications';
import HireMe from '@/sections/HireMe';
import Contact from '@/sections/Contact';
import CinematicIntro from '@/components/CinematicIntro';

export default function Portfolio() {
  const [introComplete, setIntroComplete] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('skipIntro') === '1'
  );

  useEffect(() => {
    if (!introComplete || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      lerp: 0.08,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [introComplete]);

  return (
    <AnimatePresence mode="wait">
      {!introComplete ? (
        <CinematicIntro key="intro" onComplete={() => setIntroComplete(true)} />
      ) : (
        <motion.div
          key="portfolio"
          initial={{ opacity: 0, scale: 1.025, filter: 'blur(18px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <HireMe />
            <Contact />
          </main>
          <ChatAssistant />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
