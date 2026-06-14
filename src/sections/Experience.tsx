'use client';

import { motion, useInView } from 'framer-motion';
import { BriefcaseBusiness, Calendar, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';
import { EXPERIENCE } from '@/data/portfolio';

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="experience" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">Experience</div>
          <h2 className="section-title">Professional discipline beyond the code editor.</h2>
          <p className="section-copy mx-auto mt-5">Real operational experience with communication, reporting, documentation, and delivery coordination.</p>
        </div>

        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 hidden w-px bg-gradient-to-b from-transparent via-white/16 to-transparent md:block" />
          {EXPERIENCE.map((item, index) => (
            <motion.article
              key={item.company}
              className="panel relative p-6 md:ml-14 md:p-8"
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.72 }}
            >
              <div className="absolute -left-[3.65rem] top-8 hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0b0d12] text-sky-200 md:flex">
                <BriefcaseBusiness size={18} />
              </div>
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-sky-200">{item.company}</p>
                  <h3 className="mt-2 text-2xl font-black text-white">{item.title}</h3>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white/58">
                  <Calendar size={14} className="text-violet-200" />
                  {item.period}
                </div>
              </div>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-white/64">{item.summary}</p>
              <div className="mt-7 grid gap-3 md:grid-cols-2">
                {item.responsibilities.map((responsibility) => (
                  <div key={responsibility} className="flex items-start gap-3 rounded-md border border-white/8 bg-white/[0.035] p-4 text-sm leading-6 text-white/66">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-sky-200" />
                    {responsibility}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
