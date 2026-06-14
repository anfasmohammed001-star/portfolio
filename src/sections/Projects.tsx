'use client';

import Image from 'next/image';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { useRef } from 'react';
import { PROJECTS } from '@/data/portfolio';

function ProjectCard({ project, index, inView }: { project: typeof PROJECTS[number]; index: number; inView: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-140, 140], [4, -4]);
  const rotateY = useTransform(x, [-140, 140], [-4, 4]);

  return (
    <motion.article
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left - rect.width / 2);
        y.set(event.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="panel overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-white/5">
        <Image src={project.image} alt={`${project.fullName} preview`} width={900} height={506} className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-br from-sky-300/18 via-black/20 to-violet-300/18" />
        <div className="absolute bottom-5 left-5 right-5">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-sky-100">{project.category}</p>
          <h3 className="mt-2 text-2xl font-black text-white">{project.name}</h3>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h4 className="text-xl font-bold text-white">{project.fullName}</h4>
            <p className="mt-3 text-sm leading-6 text-white/62">{project.description}</p>
          </div>
          <div className="flex gap-2">
            <a href={project.github} className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/62 transition hover:text-white" aria-label={`${project.name} GitHub`}>
              <Github size={17} />
            </a>
            <a href={project.demo} className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/62 transition hover:text-white" aria-label={`${project.name} live demo`}>
              <ExternalLink size={17} />
            </a>
          </div>
        </div>

        <p className="mt-5 rounded-md border border-sky-200/12 bg-sky-200/[0.045] p-3 text-sm font-medium text-sky-100/82">{project.impact}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-white/62">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-white/68">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-200" />
              {feature}
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="projects" ref={ref} className="section-shell">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">Projects</div>
            <h2 className="section-title">Selected work with clear product intent.</h2>
          </div>
          <a href="#contact" className="premium-button premium-button-secondary w-fit">
            Discuss a build
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
