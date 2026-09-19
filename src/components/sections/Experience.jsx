import { FiCalendar, FiCheck, FiMapPin } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const experiences = [
  {
    company: 'Handshake AI', role: 'AI Evaluation Engineer', type: 'Frontier AI Evaluation',
    location: 'Remote · San Francisco, US', period: 'Current — Specialized', badge: 'Latest', featured: true,
    bullets: [
      'Architect TerminalBench & SWE benchmark tasks for frontier LLMs.',
      'Evaluate coding agents on multi-step repair and debugging challenges.',
      'Build hermetic Linux / Docker / Git / Python testbeds with zero-flake verifiers.',
      'Analyze failure modes — hallucinations, loops, context loss — to raise benchmark quality.',
      'Standardize scoring rubrics and AST-diff verification criteria.',
    ],
    tech: ['Python 3.11', 'Docker', 'Linux', 'Git API', 'Bash', 'Pytest', 'LLM Eval'],
  },
  {
    company: 'Desilo Technologies', role: 'Software Engineer', type: 'Junior → Full-Stack · 4 yrs',
    location: 'Ahmedabad, IN', period: 'Jun 2022 — Jun 2026', badge: '4-yr tenure', featured: false,
    bullets: [
      'Promoted from Junior to Full-Stack, leading core SaaS feature development.',
      'Built high-performance apps with React, Next.js, Node, Express & MongoDB.',
      'Integrated WebSockets, Stripe billing and AWS S3 media pipelines.',
      'Designed REST APIs with JWT auth, Redis caching and rate limiting.',
      'Shipped pixel-perfect, SEO-optimized experiences with PMs & designers.',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Python', 'Redux', 'Tailwind'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-white border-y border-ink-950/10" aria-label="Professional experience">
      <div className="container-max">
        <SectionHeader index="05" eyebrow="Career milestones" title="A journey from" serifAccent="product to frontier AI" subtitle="Four years bridging full-stack SaaS engineering with LLM benchmark evaluation." />

        <div className="max-w-4xl mx-auto relative">
          <div className="hidden md:block absolute left-[27px] top-4 bottom-4 w-px bg-ink-950/12" aria-hidden="true" />
          <div className="space-y-6">
            {experiences.map((e) => (
              <article key={e.company} data-reveal className={`relative rounded-[1.6rem] border p-6 sm:p-9 md:ml-14 transition-all duration-300 hover:-translate-y-1 ${e.featured ? 'bg-ink-950 text-[#F6F4EE] border-ink-950 shadow-ink' : 'bg-paper-soft/60 border-ink-950/10 hover:border-brand/40'}`}>
                <span className="hidden md:flex absolute -left-14 top-9 w-[54px] items-center justify-center" aria-hidden="true">
                  <span className={`w-4 h-4 rounded-full border-2 ${e.featured ? 'bg-brand-mist border-brand-mist shadow-[0_0_0_6px_rgba(94,234,212,0.15)]' : 'bg-white border-brand'}`} />
                </span>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b" style={{ borderColor: e.featured ? 'rgba(255,255,255,0.12)' : 'rgba(9,14,13,0.1)' }}>
                  <div>
                    <p className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="display-font text-2xl sm:text-[1.7rem] font-extrabold">{e.company}</span>
                      <span className={e.featured ? 'badge-dark !py-1' : 'badge-brand !py-1 !text-[11px]'}>{e.badge}</span>
                    </p>
                    <p className={`font-semibold ${e.featured ? 'text-brand-mist' : 'text-brand-deep'}`}>{e.role} <span className={`font-normal ${e.featured ? 'text-white/50' : 'text-slate-500'}`}>· {e.type}</span></p>
                  </div>
                  <div className="flex sm:flex-col sm:items-end gap-2 font-mono text-[11px]">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${e.featured ? 'border-white/12 text-white/70' : 'bg-white border-ink-950/10 text-slate-600'}`}><FiCalendar size={12} />{e.period}</span>
                    <span className={`inline-flex items-center gap-1 ${e.featured ? 'text-white/40' : 'text-slate-400'}`}><FiMapPin size={11} />{e.location}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {e.bullets.map((b) => (
                    <li key={b} className={`flex items-start gap-2.5 text-[13.5px] sm:text-[14.5px] leading-relaxed ${e.featured ? 'text-white/70' : 'text-slate-600'}`}>
                      <FiCheck size={16} className={`${e.featured ? 'text-brand-mist' : 'text-brand'} mt-0.5 shrink-0`} />{b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {e.tech.map((t) => (
                    <span key={t} className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border ${e.featured ? 'border-white/12 text-white/60 bg-white/[0.04]' : 'bg-white border-ink-950/10 text-slate-600'}`}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
