import { useEffect, useRef } from 'react'
import { FiArrowUpRight, FiBriefcase, FiCheckCircle, FiCode, FiCpu, FiZap } from 'react-icons/fi'
import ScrollLink from '../ScrollLink'
import SectionHeader from '../SectionHeader'
import { getGsap } from '../../lib/gsap'

const highlights = [
  { icon: FiBriefcase, title: '4+ Years Production', description: 'Full-stack SaaS, microservices & high-throughput realtime systems.', tag: 'Full-Stack' },
  { icon: FiCpu, title: 'AI Evaluation Engineering', description: 'TerminalBench tasks, Docker testbeds & deterministic assertions.', tag: 'Frontier AI' },
  { icon: FiCode, title: 'MERN & Python', description: 'React, Next.js, Node, FastAPI, Postgres, Mongo & Redis caching.', tag: 'Architecture' },
  { icon: FiZap, title: 'Speed & Scale', description: 'Sub-second APIs, WebSocket streaming & maintainable code.', tag: 'Performance' },
]

const coreTech = ['React.js', 'Next.js', 'Node.js', 'Python 3', 'FastAPI', 'Docker', 'Linux', 'MongoDB', 'PostgreSQL', 'Redis', 'TerminalBench', 'LLM Eval', 'OpenAI API', 'TypeScript', 'Tailwind', 'Socket.io']

const scrollyWords = ['I', 'engineer', 'production-grade', 'full-stack', 'applications', 'with', 'React,', 'Node.js,', 'and', 'Python', '—', 'and', 'design', 'deterministic', 'benchmarks', 'that', 'evaluate', 'frontier', 'AI', 'coding', 'agents', 'across', 'Linux,', 'Docker,', 'and', 'Git.', 'Every', 'system', 'is', 'built', 'for', 'speed,', 'scale,', 'and', 'airtight', 'reliability.']

export default function AboutScrolly() {
  const textRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const { gsap } = getGsap()
    const container = containerRef.current
    const textEl = textRef.current
    if (!container || !textEl) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = textEl.querySelectorAll('.scrolly-word')
    const ctx = gsap.context(() => {
      gsap.fromTo(words, { opacity: 0.18 }, {
        opacity: 1, stagger: 0.06, ease: 'none',
        scrollTrigger: { trigger: textEl, start: 'top 80%', end: 'bottom 45%', scrub: 0.8 },
      })
    }, container)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={containerRef} className="section-padding relative bg-paper-soft overflow-hidden" aria-label="About and philosophy">
      <div className="absolute inset-0 bg-dots-light opacity-60" aria-hidden="true" />
      <div className="container-max relative z-10">
        <SectionHeader
          index="01"
          eyebrow="Philosophy & approach"
          title="Engineering with"
          serifAccent="precision & intelligence"
          subtitle="Dual specialization — production SaaS and frontier AI evaluation — held to one bar: deterministic quality."
        />

        <div data-reveal className="max-w-5xl mx-auto rounded-[1.8rem] bg-ink-950 text-[#F6F4EE] p-8 sm:p-12 md:p-14 relative overflow-hidden noise shadow-ink">
          <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brand-mist mb-6">● Core engineering creed</p>
            <p ref={textRef} className="display-font text-[clamp(1.5rem,3.6vw,2.6rem)] font-bold leading-[1.25] flex flex-wrap gap-x-2.5 gap-y-1">
              {scrollyWords.map((w, i) => {
                const hot = ['production-grade', 'React,', 'Node.js,', 'Python', 'benchmarks', 'AI', 'coding', 'agents', 'speed,', 'scale,', 'reliability.'].includes(w)
                return <span key={i} className={`scrolly-word ${hot ? 'text-brand-mist' : ''}`}>{w}</span>
              })}
            </p>
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              <span>Full-stack SaaS + deterministic AI eval</span>
              <ScrollLink to="projects" className="inline-flex items-center gap-1.5 text-brand-mist hover:text-white transition-colors">See the proof <FiArrowUpRight size={14} /></ScrollLink>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <article key={h.title} data-reveal className="surface-card group p-6 flex flex-col justify-between min-h-[240px] hover:-translate-y-1.5">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-ink-950 text-brand-mist flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors"><Icon size={21} /></span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-paper text-slate-600 border border-ink-950/10">{h.tag}</span>
                  </div>
                  <h3 className="display-font text-[19px] font-bold leading-tight mb-2">{h.title}</h3>
                  <p className="text-slate-500 text-[13.5px] leading-relaxed">{h.description}</p>
                </div>
                <p className="pt-4 mt-4 border-t border-ink-950/10 flex items-center gap-1.5 font-mono text-[11px] text-brand-deep font-semibold"><FiCheckCircle size={13} /> Production verified</p>
              </article>
            )
          })}
        </div>

        <div data-reveal className="mt-6 rounded-[1.4rem] bg-white border border-ink-950/10 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center gap-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 shrink-0">Primary stack —</p>
          <div className="flex flex-wrap gap-1.5">
            {coreTech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-lg font-mono text-xs bg-paper-soft border border-ink-950/10 text-slate-700 hover:border-brand hover:text-brand-deep transition-colors">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
