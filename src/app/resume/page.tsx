'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeft, FileText, Github, Linkedin, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PERSONAL, PROJECTS, SKILL_GROUPS } from '@/data/portfolio';

export default function ResumePage() {
  useEffect(() => {
    document.title = 'Mohammed Anfas - Professional Resume';
  }, []);

  const experience = EXPERIENCE[0];
  const skills = SKILL_GROUPS.flatMap((group) => group.skills.map((skill) => ({ name: skill.name, category: group.category })));

  return (
    <>
      <div className="print:hidden fixed left-0 right-0 top-6 z-50 px-4">
        <div className="panel mx-auto flex max-w-4xl items-center justify-between gap-4 p-3">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white/68 hover:text-white"
          >
            <ArrowLeft size={13} />
            Back to Portfolio
          </Link>

          <div className="flex gap-2">
            <a
              href="/resume.pdf"
              download
              className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white/68 hover:text-white sm:flex"
            >
              <FileText size={13} />
              PDF File
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-black"
            >
              <Printer size={13} />
              Print
            </button>
          </div>
        </div>
      </div>

      <main id="resume-canvas" className="min-h-screen bg-slate-100 px-5 py-28 text-slate-800 print:bg-white print:p-0">
        <article className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-8 shadow-xl print:border-none print:p-0 print:shadow-none sm:p-12">
          <header className="flex flex-col justify-between gap-5 border-b-2 border-slate-900 pb-6 md:flex-row">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-slate-950">{PERSONAL.name}</h1>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-sky-700">{PERSONAL.title}</p>
            </div>
            <div className="space-y-1.5 text-sm text-slate-600 md:text-right">
              <p className="flex items-center gap-2 md:justify-end">
                <Mail size={13} className="text-sky-700" />
                {PERSONAL.email}
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <Phone size={13} className="text-sky-700" />
                {PERSONAL.phone}
              </p>
              <p className="flex items-center gap-2 md:justify-end">
                <MapPin size={13} className="text-sky-700" />
                {PERSONAL.location}
              </p>
              <div className="flex gap-4 pt-1 text-sky-700 md:justify-end">
                <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-bold">
                  <Linkedin size={13} />
                  LinkedIn
                </a>
                <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-bold">
                  <Github size={13} />
                  GitHub
                </a>
              </div>
            </div>
          </header>

          <section className="mt-8">
            <h2 className="resume-heading">Career Objective</h2>
            <p className="mt-3 text-sm leading-7 text-slate-650">{PERSONAL.objective}</p>
          </section>

          <section className="mt-8">
            <h2 className="resume-heading">Professional Experience</h2>
            <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-5 print:bg-white">
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h3 className="font-black text-slate-950">{experience.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{experience.company}</p>
                </div>
                <span className="text-sm font-bold text-sky-700">{experience.period}</span>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-650">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="resume-heading">Projects</h2>
            <div className="mt-4 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.name} className="rounded-md border border-slate-200 bg-slate-50 p-5 print:bg-white">
                  <div className="flex flex-wrap justify-between gap-3">
                    <h3 className="font-black text-slate-950">{project.fullName}</h3>
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-sky-700">{project.category}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-650">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-slate-600">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="resume-heading">Education</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div key={edu.level} className="rounded-md border border-slate-200 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-700">{edu.year}</p>
                  <h3 className="mt-2 font-black text-slate-950">{edu.level}</h3>
                  <p className="mt-1 text-sm text-slate-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="resume-heading">Core Competencies</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {skills.map((skill) => (
                <div key={`${skill.category}-${skill.name}`} className="rounded-md border border-slate-200 p-3">
                  <p className="text-sm font-bold text-slate-950">{skill.name}</p>
                  <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-400">{skill.category}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="resume-heading">Certifications</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="rounded-md border border-slate-200 p-4">
                  <p className="font-bold text-slate-950">{cert.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{cert.issuer}</p>
                  <p className="mt-2 text-sm font-bold text-sky-700">{cert.year}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-10 border-t border-slate-200 pt-5 text-center text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
            Mohammed Anfas - Kerala, India - mohammedanfas012@gmail.com
          </footer>
        </article>
      </main>

      <style>{`
        .resume-heading {
          color: #0369a1;
          font-size: 0.75rem;
          font-weight: 900;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        @media print {
          body {
            background: white !important;
          }
        }
      `}</style>
    </>
  );
}
