'use client';

import { motion, useInView } from 'framer-motion';
import { Layers3 } from 'lucide-react';
import { useRef } from 'react';
import { SKILL_GROUPS } from '@/data/portfolio';

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="skills" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">Skills</div>
          <h2 className="section-title">A modern stack for polished, practical products.</h2>
          <p className="section-copy mx-auto mt-5">
            Categorized technologies with a balance of frontend craft, backend logic, AI workflows, databases, and professional delivery.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <motion.article
              key={group.category}
              className="panel p-5"
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.07, duration: 0.65 }}
              whileHover={{ y: -6 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-sky-200">{group.category}</p>
                  <p className="mt-2 text-sm leading-6 text-white/58">{group.summary}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-violet-200">
                  <Layers3 size={18} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {group.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-white">{skill.name}</span>
                      <span className="text-xs font-bold text-white/42">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-sky-200 to-violet-300"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.2 + index * 0.06 + skillIndex * 0.04, duration: 0.9, ease: 'easeOut' }}
                      />
                    </div>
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
