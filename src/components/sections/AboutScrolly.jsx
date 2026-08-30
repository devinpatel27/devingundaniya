import { useEffect, useRef } from 'react'
import {
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiDownload,
  FiShield,
  FiZap,
} from 'react-icons/fi'
import ScrollLink from '../ScrollLink'
import SectionHeader from '../SectionHeader'
import { getGsap } from '../../lib/gsap'

const highlights = [
  {
    icon: FiBriefcase,
    title: '4+ Years Industry Experience',
    description: 'Full-stack production SaaS, microservices, and high-throughput real-time systems.',
    tag: 'Full-Stack',
  },
  {
    icon: FiCpu,
    title: 'AI Evaluation Engineering',
    description: 'TerminalBench task engineering, Docker testbeds, and deterministic test assertions.',
    tag: 'Frontier AI',
  },
  {
    icon: FiCode,
    title: 'MERN & Python Stack',
    description: 'React.js, Next.js, Node.js, FastAPI, MongoDB, PostgreSQL, and Redis caching.',
    tag: 'Architecture',
  },
  {
    icon: FiZap,
    title: 'Speed & Scale',
    description: 'Sub-second API response times, WebSocket event streaming, and clean maintainability.',
    tag: 'Performance',
  },
]

const coreTech = [
  'React.js',
  'Next.js',
  'Node.js',
  'Python 3',
  'FastAPI',
  'Docker',
  'Linux',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'TerminalBench',
  'LLM Evaluation',
  'OpenAI API',
  'TypeScript',
  'Tailwind CSS',
  'Socket.io',
]

const scrollyWords = [
  'I', 'engineer', 'production-grade', 'full-stack', 'applications', 'with', 'React,', 'Node.js,',
  'and', 'Python', '—', 'and', 'design', 'deterministic', 'software', 'engineering',
  'benchmarks', 'that', 'evaluate', 'frontier', 'AI', 'coding', 'agents', 'across', 'Linux,',
  'Docker,', 'and', 'Git', 'workflows.', 'Every', 'system', 'is', 'crafted', 'for', 'speed,',
  'scale,', 'and', 'airtight', 'reliability.'
]

export default function AboutScrolly() {
  const textRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const { gsap } = getGsap()
    const container = containerRef.current
    const textEl = textRef.current
    if (!container || !textEl) return

    const words = textEl.querySelectorAll('.scrolly-word')

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.15, color: '#64748b' },
        {
          opacity: 1,
          color: '#ffffff',
          stagger: 0.1,
          scrollTrigger: {
            trigger: textEl,
            start: 'top 80%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      )
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={containerRef}
      className="section-padding relative overflow-hidden bg-dark-950/90 border-t border-white/5"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Scrollytelling & Philosophy"
          title="Engineering with "
          titleAccent="Precision & Intelligence"
          subtitle="A peek into my technical philosophy, dual engineering specializations, and production principles."
        />

        {/* Scroll-Driven Text Reveal (Scrollytelling) Box */}
        <div className="max-w-4xl mx-auto my-12 p-8 sm:p-12 rounded-3xl glass-panel border border-white/10 relative shadow-2xl">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-emerald-400">
            <FiShield size={14} />
            <span className="uppercase tracking-wider font-semibold">Core Engineering Creed</span>
          </div>

          <p
            ref={textRef}
            className="display-font text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed text-slate-400 flex flex-wrap gap-x-2.5 gap-y-1.5"
          >
            {scrollyWords.map((word, idx) => {
              const isHighlight = ['production-grade', 'React,', 'Node.js,', 'Python', 'benchmarks', 'AI', 'coding', 'agents', 'speed,', 'scale,', 'reliability.'].includes(word)
              return (
                <span
                  key={idx}
                  className={`scrolly-word transition-colors duration-200 ${
                    isHighlight ? 'font-extrabold' : 'font-medium'
                  }`}
                >
                  {word}
                </span>
              )
            })}
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Full-Stack SaaS + Deterministic AI Evaluation</span>
            </div>
            <span className="text-emerald-400 font-semibold">4+ Years Active Experience</span>
          </div>
        </div>

        {/* 4 Bento Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 my-12">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                data-animate
                className="glass-card p-6 flex flex-col justify-between group hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/10">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="display-font text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <FiCheckCircle size={13} />
                  <span>Production Verified</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Tech Cloud Bar & CTAs */}
        <div data-animate className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider block mb-2">
              Primary Architecture Stack:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {coreTech.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="/Devin_Gundaniya.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs !py-3 !px-5"
            >
              <FiDownload size={14} /> Resume PDF
            </a>
            <ScrollLink to="contact">
              <span className="btn-secondary text-xs !py-3 !px-5 cursor-pointer">
                Get In Touch
              </span>
            </ScrollLink>
          </div>
        </div>
      </div>
    </section>
  )
}
