import { useRef } from 'react'
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import ScrollLink from '../ScrollLink'
import { contact } from '../../data/site'
import { useGsap } from '../../lib/motion/hooks'

const creed = 'I engineer production-grade full-stack applications with React, Node.js, and Python — and design deterministic benchmarks that evaluate frontier AI coding agents across Linux, Docker, and Git. Every system is built for speed, scale, and airtight reliability.'
const hot = new Set(['production-grade', 'React,', 'Node.js,', 'Python', 'benchmarks', 'AI', 'coding', 'agents', 'speed,', 'scale,', 'reliability.'])

const notes = [
  {
    k: 'Full-stack',
    body: (
      <>With over <strong className="text-ink-950">4+ years</strong> of hands-on software development, I build scalable SaaS architectures, real-time streaming platforms and enterprise data portals with <strong className="text-ink-950">React.js, Node.js, Python, MongoDB and PostgreSQL</strong>.</>
    ),
  },
  {
    k: 'AI evaluation',
    body: (
      <>In the AI domain I specialise in <strong className="text-ink-950">AI Evaluation Engineering</strong> — realistic software-engineering benchmarks, hermetic Docker/Linux sandboxes and automated verification suites that evaluate frontier LLMs on coding, debugging and repository-repair tasks.</>
    ),
  },
  {
    k: 'The bar',
    body: <>Whether it&apos;s a user-centric web app or a bulletproof testbed for AI coding agents, I focus on clean code, zero-flakiness deterministic testing and high reliability.</>,
  },
]

const highlights = [
  { title: '4+ Years Production', text: 'Full-stack SaaS, microservices & high-throughput realtime systems.' },
  { title: 'AI Evaluation Engineering', text: 'TerminalBench tasks, Docker testbeds & deterministic assertions.' },
  { title: 'MERN & Python', text: 'React, Next.js, Node, FastAPI, Postgres, Mongo & Redis caching.' },
  { title: 'Speed & Scale', text: 'Sub-second APIs, WebSocket streaming & maintainable code.' },
]

/**
 * § 01 About. Engine: GSAP (word scrub only). On desktop the creed card is CSS-sticky beside the
 * notes while its words light up with scroll; no GSAP pin, so no extra page height.
 */
export default function AboutScrolly() {
  const ref = useRef(null)

  useGsap(ref, ({ gsap, mm }) => {
    const words = ref.current.querySelectorAll('.creed-word')
    const scrub = (st) => gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: st })

    // Desktop: the creed card is CSS-sticky beside the notes; its words light up as the notes scroll past.
    mm.add('(min-width: 1024px)', () => {
      scrub({ trigger: '.creed-notes', start: 'top 65%', end: 'bottom 75%', scrub: true })
    })
    mm.add('(max-width: 1023px)', () => {
      scrub({ trigger: '.creed-text', start: 'top 85%', end: 'bottom 50%', scrub: true })
    })
  }, [])

  return (
    <section id="about" ref={ref} className="relative bg-paper-soft py-20 sm:py-28 overflow-clip" aria-label="About">
      <div className="absolute inset-0 bg-dots-light opacity-50" aria-hidden="true" />
      <div className="container-wide relative z-10">
        <ChapterHead
          id="about"
          title="Engineering with"
          accent="precision & intelligence"
          note="Dual specialization — production SaaS and frontier AI evaluation — held to one bar: deterministic quality."
        />

        <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
          {/* Creed (CSS-sticky on desktop) */}
          <div className="creed-pin lg:sticky lg:top-28 self-start">
            <div className="rounded-[1.8rem] bg-ink-950 text-[#F6F4EE] p-8 sm:p-12 relative overflow-hidden noise shadow-ink">
              <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
              <div className="relative">
                <p className="folio text-brand-mist mb-6">Core engineering creed</p>
                <p className="creed-text display-font text-[clamp(1.5rem,2.9vw,2.5rem)] font-bold leading-[1.22]">
                  {creed.split(' ').map((w, i) => (
                    <span key={i} className={`creed-word ${hot.has(w) ? 'text-brand-mist' : ''}`}>{w} </span>
                  ))}
                </p>
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                  <span>Full-stack SaaS + deterministic AI eval</span>
                  <ScrollLink to="work" className="inline-flex items-center gap-1.5 text-brand-mist hover:text-white transition-colors">See the proof <FiArrowUpRight size={14} /></ScrollLink>
                </div>
              </div>
            </div>
          </div>

          {/* Margin notes */}
          <div className="creed-notes">
            <ol className="space-y-8">
              {notes.map((n, i) => (
                <li key={n.k} className="creed-note grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-mono text-xs text-brand-deep pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 mb-2">{n.k}</p>
                    <p className="text-slate-600 text-[15.5px] leading-relaxed">{n.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <dl className="creed-note mt-10 grid grid-cols-2 gap-px bg-ink-950/10 rounded-2xl overflow-hidden border border-ink-950/10">
              {highlights.map((h) => (
                <div key={h.title} className="bg-paper-soft p-4 sm:p-5">
                  <dt className="display-font font-bold text-[15px] leading-tight text-ink-950">{h.title}</dt>
                  <dd className="mt-1.5 text-[12.5px] leading-snug text-slate-500">{h.text}</dd>
                </div>
              ))}
            </dl>

            <div className="creed-note mt-8">
                <a href={contact.resume} target="_blank" rel="noreferrer" className="btn-primary text-sm" data-cursor-label="PDF">
                  <FiDownload size={15} /> Download résumé
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
