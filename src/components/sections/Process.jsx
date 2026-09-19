import { FiCheckCircle, FiCode, FiLayers, FiShield, FiZap } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const steps = [
  { n: '01', icon: FiLayers, title: 'Blueprint', sub: 'Architecture before code', desc: 'Requirements, normalized schemas, REST / GraphQL contracts and microservice boundaries.', points: ['Schema & indexing', 'API contracts', 'Auth & state modeling'] },
  { n: '02', icon: FiCode, title: 'Build', sub: 'Rapid full-stack engineering', desc: 'Iterative React 18, Next.js, Node and FastAPI — type-safe, modular, high-performance.', points: ['Reusable components', 'Async endpoints', 'Realtime layer'] },
  { n: '03', icon: FiShield, title: 'Verify', sub: 'Zero tolerance for flake', desc: 'Pytest & Jest in hermetic Docker — deterministic verifiers and benchmark scenarios.', points: ['Docker testbeds', 'Integration tests', 'Failure analysis'] },
  { n: '04', icon: FiZap, title: 'Ship', sub: 'CI/CD to production', desc: 'Dockerized builds, GitHub Actions pipelines, AWS / Vercel deploys and telemetry.', points: ['Containerization', 'Actions pipelines', 'Uptime telemetry'] },
]

export default function Process() {
  return (
    <section id="process" className="section-padding bg-ink-950 text-[#F6F4EE] relative overflow-hidden noise" aria-label="Engineering process">
      <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
      <div className="container-wide relative z-10">
        <SectionHeader dark index="06" eyebrow="Method — how I ship" title="Build, test," serifAccent="ship, repeat" subtitle="A disciplined four-phase lifecycle for scale, maintainability and deterministic quality." />

        <ol className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 list-none">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <li key={s.n} data-reveal className="group relative rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-7 overflow-hidden hover:border-brand-mist/50 hover:bg-white/[0.06] transition-all duration-300">
                <span className="display-font absolute -top-3 right-4 text-[5.5rem] font-extrabold text-white/[0.06] group-hover:text-brand-mist/15 transition-colors leading-none select-none" aria-hidden="true">{s.n}</span>
                <span className="w-12 h-12 rounded-2xl bg-brand-mist text-ink-950 flex items-center justify-center mb-6"><Icon size={21} /></span>
                <p className="font-mono text-[11px] tracking-[0.24em] text-brand-mist mb-1">PHASE {s.n}</p>
                <h3 className="display-font text-2xl font-extrabold mb-1">{s.title}</h3>
                <p className="font-mono text-xs text-white/45 mb-3">{s.sub}</p>
                <p className="text-white/60 text-[13.5px] leading-relaxed mb-6">{s.desc}</p>
                <ul className="pt-4 border-t border-white/10 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 font-mono text-xs text-white/70"><FiCheckCircle size={13} className="text-brand-mist shrink-0" />{p}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
