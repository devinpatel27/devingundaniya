import { useState } from 'react'
import { FiArrowUpRight, FiCheck, FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const services = [
  { icon: FiCpu, title: 'AI Evaluation & LLM Benchmarks', desc: 'Hermetic SWE benchmarks and TerminalBench tasks for frontier coding agents.', feats: ['TerminalBench engineering', 'Docker sandbox isolation', 'Deterministic pytest suites', 'Failure-mode analysis'], tech: ['Python 3.11', 'Docker', 'Pytest'], hot: true },
  { icon: FiLayers, title: 'Full-Stack SaaS Engineering', desc: 'Multi-tenant SaaS with billing, live feeds and cloud storage — end to end.', feats: ['Multi-tenant auth', 'Stripe pipelines', 'Realtime chat & streaming', 'Admin dashboards'], tech: ['React', 'Node.js', 'Stripe'], hot: true },
  { icon: FiGlobe, title: 'Modern Web Apps & Portals', desc: 'Ultra-fast Next.js / React apps with considered motion and SEO.', feats: ['Lighthouse 95+', 'Mobile-first UX', 'SEO architecture', 'Accessible UI'], tech: ['Next.js', 'Tailwind', 'GSAP'] },
  { icon: FiDatabase, title: 'AI-Powered CRM Platforms', desc: 'CRM & workflow engines with LLMs for scoring, drafting and support.', feats: ['LLM lead scoring', 'Email generation', 'Support chatbot', 'RBAC & audits'], tech: ['React', 'FastAPI', 'OpenAI'] },
  { icon: FiCode, title: 'Scalable REST & Microservices', desc: 'High-throughput APIs with caching, queues and clean docs.', feats: ['REST + WebSockets', 'JWT security', 'Redis caching', 'OpenAPI docs'], tech: ['Node.js', 'FastAPI', 'Redis'] },
  { icon: FiLink, title: 'Enterprise ERP & Trade', desc: 'Inventory, customs and logistics management for global trade.', feats: ['Inventory sync', 'Export docs', 'Ledgers & invoices', 'Multi-user flows'], tech: ['React', 'Node.js', 'MongoDB'] },
]

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="section-padding bg-paper-soft" aria-label="Services">
      <div className="container-max">
        <SectionHeader index="07" eyebrow="Services & solutions" title="What I can" serifAccent="build for you" subtitle="From evaluating frontier models to architecting production SaaS — pick a lane or combine them." />
        <div data-reveal className="rounded-[1.6rem] border border-ink-950/10 bg-white overflow-hidden">
          {services.map((s, i) => {
            const Icon = s.icon
            const isOpen = open === i
            return (
              <div key={s.title} className={`border-b border-ink-950/10 last:border-0 ${isOpen ? 'bg-paper-soft/60' : ''}`}>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="w-full flex items-center gap-4 sm:gap-6 text-left px-5 sm:px-8 py-5 sm:py-6 group">
                  <span className="font-mono text-xs text-slate-400 w-8">0{i + 1}</span>
                  <span className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-ink-950 text-brand-mist' : 'bg-paper text-slate-700 group-hover:bg-ink-950 group-hover:text-brand-mist'}`}><Icon size={19} /></span>
                  <span className="flex-1 min-w-0">
                    <span className="display-font block text-lg sm:text-2xl font-bold tracking-tight truncate sm:whitespace-normal">{s.title}</span>
                    <span className="hidden sm:block text-[13px] text-slate-500 mt-0.5">{s.desc}</span>
                  </span>
                  {s.hot && <span className="hidden md:inline-flex badge-brand !text-[10px] !py-1">High demand</span>}
                  <span className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-ink-950 text-brand-mist border-ink-950 rotate-45' : 'border-ink-950/15 text-slate-600'}`}><FiArrowUpRight size={17} /></span>
                </button>
                <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-8 pb-7 sm:ml-[4.5rem] grid sm:grid-cols-2 gap-5">
                      <ul className="space-y-2">
                        {s.feats.map((f) => <li key={f} className="flex items-center gap-2 text-[13.5px] text-slate-700"><FiCheck size={15} className="text-brand shrink-0" />{f}</li>)}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 content-start">
                        {s.tech.map((t) => <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white border border-ink-950/10 text-slate-600">{t}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
