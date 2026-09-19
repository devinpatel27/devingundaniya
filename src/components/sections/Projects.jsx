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
      'Engineered realistic software engineering benchmark scenarios to evaluate frontier coding agents — terminal debugging, multi-file code repair, and deterministic test validation in isolated Docker environments.',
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
  {
    id: 8,
    title: 'get2net0 Real-Time Networking System',
    category: 'enterprise',
    description:
      'Real-time digital networking platform with live data syncing, scalable Nest.js microservice architecture, and responsive user interfaces for modern connectivity.',
    tags: ['React.js', 'Nest.js', 'Socket.io', 'Node.js', 'PostgreSQL'],
    live: null,
    github: 'https://github.com/devinpatel27',
    features: [
      'Real-time bidirectional event syncing with Socket.io',
      'Modular Nest.js architecture with dependency injection',
      'High-concurrency data persistence layer',
      'Mobile-first responsive interface design',
    ],
  },
  {
    id: 9,
    title: 'Gopal Agri Export Business Portal',
    category: 'enterprise',
    description:
      'Agrochemical and agricultural business platform with dynamic product catalogs, customer self-service portal, export compliance tracking, and automated invoicing.',
    tags: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    live: 'https://gopalagriexport.in/',
    github: 'https://github.com/devinpatel27',
    features: [
      'Interactive product catalog & customer portal',
      'Export compliance verification workflows',
      'Automated PDF invoice generation & billing ledger',
      'Order fulfillment status notifications',
    ],
  },
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-dark-950/80">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Featured Portfolio"
          title="Engineered "
          titleAccent="Work & Systems"
          subtitle="A curated showcase of frontier AI evaluation benchmarks, production full-stack SaaS platforms, and enterprise web solutions."
        />

        {/* Category Tabs */}
        <div
          data-animate
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 mb-12 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none"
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

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProjects.map((project) => {
            const hasLive = Boolean(project.live)
            const hasGithub = Boolean(project.github)

            return (
              <article
                key={project.id}
                data-animate
                className="glass-card p-6 sm:p-7 flex flex-col justify-between group hover:border-emerald-500/40 relative overflow-hidden"
              >
                {/* Top Card Header */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      {project.badge && (
                        <span className="badge-emerald text-xs !py-1">
                          {project.badge}
                        </span>
                      )}
                      {project.confidential && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                          <FiLock size={11} className="text-amber-400" /> Confidential
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-slate-400 font-semibold">
                      #{String(project.id).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="display-font text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlight bullets */}
                  <ul className="space-y-2 mb-6">
                    {project.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                        <FiCheck size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Card Footer: Tags & Action Buttons */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-white/5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-slate-300 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 rounded-md text-[11px] font-mono text-slate-400">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 py-1"
                    >
                      Case Study <FiArrowUpRight size={14} />
                    </button>

                    <div className="flex items-center gap-2">
                      {hasLive && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-dark-950 transition-colors"
                          title="Live Demo"
                          aria-label="Live demo link"
                        >
                          <FiExternalLink size={14} />
                        </a>
                      )}
                      {hasGithub && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                          title="GitHub Code"
                          aria-label="GitHub code repository"
                        >
                          <FiGithub size={14} />
                        </a>
                      )}
                      {project.confidential && (
                        <span
                          className="text-[11px] font-mono text-slate-400 flex items-center gap-1"
                          title="Under NDA"
                        >
                          <FiLock size={12} /> NDA
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <div data-animate className="text-center mt-14">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-panel border border-emerald-500/30 text-slate-200 text-xs sm:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Delivered over 30+ production systems, SaaS platforms, and AI evaluations
          </div>
        </div>
      </div>

      {/* Project Deep Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
