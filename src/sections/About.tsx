'use client';

import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Code2, MapPin, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { PERSONAL } from '@/data/portfolio';

const principles = [
  { icon: Code2, title: 'Clean Systems', copy: 'Readable code, clear data flow, and components that are easy to change.' },
  { icon: BrainCircuit, title: 'AI Curiosity', copy: 'A strong interest in using AI to automate useful work and improve user experiences.' },
  { icon: Sparkles, title: 'Design Detail', copy: 'Interfaces should feel calm, precise, and trustworthy from the first interaction.' },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="about" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}
          >
            <div className="eyebrow">About</div>
            <h2 className="section-title">A developer shaped by product thinking and client reality.</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.75 }}
            className="panel p-6 sm:p-8"
          >
            <p className="text-lg leading-8 text-white/78">{PERSONAL.story}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="soft-panel p-4">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Current role</p>
                <p className="mt-2 font-semibold text-white">{PERSONAL.role}</p>
              </div>
              <div className="soft-panel p-4">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Base</p>
                <p className="mt-2 flex items-center gap-2 font-semibold text-white">
                  <MapPin size={16} className="text-sky-200" />
                  {PERSONAL.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, copy }, index) => (
            <motion.div
              key={title}
              className="soft-panel p-6"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18 + index * 0.08, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/6 text-sky-200">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/58">{copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
