import { useState } from 'react'
import {
  FiCheckCircle,
  FiCpu,
  FiLayers,
  FiPlay,
  FiServer,
  FiShield,
  FiTerminal,
} from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const pillars = [
  {
    icon: FiTerminal,
    title: 'TerminalBench Task Architecture',
    description:
      'Designing complex multi-step terminal and software engineering tasks that evaluate whether frontier coding agents can debug, refactor, and solve real repos.',
    metrics: '50+ Synthetic Failure Scenarios',
    badge: 'Benchmark Design',
  },
  {
    icon: FiServer,
    title: 'Sandboxed Docker & Linux Testbeds',
    description:
      'Building isolated, deterministic container environments in Ubuntu 22.04 with pre-configured dependencies, simulated network conditions, and clean state rollbacks.',
    metrics: '100% Deterministic Reproducibility',
    badge: 'Infrastructure',
  },
  {
    icon: FiShield,
    title: 'Automated Scoring & Verification',
    description:
      'Writing strict automated unit tests, integration test suites, and AST verification scripts that prevent false positives and verify exact code behavior.',
    metrics: 'Zero-Tolerance Flakiness',
    badge: 'Verification',
  },
  {
    icon: FiCpu,
    title: 'Agent Failure Mode Telemetry',
    description:
      'Analyzing LLM coding agent failure modes — tool hallucination, context loss, infinite command loops, and git conflict mismanagement — to benchmark frontier models.',
    metrics: 'Deep Telemetry & Root Cause',
    badge: 'Analysis',
  },
]

const evalSteps = [
  {
    step: '01',
    title: 'Repo Ingestion & Bug Synthesis',
    detail: 'Inject subtle real-world regressions into active Python/Node.js codebases.',
  },
  {
    step: '02',
    title: 'Docker Sandbox Spin-up',
    detail: 'Boot deterministic container with isolated file-system & environment variables.',
  },
  {
    step: '03',
    title: 'Autonomous Agent Execution',
    detail: 'AI agent runs bash commands, reads files, modifies code, and tests iteratively.',
  },
  {
    step: '04',
    title: 'Verification Suite & Scoring',
    detail: 'Execute sealed evaluation tests to verify exact code correctness and compute pass rate.',
  },
]

export default function AiEvaluation() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="ai-eval" className="section-padding relative overflow-hidden bg-dark-900/60 border-y border-white/5">
      {/* Glow background accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Specialized Expertise"
          title="AI Evaluation &"
          titleAccent="LLM Benchmarking"
          subtitle="Designing deterministic, reproducible software engineering benchmarks to rigorously evaluate frontier AI coding agents across Linux, Docker, and Git workflows."
        />

        {/* 4 Core Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                data-animate
                className="glass-card p-6 flex flex-col justify-between group hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="display-font text-lg font-bold text-slate-100 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center gap-2">
                  <FiCheckCircle size={14} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-[11px] font-mono text-emerald-400 font-medium">
                    {pillar.metrics}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Interactive Benchmark Lifecycle Pipeline */}
        <div data-animate className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="badge-cyan mb-2">Evaluation Pipeline Architecture</span>
              <h3 className="display-font text-2xl sm:text-3xl font-bold text-slate-100">
                How Frontier LLM Benchmarks Are Engineered
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Click steps to preview:</span>
            </div>
          </div>

          {/* Interactive Steps Bar */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {evalSteps.map((s, idx) => {
              const isSelected = activeStep === idx
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 rounded-2xl transition-all duration-300 border ${
                    isSelected
                      ? 'bg-emerald-500/10 border-emerald-500/50 shadow-glow'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        isSelected ? 'bg-emerald-500 text-dark-950' : 'bg-white/10 text-slate-400'
                      }`}
                    >
                      Step {s.step}
                    </span>
                    {isSelected && <FiPlay size={12} className="text-emerald-400 animate-pulse" />}
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100 mb-1.5">{s.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.detail}</p>
                </button>
              )
            })}
          </div>

          {/* Code & Benchmark Specs Banner */}
          <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-dark-950/70 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>
                Benchmark Tooling: <strong className="text-emerald-400 font-semibold">Python 3.11 · Docker SDK · Pytest · Bash · Linux cgroups · Git API</strong>
              </span>
            </div>
            <div className="text-cyan-400 font-semibold flex items-center gap-1.5">
              <FiLayers size={14} /> Deterministic Verification Guaranteed
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
