'use client';

import { motion, useInView } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { EDUCATION } from '@/data/portfolio';

export default function Education() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="education" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">Education</div>
            <h2 className="section-title">Academic foundation with forward momentum.</h2>
          </div>
          <p className="section-copy md:max-w-sm">From BCA fundamentals to MCA-level computing, the focus is consistent growth into stronger software engineering practice.</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.level}
              className="panel p-6"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.65 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-sky-200">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-200">{edu.year}</p>
                  <h3 className="mt-2 text-xl font-black text-white">{edu.level}</h3>
                  <p className="mt-1 text-sm font-semibold text-white/66">{edu.school}</p>
                  <p className="mt-4 text-sm leading-6 text-white/54">{edu.note}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
