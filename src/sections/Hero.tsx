'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { PERSONAL, STATS } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="spotlight left-[-10rem] top-24 bg-sky-300" />
      <div className="spotlight right-[-10rem] top-10 bg-violet-300" />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="eyebrow">Available for full-time and client work</div>
            <h1 className="display-title mt-7">
              Mohammed <span className="gradient-text">Anfas</span>
            </h1>
            <p className="mt-6 max-w-3xl text-xl font-semibold text-white/86 sm:text-2xl">{PERSONAL.role}</p>
            <p className="section-copy mt-5">{PERSONAL.objective}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="/resume" className="premium-button premium-button-primary">
                <Download size={16} />
                Resume
              </a>
              <a href="#contact" className="premium-button premium-button-secondary">
                <Mail size={16} />
                Contact
              </a>
              <a href="#projects" className="premium-button premium-button-secondary">
                View Work
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="soft-panel p-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.55 }}
                >
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/45">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-[430px]"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="panel avatar-glow relative aspect-[0.86] overflow-hidden p-3">
              <div className="absolute inset-x-8 top-7 z-10 flex items-center justify-between rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/62 backdrop-blur-xl">
                <span>AI-ready engineer</span>
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]" />
              </div>
              <Image
                src="/images/avatar.jpg"
                alt="Portrait of Mohammed Anfas"
                width={720}
                height={900}
                priority
                className="h-full w-full rounded-md object-cover object-top grayscale-[0.08]"
              />
              <div className="absolute inset-3 rounded-md bg-gradient-to-t from-black/72 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-semibold text-white/66">{PERSONAL.location}</p>
                <p className="mt-1 text-2xl font-black text-white">Building practical, polished software.</p>
              </div>
            </div>
            <motion.div
              className="absolute -bottom-5 -right-4 hidden rounded-lg border border-white/10 bg-white/[0.07] p-4 backdrop-blur-2xl sm:block"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-sky-200">Focus</p>
              <p className="mt-1 text-sm font-semibold text-white">Full stack + AI UX</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/42 sm:flex"
      >
        Scroll
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
