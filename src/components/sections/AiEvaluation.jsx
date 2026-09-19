import { useEffect, useState } from 'react'
import { FiCheckCircle, FiCpu, FiPlay, FiServer, FiShield, FiTerminal } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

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

export default function AiEvaluation() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActiveStep((s) => (s + 1) % steps.length), 4200)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="ai-eval" className="section-padding relative bg-ink-950 text-[#F6F4EE] overflow-hidden noise" aria-label="AI evaluation expertise">
      <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand/20 blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="container-wide relative z-10">
        <SectionHeader dark index="03" eyebrow="Specialized expertise — AI lab" title="Benchmarking" serifAccent="frontier coding agents" subtitle="Deterministic, reproducible SWE benchmarks across Linux, Docker and Git — the harness behind frontier LLM eval." />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <article key={p.title} data-reveal className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] backdrop-blur p-6 flex flex-col justify-between min-h-[280px] hover:border-brand-mist/50 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-brand-mist/10 border border-brand-mist/25 text-brand-mist flex items-center justify-center"><Icon size={21} /></span>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/12 text-white/50">{p.badge}</span>
                  </div>
                  <h3 className="display-font text-[19px] font-bold leading-tight mb-2">{p.title}</h3>
                  <p className="text-white/55 text-[13.5px] leading-relaxed">{p.description}</p>
                </div>
                <p className="pt-4 mt-5 border-t border-white/10 flex items-center gap-2 font-mono text-[12px] text-brand-mist font-semibold"><FiCheckCircle size={14} />{p.metric}</p>
              </article>
            )
          })}
        </div>

        <div data-reveal className="rounded-[1.6rem] border border-white/10 bg-ink-900/80 p-6 sm:p-9">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 pb-6 border-b border-white/10">
            <div>
              <p className="badge-dark mb-3">Evaluation pipeline</p>
              <h3 className="display-font text-2xl sm:text-3xl font-extrabold">How frontier benchmarks are <span className="serif-accent font-normal text-brand-mist">engineered</span></h3>
            </div>
            <div className="flex items-center gap-2" aria-hidden="true">
              {steps.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === activeStep ? 'w-10 bg-brand-mist' : 'w-4 bg-white/15'}`} />
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Benchmark lifecycle">
            {steps.map((s, i) => {
              const on = activeStep === i
              return (
                <button key={s.step} role="tab" aria-selected={on} onClick={() => setActiveStep(i)} className={`text-left p-5 rounded-2xl border transition-all duration-300 ${on ? 'bg-brand-mist text-ink-950 border-brand-mist shadow-ink' : 'bg-white/[0.03] border-white/10 text-white hover:border-white/25'}`}>
                  <span className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${on ? 'bg-ink-950 text-brand-mist' : 'bg-white/10 text-white/60'}`}>STEP {s.step}</span>
                    {on && <FiPlay size={12} className="animate-pulse" />}
                  </span>
                  <span className="block font-bold text-[15px] mb-1.5">{s.title}</span>
                  <span className={`block text-[13px] leading-relaxed ${on ? 'text-ink-900/70' : 'text-white/50'}`}>{s.detail}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-xs">
            <span className="text-white/60">Tooling — <strong className="text-white">Python 3.11 · Docker SDK · Pytest · Bash · cgroups · Git API</strong></span>
            <span className="text-brand-mist font-bold">◆ Deterministic verification guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  )
}
