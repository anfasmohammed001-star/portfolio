'use client';

import { motion, useInView } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { useRef } from 'react';
import { CERTIFICATIONS } from '@/data/portfolio';

export default function Certifications() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="certifications" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">Certifications</div>
          <h2 className="section-title">Verified learning, applied in practical work.</h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.name}
              className="panel p-6"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.65 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-sky-200">
                  <Award size={20} />
                </div>
                <span className="flex items-center gap-1 rounded-full border border-emerald-200/15 bg-emerald-200/[0.055] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-emerald-100">
                  <BadgeCheck size={12} />
                  {cert.year}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-black text-white">{cert.name}</h3>
              <p className="mt-1 text-sm font-semibold text-white/48">{cert.issuer}</p>
              <p className="mt-4 text-sm leading-6 text-white/58">{cert.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
