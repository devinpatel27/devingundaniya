import { useState } from 'react'
import { FiArrowUpRight, FiCheck, FiExternalLink, FiGithub, FiLock } from 'react-icons/fi'
import ProjectModal from '../ProjectModal'
import SectionHeader from '../SectionHeader'

const categories = [
  { id: 'all', label: 'All / 07' },
  { id: 'ai', label: 'AI Eval' },
  { id: 'saas', label: 'SaaS' },
  { id: 'enterprise', label: 'Enterprise' },
]

const projects = [
  {
    id: 1, title: 'TerminalBench Benchmark Suite', category: 'ai', categoryLabel: 'Frontier AI Evaluation',
    description: 'Realistic SWE benchmark scenarios to evaluate frontier coding agents — terminal debugging, multi-file repair and deterministic validation in hermetic Docker.',
    tags: ['Python 3.11', 'Linux', 'Docker', 'Pytest', 'LLM Eval'], live: null, github: null, confidential: true,
    metrics: '98.8% deterministic verifier reliability',
    features: ['Multi-step terminal debugging scenarios', 'Hermetic Linux & Docker isolation', 'Automated assertion & scoring matrices', 'Agent failure telemetry & root-cause logs'],
  },
  {
    id: 2, title: 'At Handshake — Repo Analysis Platform', category: 'ai', categoryLabel: 'AI Code Intelligence',
    description: 'Repository analysis & SWE evaluation platform — complex debugging, AST parsing and synthetic bug repair with deterministic verification.',
    tags: ['Python', 'Git API', 'Docker', 'Repo Analysis'], live: null, github: null, confidential: true,
    metrics: '50+ complex repository testbeds',
    features: ['Real-world repo structure extraction', 'Edge-case debugging & repair design', 'Zero-flakiness validation suites', 'Iterative grading refinement'],
  },
  {
    id: 3, title: 'Cabotto — Creator Monetization SaaS', category: 'saas', categoryLabel: 'Full-Stack SaaS',
    description: 'High-traffic creator platform — subscriptions, PPV live streaming, tips and referrals with Stripe billing and AWS S3 media.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3'], live: 'https://cabotto.com/', github: 'https://github.com/devinpatel27',
    metrics: 'Realtime WebSockets + Stripe billing',
    features: ['Realtime chat & low-latency streaming', 'Stripe recurring billing & payouts', 'Scheduled posts & creator analytics', 'Revenue dashboards'],
  },
  {
    id: 4, title: 'Generative AI CRM Intelligence', category: 'saas', categoryLabel: 'AI CRM Platform',
    description: 'Enterprise CRM automating lead management with LLMs — OpenAI lead scoring, email generator and realtime support chatbot.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI'], live: null, github: 'https://github.com/devinpatel27',
    metrics: '3.4× faster lead triage',
    features: ['Predictive AI lead scoring', 'Context-aware email drafting', 'Multi-agent support chatbot', 'Indexed MongoDB schema'],
  },
  {
    id: 5, title: 'AI Customer Success Platform', category: 'enterprise', categoryLabel: 'Enterprise Microservices',
    description: 'Meeting summarization, sentiment classification and KPI triggers via FastAPI microservices with Redis caching.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'], live: null, github: 'https://github.com/devinpatel27',
    metrics: 'Sub-80ms API response time',
    features: ['LLM insight extraction & actions', 'Sentiment & churn heatmaps', 'Async workers with Redis', 'JWT RBAC & encryption'],
  },
  {
    id: 6, title: 'Smart Analytics & Automation Engine', category: 'enterprise', categoryLabel: 'Data & Telemetry',
    description: 'Realtime analytics and workflow automation for multi-tenant interactions, reports and background jobs with RBAC.',
    tags: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker'], live: null, github: 'https://github.com/devinpatel27',
    metrics: '10k+ daily events ingested',
    features: ['Dynamic telemetry dashboards', 'High-throughput REST + Redis', 'RBAC & audit trails', 'Scheduled reporting'],
  },
  {
    id: 7, title: 'Mona Agri Impex Trade Portal', category: 'enterprise', categoryLabel: 'International Trade ERP',
    description: 'Agri import/export management — inventory sync, order management, customs docs and trading analytics.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB'], live: 'https://www.monaagriimpex.com/', github: 'https://github.com/devinpatel27',
    metrics: 'Production trade ERP',
    features: ['Inventory lifecycle tracking', 'Export docs & invoicing', 'Multi-currency reports', 'Branch permissions'],
  },
]

export default function ProjectsStack() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selected, setSelected] = useState(null)
  const [expanded, setExpanded] = useState(null)

  const filtered = activeCategory === 'all' ? projects : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="section-padding bg-white border-y border-ink-950/10 relative" aria-label="Selected projects">
      <div className="container-wide">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-end mb-10 sm:mb-14">
          <SectionHeader align="left" index="02" eyebrow="Selected work 2022 → 2026" title="Work that" serifAccent="shipped & scaled" />
          <div data-reveal className="lg:justify-self-end w-full lg:max-w-md">
            <p className="text-slate-500 text-[15px] leading-relaxed mb-5">Seven systems — AI benchmarks, SaaS platforms and enterprise APIs. Tap a row to expand, or open the deep-dive case study.</p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {categories.map((c) => (
                <button key={c.id} role="tab" aria-selected={activeCategory === c.id} onClick={() => setActiveCategory(c.id)} className={`tab-pill ${activeCategory === c.id ? 'tab-pill-active' : 'tab-pill-idle'}`}>{c.label}</button>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal className="rounded-[1.6rem] border border-ink-950/10 overflow-hidden bg-paper-soft/50">
          <div className="hidden md:grid grid-cols-[64px_1fr_220px_120px_56px] gap-4 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 border-b border-ink-950/10">
            <span>No.</span><span>Project</span><span>Deliverable</span><span>Stack</span><span className="text-right">Open</span>
          </div>
          {filtered.map((p, i) => {
            const isOpen = expanded === p.id
            return (
              <article key={p.id} className="project-row border-b border-ink-950/10 last:border-0">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : p.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left grid md:grid-cols-[64px_1fr_220px_120px_56px] gap-3 md:gap-4 items-center px-5 sm:px-7 py-5 sm:py-6"
                >
                  <span className="font-mono text-xs text-slate-400">/{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-deep flex items-center gap-2">
                      {p.categoryLabel}
                      {p.confidential && <span className="inline-flex items-center gap-1 text-amber-700"><FiLock size={11} /> NDA</span>}
                    </span>
                    <span className="project-title display-font block text-xl sm:text-2xl lg:text-[1.7rem] font-bold tracking-tight mt-1">{p.title}</span>
                    <span className="md:hidden block text-[13px] text-slate-500 mt-1">{p.metrics}</span>
                  </span>
                  <span className="hidden md:block text-[13px] font-semibold text-slate-700">{p.metrics}</span>
                  <span className="hidden md:flex flex-wrap gap-1">{p.tags.slice(0, 2).map((t) => <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white border border-ink-950/10 text-slate-600">{t}</span>)}</span>
                  <span className="hidden md:flex justify-end"><span className="project-arrow w-11 h-11 rounded-full border border-ink-950/15 flex items-center justify-center"><FiArrowUpRight size={18} /></span></span>
                  <span className="md:hidden font-mono text-[11px] text-slate-400">{isOpen ? '— Collapse' : '+ Expand'}</span>
                </button>

                <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-7 pb-7 grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
                      <div>
                        <p className="text-slate-600 text-[14.5px] leading-relaxed mb-4">{p.description}</p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {p.features.map((f) => (
                            <li key={f} className="flex items-start gap-2 text-[13px] text-slate-700"><FiCheck size={15} className="text-brand mt-0.5 shrink-0" />{f}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 mt-4">{p.tags.map((t) => <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white border border-ink-950/10 text-slate-600">{t}</span>)}</div>
                      </div>
                      <div className="rounded-2xl bg-ink-950 text-white p-6 flex flex-col justify-between gap-5 h-fit">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-mist mb-2">Key outcome</p>
                          <p className="display-font text-lg font-bold leading-snug">{p.metrics}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button type="button" onClick={() => setSelected(p)} className="w-full py-3 rounded-full bg-[#F6F4EE] text-ink-950 font-bold text-xs uppercase tracking-wider hover:bg-brand-mist transition-colors">Deep-dive case study</button>
                          <div className="flex gap-2">
                            {p.live && <a href={p.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex-1 py-2.5 rounded-full border border-white/15 text-center text-xs font-semibold hover:border-brand-mist hover:text-brand-mist transition-colors inline-flex items-center justify-center gap-1.5"><FiExternalLink size={13} /> Live</a>}
                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex-1 py-2.5 rounded-full border border-white/15 text-center text-xs font-semibold hover:border-brand-mist hover:text-brand-mist transition-colors inline-flex items-center justify-center gap-1.5"><FiGithub size={13} /> Code</a>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
