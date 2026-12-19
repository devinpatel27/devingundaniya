import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FiCalendar, FiCheck, FiMapPin, FiMaximize2 } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import CertificateLightbox from '../CertificateLightbox'
import { useGsap } from '../../lib/motion/hooks'

const experiences = [
  {
    company: 'Desilo Technologies', role: 'Software Engineer', type: 'Junior → Full-Stack · 4 yrs',
    location: 'Ahmedabad, IN', period: 'Jun 2022 — Present', badge: 'Current role', featured: true,
    bullets: [
      'Promoted from Junior to Full-Stack, leading core SaaS feature development.',
      'Built high-performance apps with React, Next.js, Node, Express & MongoDB.',
      'Integrated WebSockets, Stripe billing and AWS S3 media pipelines.',
      'Designed REST APIs with JWT auth, Redis caching and rate limiting.',
      'Shipped pixel-perfect, SEO-optimized experiences with PMs & designers.',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Python', 'Redux', 'Tailwind'],
  },
  {
    company: 'AI Evaluation Experience', role: 'AI Evaluation Engineer', type: 'Frontier AI Evaluation',
    location: 'Remote', period: 'Additional experience', badge: 'Specialization', featured: false,
    bullets: [
      'Architect TerminalBench & SWE benchmark tasks for frontier LLMs.',
      'Evaluate coding agents on multi-step repair and debugging challenges.',
      'Build hermetic Linux / Docker / Git / Python testbeds with zero-flake verifiers.',
      'Analyze failure modes — hallucinations, loops, context loss — to raise benchmark quality.',
      'Standardize scoring rubrics and AST-diff verification criteria.',
    ],
    tech: ['Python 3.11', 'Docker', 'Linux', 'Git API', 'Bash', 'Pytest', 'LLM Eval'],
  },
]

const certs = [
  { id: 1, title: 'Artificial Intelligence (AI) + ChatGPT', issuer: 'Udemy', image: '/AI+GPT.jpg', topics: 'Prompting, Generative AI, LLMs' },
  { id: 2, title: 'Web Design for Beginners', issuer: 'Udemy', image: '/web_design.jpg', topics: 'UI/UX, Responsive Design, CSS' },
  { id: 3, title: 'Practical Guide to Using AI · 8 PDU', issuer: 'Udemy', image: '/PDU.jpg', topics: 'AI Workflows, Efficiency, Automation' },
  { id: 4, title: 'JavaScript: Zero to Expert', issuer: 'Udemy', image: '/javascript_zero_to_export.jpg', topics: 'ES6+, Async, OOP, Event Loop' },
]

/**
 * § 04 Journey. Engine: GSAP — the timeline line draws with scroll (scrub) and each role's node
 * lights up as the line reaches it. Role meta is CSS-sticky on desktop.
 */
export default function Experience() {
  const ref = useRef(null)
  const [cert, setCert] = useState(null)

  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    gsap.fromTo('.tl-line', { scaleY: 0 }, {
      scaleY: 1, ease: 'none', transformOrigin: '50% 0%',
      scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: true },
    })
    gsap.utils.toArray('.tl-node').forEach((node) => {
      ScrollTrigger.create({ trigger: node, start: 'top 70%', onEnter: () => node.classList.add('is-on'), onLeaveBack: () => node.classList.remove('is-on') })
    })
    gsap.from('.tl-role li', { x: 24, autoAlpha: 0, stagger: 0.06, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.tl', start: 'top 70%' } })
  }, [])

  return (
    <section id="experience" ref={ref} className="relative bg-white py-20 sm:py-28 border-y border-ink-950/10" aria-label="Professional experience">
      <div className="container-wide">
        <ChapterHead id="experience" title="Experience in" accent="software & AI" note="Building full-stack SaaS at Desilo Technologies, with additional experience in AI benchmark evaluation." />

        <div className="tl relative">
          <div className="absolute left-[11px] lg:left-[calc(33%+11px)] top-2 bottom-2 w-px bg-ink-950/10" aria-hidden="true">
            <div className="tl-line absolute inset-0 bg-gradient-to-b from-brand to-signal" />
          </div>

          <div className="space-y-16 lg:space-y-24">
            {experiences.map((e) => (
              <article key={e.company} className="grid lg:grid-cols-[33%_minmax(0,1fr)] gap-6 lg:gap-0">
                {/* Sticky meta */}
                <header className="pl-10 lg:pl-0 lg:pr-12 lg:sticky lg:top-28 self-start">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><FiCalendar size={12} />{e.period}</p>
                  <h3 className="display-font text-display-md font-extrabold text-ink-950 mt-3">{e.company}</h3>
                  <p className="mt-2 font-semibold text-brand-deep">{e.role}</p>
                  <p className="text-sm text-slate-500">{e.type}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400"><FiMapPin size={11} />{e.location}</p>
                  <p className="mt-4"><span className={e.featured ? 'badge-dark !text-brand-deep !bg-brand-soft !border-brand-border' : 'badge-brand !text-[11px]'}>{e.badge}</span></p>
                </header>

                {/* Role body */}
                <div className="relative pl-10 lg:pl-14">
                  <span className="tl-node absolute left-0 lg:left-0 top-2 w-6 h-6 rounded-full bg-white border-2 border-ink-950/15 flex items-center justify-center transition-colors duration-500" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-ink-950/20 transition-colors duration-500" />
                  </span>
                  <div className={`tl-role rounded-[1.6rem] border p-6 sm:p-9 ${e.featured ? 'bg-ink-950 text-[#F6F4EE] border-ink-950 shadow-ink' : 'bg-paper-soft/60 border-ink-950/10'}`}>
                    <ul className="space-y-3">
                      {e.bullets.map((b) => (
                        <li key={b} className={`flex items-start gap-3 text-[14.5px] sm:text-[15.5px] leading-relaxed ${e.featured ? 'text-white/75' : 'text-slate-600'}`}>
                          <FiCheck size={17} className={`${e.featured ? 'text-brand-mist' : 'text-brand'} mt-0.5 shrink-0`} />{b}
                        </li>
                      ))}
                    </ul>
                    <div className={`mt-7 pt-6 border-t flex flex-wrap gap-1.5 ${e.featured ? 'border-white/10' : 'border-ink-950/10'}`}>
                      {e.tech.map((t) => (
                        <span key={t} className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border ${e.featured ? 'border-white/12 text-white/60 bg-white/[0.04]' : 'bg-white border-ink-950/10 text-slate-600'}`}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Coursework */}
        <div className="mt-24 sm:mt-28" id="certificates">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="folio text-brand-deep">Coursework</p>
              <h3 className="mt-2 display-font text-2xl sm:text-3xl font-extrabold text-ink-950">Learning, <span className="serif-accent font-normal text-brand">certified</span></h3>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">Continuous development across AI, full-stack architecture and modern web engineering.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {certs.map((c, i) => (
              <button key={c.id} type="button" onClick={() => setCert(c)} data-reveal data-cursor-label="Open" className="group text-left rounded-2xl border border-ink-950/10 bg-paper-soft/60 p-3 hover:border-brand/40 hover:-translate-y-1 transition-all duration-300" aria-label={`View ${c.title} certificate`}>
                <span className="block relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-ink-950/10 mb-3">
                  <img src={c.image} alt="" width="1280" height="952" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/25 transition-colors duration-300 flex items-center justify-center">
                    <span className="w-9 h-9 rounded-full bg-white text-brand-deep flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300"><FiMaximize2 size={15} /></span>
                  </span>
                  <span className="absolute top-2 left-2 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-ink-950/85 text-brand-mist">0{i + 1}</span>
                </span>
                <span className="font-mono text-[10.5px] text-brand-deep">{c.issuer}</span>
                <span className="display-font block text-[14px] font-bold leading-snug line-clamp-2 text-ink-950">{c.title}</span>
                <span className="block text-[11.5px] text-slate-500 mt-1 line-clamp-1">{c.topics}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>{cert && <CertificateLightbox key={cert.id} cert={cert} onClose={() => setCert(null)} />}</AnimatePresence>
    </section>
  )
}
