import {
  FiCheckCircle,
  FiCode,
  FiLayers,
  FiShield,
  FiZap,
} from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const steps = [
  {
    step: '01',
    title: 'Architecture & System Blueprint',
    subtitle: 'Laying robust foundations before writing code',
    description:
      'Analyzing requirements, designing normalized MongoDB / PostgreSQL schemas, defining REST / GraphQL contracts, and drafting clean microservice boundaries.',
    icon: FiLayers,
    bullets: ['Database Schema & Indexing', 'API Contract Specification', 'State & Auth Flow Modeling'],
  },
  {
    step: '02',
    title: 'Rapid Full-Stack Engineering',
    subtitle: 'Building responsive frontends & high-throughput backends',
    description:
      'Iterative implementation using React 18, Next.js, Node.js, and FastAPI. Writing type-safe, modular, and maintainable code with high performance.',
    icon: FiCode,
    bullets: ['Reusable Component Architecture', 'Optimized Async Endpoints', 'Real-time WebSocket Layer'],
  },
  {
    step: '03',
    title: 'Deterministic Testing & AI Eval',
    subtitle: 'Zero-tolerance for flakiness or regressions',
    description:
      'Executing comprehensive test suites with Pytest and Jest in hermetic Docker containers. Crafting deterministic verifiers and benchmark scenarios.',
    icon: FiShield,
    bullets: ['Hermetic Docker Testbeds', 'Automated Integration Tests', 'AI Failure Mode Analysis'],
  },
  {
    step: '04',
    title: 'CI/CD, Cloud & Deployment',
    subtitle: 'Shipping to production with automated pipelines',
    description:
      'Containerizing with Docker, setting up automated GitHub Actions CI/CD workflows, deploying to AWS / Vercel, and configuring telemetry monitoring.',
    icon: FiZap,
    bullets: ['Docker Containerization', 'Automated GitHub Actions', 'Uptime & Error Telemetry'],
  },
]

export default function Process() {
  return (
    <section id="process" className="section-padding relative overflow-hidden bg-white border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Engineering Methodology"
          title="How I Build, Test & "
          titleAccent="Ship Systems"
          subtitle="A disciplined 4-stage engineering lifecycle designed for scale, maintainability, and deterministic quality."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.step}
                data-animate
                className="surface-card p-6 sm:p-7 flex flex-col justify-between"
              >
                {/* Step Number Top Badge */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      PHASE {s.step}
                    </span>
                  </div>

                  <h3 className="display-font text-xl font-bold text-slate-900 mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-brand text-xs font-mono mb-3 font-semibold">
                    {s.subtitle}
                  </p>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                    {s.description}
                  </p>
                </div>

                {/* Bullets */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {s.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-xs text-slate-700 font-mono">
                      <FiCheckCircle size={13} className="text-brand flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
