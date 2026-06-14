'use client';

import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { useRef } from 'react';
import { HIRE_ME_POINTS } from '@/data/portfolio';

export default function HireMe() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="hireme" ref={ref} className="section-shell">
      <div className="section-container">
        <motion.div
          className="panel relative overflow-hidden p-7 sm:p-10 lg:p-12"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
        >
          <div className="spotlight -right-44 -top-44 bg-violet-300" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="eyebrow">Why hire me</div>
              <h2 className="section-title">I bring engineering care and client awareness together.</h2>
              <p className="section-copy mt-5">
                Recruiters and clients need more than a list of tools. They need someone who can understand the request, communicate clearly, and build with taste.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="premium-button premium-button-primary">
                  Start a conversation
                  <ArrowUpRight size={16} />
                </a>
                <a href="/resume" className="premium-button premium-button-secondary">
                  <Download size={16} />
                  Resume
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {HIRE_ME_POINTS.map((point, index) => (
                <motion.div
                  key={point.label}
                  className="soft-panel p-5"
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + index * 0.06, duration: 0.55 }}
                >
                  <Check size={18} className="text-sky-200" />
                  <h3 className="mt-4 font-bold text-white">{point.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/56">{point.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
