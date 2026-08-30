import { useState } from 'react'
import {
  FiArrowUpRight,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiLock,
} from 'react-icons/fi'
import ProjectModal from '../ProjectModal'
import SectionHeader from '../SectionHeader'

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI Evaluation & LLM' },
  { id: 'saas', label: 'Full-Stack SaaS' },
  { id: 'enterprise', label: 'Enterprise & APIs' },
]

const projects = [
  {
    id: 1,
    title: 'TerminalBench Benchmark Suite',
    category: 'ai',
    description:
      'Engineered realistic software engineering benchmark scenarios to evaluate frontier coding agents — terminal debugging, multi-file code repair, and deterministic test validation in hermetic Docker environments.',
    tags: ['Python 3.11', 'Linux', 'Docker', 'Git', 'Pytest', 'LLM Evaluation'],
    live: null,
    github: null,
    confidential: true,
    featured: true,
    badge: 'Frontier AI Eval',
    metrics: '98.8% Deterministic Verifier Reliability',
    features: [
      'Multi-step terminal debugging scenarios',
      'Hermetic Linux & Docker container isolation',
      'Automated test assertion & scoring matrices',
      'AI coding agent failure telemetry & root-cause logging',
    ],
  },
  {
    id: 2,
    title: 'At Handshake - Repository Analysis Platform',
    category: 'ai',
    description:
      'Repository analysis & AI software engineering evaluation platform — crafting complex repository debugging, AST parsing, and synthetic bug repair tasks with deterministic verification.',
    tags: ['Python', 'Git API', 'Docker', 'Repository Analysis', 'AI Benchmarking'],
    live: null,
    github: null,
    confidential: true,
    featured: true,
    badge: 'AI Evaluation',
    metrics: '50+ Complex Repository Testbeds',
    features: [
      'Real-world repository structure extraction',
      'Edge-case debugging & repair scenario design',
      'Automated zero-flakiness validation suites',
      'Iterative benchmark quality & grading refinement',
    ],
  },
  {
    id: 3,
    title: 'Cabotto - Creator Monetization SaaS',
    category: 'saas',
    description:
      'High-traffic SaaS platform empowering creators to monetize content via subscriptions, pay-per-view live streaming, tips, and referral programs — featuring Stripe billing and AWS S3 storage.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Stripe API', 'AWS S3'],
    live: 'https://cabotto.com/',
    github: 'https://github.com/devinpatel27',
    featured: true,
    badge: 'Production SaaS',
    metrics: 'Real-time WebSockets & Stripe Billing',
    features: [
      'Real-time chat & low-latency live streaming',
      'Stripe tiered recurring subscriptions & instant payouts',
      'Automated scheduled posts & granular creator analytics',
      'Interactive Chart.js revenue & audience dashboards',
    ],
  },
  {
    id: 4,
    title: 'Generative AI CRM Intelligence Platform',
    category: 'saas',
    description:
      'Full-stack enterprise CRM automating lead management and customer engagement with LLMs — automated OpenAI lead scoring, personalized email campaign generator, and real-time support chatbot.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI API', 'Socket.io', 'Tailwind'],
    live: null,
    github: 'https://github.com/devinpatel27',
    featured: true,
    badge: 'AI Product',
    metrics: '3.4x Faster Lead Triage',
    features: [
      'Predictive AI lead scoring & pipeline automation',
      'One-click context-aware personalized email drafting',
      'Real-time multi-agent customer support chatbot',
      'Scalable MongoDB schema with automated indexing',
    ],
  },
  {
    id: 5,
    title: 'AI Customer Success & Intelligence Platform',
    category: 'enterprise',
    description:
      'Enterprise platform with meeting transcript summarization, sentiment classification, KPI tracking, and automated workflow triggers powered by FastAPI microservices and Redis caching.',
    tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenAI API'],
    live: null,
    github: 'https://github.com/devinpatel27',
    featured: false,
    badge: 'Enterprise AI',
    metrics: 'Sub-80ms API Response Time',
    features: [
      'LLM meeting insight extraction & action item generator',
      'Real-time customer sentiment & churn risk heatmaps',
      'FastAPI async worker microservices with Redis queuing',
      'Role-based JWT authentication & encrypted data layer',
    ],
  },
  {
    id: 6,
    title: 'Smart Analytics & Business Automation Engine',
    category: 'enterprise',
    description:
      'Real-time analytics engine and workflow automation platform managing multi-tenant customer interactions, custom reports, and automated background jobs with role-based access.',
    tags: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    live: null,
    github: 'https://github.com/devinpatel27',
    featured: false,
    badge: 'Data Platform',
    metrics: '10k+ Daily Event Ingestion',
    features: [
      'Interactive dynamic telemetry dashboards with Recharts',
      'High-throughput FastAPI REST endpoints with Redis',
      'Granular RBAC security & audit log trails',
      'Automated background reporting & scheduled emails',
    ],
  },
  {
    id: 7,
    title: 'Mona Agri Impex Global Trade Portal',
    category: 'enterprise',
    description:
      'Enterprise international agricultural import/export management platform with inventory synchronization, order management, export customs documentation, and trading analytics.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind'],
    live: 'https://www.monaagriimpex.com/',
    github: 'https://github.com/devinpatel27',
    features: [
      'Comprehensive inventory lifecycle & order tracking',
      'Automated export document generation & invoice workflows',
      'Multi-currency financial reports and sales metrics',
      'Multi-branch permissions and role management',
    ],
  },
]

export default function ProjectsStack() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-dark-900/60 border-t border-white/5">
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[350px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Awwwards Stacking Showcase"
          title="Featured Projects & "
          titleAccent="System Architecture"
          subtitle="Scroll down to explore each production system and AI evaluation benchmark stacked in view."
        />

        {/* Category Tabs */}
        <div
          data-animate
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 mb-16 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`tab-pill ${activeCategory === cat.id ? 'tab-pill-active' : 'tab-pill-idle'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative max-w-5xl mx-auto space-y-8 sm:space-y-12 pb-16">
          {filteredProjects.map((project, idx) => {
            const hasLive = Boolean(project.live)
            const hasGithub = Boolean(project.github)

            return (
              <article
                key={project.id}
                style={{
                  top: `calc(90px + ${idx * 16}px)`,
                  zIndex: 10 + idx,
                }}
                className="sticky rounded-3xl p-6 sm:p-10 glass-panel border border-white/15 shadow-2xl transition-all duration-300 backdrop-blur-2xl"
              >
                <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
                  {/* Left Column: Details */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {project.badge && (
                        <span className="badge-emerald text-xs">
                          {project.badge}
                        </span>
                      )}
                      {project.confidential && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                          <FiLock size={12} className="text-amber-400" /> Confidential NDA
                        </span>
                      )}
                      <span className="text-xs font-mono text-slate-400 ml-auto font-bold">
                        PROJECT #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Key features bullets */}
                    <div className="space-y-2 mb-6">
                      {project.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <FiCheck size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 border border-white/5 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Interactive Card Widget & Actions */}
                  <div className="p-6 sm:p-8 rounded-2xl bg-dark-950/70 border border-white/10 flex flex-col justify-between h-full space-y-6">
                    <div>
                      <div className="text-[11px] font-mono uppercase text-emerald-400 tracking-wider mb-2 font-semibold">
                        Architecture & Deliverables
                      </div>
                      <div className="text-sm font-semibold text-slate-200">
                        {project.metrics || 'Production Full-Stack Architecture'}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-3 rounded-xl bg-emerald-500 text-dark-950 font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors shadow-glow"
                      >
                        Deep-Dive Case Study <FiArrowUpRight size={16} />
                      </button>

                      <div className="flex items-center gap-2">
                        {hasLive && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 hover:text-emerald-400 hover:border-emerald-500/40 flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <FiExternalLink size={14} /> Live Demo
                          </a>
                        )}
                        {hasGithub && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <FiGithub size={14} /> GitHub
                          </a>
                        )}
                        {project.confidential && (
                          <div className="w-full py-2.5 rounded-xl bg-white/5 border border-white/5 text-[11px] font-mono text-slate-400 text-center flex items-center justify-center gap-1.5">
                            <FiLock size={12} className="text-amber-400" /> Internal Codebase
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Case Study Deep Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
