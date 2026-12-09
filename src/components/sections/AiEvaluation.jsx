import { useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { FiCheckCircle, FiCpu, FiServer, FiShield, FiTerminal } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import { useGsap } from '../../lib/motion/hooks'
import { ease } from '../../lib/motion/ease'

const pillars = [
  { icon: FiTerminal, title: 'TerminalBench Task Architecture', description: 'Multi-step terminal & SWE tasks testing whether frontier agents can debug, refactor and solve real repos.', metric: '50+ failure scenarios', badge: 'Design' },
  { icon: FiServer, title: 'Sandboxed Docker Testbeds', description: 'Isolated deterministic Ubuntu containers with pinned deps, simulated network and clean rollbacks.', metric: '100% reproducible', badge: 'Infra' },
  { icon: FiShield, title: 'Automated Scoring', description: 'Strict unit, integration and AST verification that kills false positives and proves exact behavior.', metric: 'Zero-flake verifiers', badge: 'Verify' },
  { icon: FiCpu, title: 'Failure-Mode Telemetry', description: 'Hallucination, context loss, loop and git-conflict analysis to benchmark frontier models.', metric: 'Deep root-cause', badge: 'Analyze' },
]

const steps = [
  { step: '01', title: 'Repo Ingestion & Bug Synthesis', detail: 'Inject subtle real-world regressions into Python / Node codebases.' },
  { step: '02', title: 'Docker Sandbox Spin-up', detail: 'Boot deterministic container with isolated FS & env.' },
  { step: '03', title: 'Autonomous Agent Run', detail: 'Agent shells, reads, patches and tests iteratively.' },
  { step: '04', title: 'Verification & Scoring', detail: 'Sealed tests verify correctness and compute pass-rate.' },
]

// Pipeline geometry (viewBox 0 0 360 520)
const PATH = 'M180 50 C 320 95, 320 150, 180 190 C 40 230, 40 285, 180 325 C 320 365, 320 420, 180 465'
const NODES = [[180, 50], [180, 190], [180, 325], [180, 465]]

/**
 * § 07 AI Lab. Engine: GSAP — on desktop the chapter pins while scroll drives the pipeline
 * (path draw + travelling signal + active stage). React state only changes when the stage changes.
 * Mobile / reduced motion: a plain vertical list.
 */
export default function AiEvaluation() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  useGsap(ref, ({ gsap, mm }) => {
    mm.add('(min-width: 1024px)', () => {
      const path = ref.current.querySelector('.pipe-path')
      const dot = ref.current.querySelector('.pipe-dot')
      const len = path.getTotalLength()
      let last = -1
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      gsap.timeline({
        scrollTrigger: {
          trigger: '.pipe-pin',
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress
            const pt = path.getPointAtLength(p * len)
            dot.setAttribute('transform', `translate(${pt.x} ${pt.y})`)
            const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999 + 0.0001))
            if (idx !== last) { last = idx; setActive(idx) }
          },
        },
      }).to(path, { strokeDashoffset: 0, ease: 'none' })
    })
  }, [])

  return (
    <section id="ai-eval" ref={ref} className="relative bg-ink-950 text-[#F6F4EE] overflow-clip noise" aria-label="AI evaluation lab">
      <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />

      <div className="container-wide relative z-10 pt-20 sm:pt-28">
        <ChapterHead
          id="ai-eval"
          dark
          title="Benchmarking"
          accent="frontier coding agents"
          note="Deterministic, reproducible SWE benchmarks across Linux, Docker and Git — the harness behind frontier LLM eval."
        />
      </div>

      {/* Pinned pipeline story (desktop) */}
      <div className="pipe-pin relative z-10 hidden lg:flex lg:h-screen items-center motion-reduce:!hidden">
        <div className="container-wide w-full grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-16 items-center">
          <svg viewBox="-130 0 620 520" className="w-full max-h-[78vh]" role="img" aria-label="Evaluation pipeline: ingest, sandbox, agent run, verify">
            <path d={PATH} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="4 8" />
            <path className="pipe-path" d={PATH} fill="none" stroke="#5eead4" strokeWidth="2.5" strokeLinecap="round" />
            {NODES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <circle r="26" fill="#090e0d" stroke={i <= active ? '#5eead4' : 'rgba(255,255,255,0.18)'} strokeWidth="2" style={{ transition: 'stroke 0.4s' }} />
                <circle r="26" fill="#5eead4" opacity={i === active ? 0.14 : 0} style={{ transition: 'opacity 0.4s' }} />
                <text textAnchor="middle" dy="5" fill={i <= active ? '#5eead4' : 'rgba(255,255,255,0.45)'} fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700">{steps[i].step}</text>
                <text x={i % 2 ? -44 : 44} textAnchor={i % 2 ? 'end' : 'start'} dy="5" fill={i === active ? '#F6F4EE' : 'rgba(255,255,255,0.35)'} fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700" style={{ transition: 'fill 0.4s' }}>
                  {steps[i].title.split(' & ')[0]}
                </text>
              </g>
            ))}
            <g className="pipe-dot" transform={`translate(${NODES[0][0]} ${NODES[0][1]})`}>
              <circle r="14" fill="#ff6b4a" opacity="0.25" />
              <circle r="6" fill="#ff6b4a" />
            </g>
          </svg>

          <div>
            <p className="folio text-brand-mist">Evaluation pipeline — stage {steps[active].step} / 04</p>
            <div className="mt-6 min-h-[17rem]">
              <AnimatePresence mode="wait">
                <m.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: ease.outExpo }}>
                  <h3 className="display-font text-display-md font-extrabold">{steps[active].title}</h3>
                  <p className="mt-4 text-lg text-white/60 max-w-lg">{steps[active].detail}</p>
                </m.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex gap-2" aria-hidden="true">
              {steps.map((s, i) => <span key={s.step} className={`h-1 rounded-full transition-all duration-500 ${i === active ? 'w-12 bg-brand-mist' : i < active ? 'w-6 bg-brand-mist/50' : 'w-6 bg-white/15'}`} />)}
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Keep scrolling to run the pipeline</p>
          </div>
        </div>
      </div>

      {/* Mobile pipeline list */}
      <ol className="lg:hidden motion-reduce:!block container-wide relative z-10 space-y-4 list-none">
        {steps.map((s) => (
          <li key={s.step} data-reveal className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="font-mono text-[11px] text-brand-mist">STEP {s.step}</p>
            <h3 className="display-font text-xl font-bold mt-1">{s.title}</h3>
            <p className="text-sm text-white/55 mt-1.5">{s.detail}</p>
          </li>
        ))}
      </ol>

      {/* Pillars as margin notes + tooling */}
      <div className="container-wide relative z-10 py-20 sm:py-24">
        <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-[1.6rem] overflow-hidden border border-white/10">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <article key={p.title} data-reveal className="group bg-ink-950 p-7 sm:p-9 transition-colors duration-500 hover:bg-ink-900">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-brand-mist/10 border border-brand-mist/25 text-brand-mist flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-8deg]"><Icon size={19} /></span>
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/12 text-white/50">{p.badge}</span>
                </div>
                <h3 className="display-font text-display-sm font-bold mt-6">{p.title}</h3>
                <p className="mt-2 text-white/55 text-[14px] leading-relaxed max-w-md">{p.description}</p>
                <p className="mt-6 flex items-center gap-2 font-mono text-[12px] text-brand-mist font-semibold"><FiCheckCircle size={14} />{p.metric}</p>
              </article>
            )
          })}
        </div>
        <div data-reveal className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-xs">
          <span className="text-white/60">Tooling — <strong className="text-white">Python 3.11 · Docker SDK · Pytest · Bash · cgroups · Git API</strong></span>
          <span className="text-brand-mist font-bold">◆ Deterministic verification guaranteed</span>
        </div>
      </div>
    </section>
  )
}
