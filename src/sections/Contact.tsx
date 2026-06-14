'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Github, Linkedin, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { PERSONAL } from '@/data/portfolio';

const channels = [
  { label: 'Email', value: PERSONAL.email, href: `mailto:${PERSONAL.email}`, icon: Mail },
  { label: 'LinkedIn', value: 'mohammed-anfas-j', href: PERSONAL.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'anfasmohammed001-star', href: PERSONAL.github, icon: Github },
  { label: 'WhatsApp', value: 'Message directly', href: PERSONAL.whatsapp, icon: MessageCircle },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" ref={ref} className="section-shell pb-10">
      <div className="section-container">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">Contact</div>
            <h2 className="section-title">Let&apos;s build something useful.</h2>
            <p className="section-copy mt-5">
              Open to full-time roles, internships, freelance projects, and collaborations where thoughtful software can make a real difference.
            </p>

            <div className="panel mt-8 overflow-hidden p-5">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-md">
                  <Image src="/images/avatar.jpg" alt="Mohammed Anfas" fill sizes="64px" className="object-cover object-top" />
                </div>
                <div>
                  <h3 className="font-black text-white">{PERSONAL.name}</h3>
                  <p className="text-sm text-white/56">{PERSONAL.role}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {channels.map(({ label, value, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === 'Email' ? undefined : '_blank'}
                    rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-center gap-3 rounded-md border border-white/8 bg-white/[0.035] p-3 transition hover:border-white/18 hover:bg-white/[0.06]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-sky-200">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">{label}</span>
                      <span className="block text-sm font-semibold text-white/78 group-hover:text-white">{value}</span>
                    </span>
                  </a>
                ))}
                <a
                  href={`tel:${PERSONAL.phone}`}
                  className="group flex items-center gap-3 rounded-md border border-white/8 bg-white/[0.035] p-3 transition hover:border-white/18 hover:bg-white/[0.06]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-sky-200">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Phone</span>
                    <span className="block text-sm font-semibold text-white/78 group-hover:text-white">{PERSONAL.phone}</span>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            className="panel p-5 sm:p-7"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.7 }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full rounded-md border border-white/10 bg-white/[0.045] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-sky-200/50"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="w-full rounded-md border border-white/10 bg-white/[0.045] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-sky-200/50"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/42">Message</span>
              <textarea
                required
                rows={8}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                className="w-full resize-none rounded-md border border-white/10 bg-white/[0.045] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-sky-200/50"
                placeholder="Tell me about the role, project, or idea..."
              />
            </label>
            <button type="submit" className="premium-button premium-button-primary mt-5 w-full">
              <Send size={16} />
              Draft Email
            </button>
          </motion.form>
        </div>

        <footer className="mt-16 border-t border-white/10 pt-7 text-center text-xs font-semibold text-white/35">
          Built by {PERSONAL.name}. Next.js, Framer Motion, Lenis, and Tailwind CSS.
        </footer>
      </div>
    </section>
  );
}
