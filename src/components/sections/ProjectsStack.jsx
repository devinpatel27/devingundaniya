import { useEffect, useRef, useState } from 'react'
import {
  FiArrowUpRight,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLock,
} from 'react-icons/fi'
import ProjectModal from '../ProjectModal'
import SectionHeader from '../SectionHeader'
import { getGsap } from '../../lib/gsap'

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
    categoryLabel: 'Frontier AI Evaluation',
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
    categoryLabel: 'AI Code Intelligence',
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
    categoryLabel: 'Full-Stack SaaS Platform',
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
    categoryLabel: 'AI CRM Platform',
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
    categoryLabel: 'Enterprise Microservices',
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
    categoryLabel: 'Data & Telemetry Engine',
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
    categoryLabel: 'International Trade ERP',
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
  const containerRef = useRef(null)

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const { gsap } = getGsap()
    const container = containerRef.current
    if (!container) return

    const cards = container.querySelectorAll('.project-overlay-card')

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index === 0) return

        // Animate overlay slide-up on scroll
        gsap.fromTo(
          card,
          {
            yPercent: 100,
            opacity: 0.9,
          },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 15%',
              scrub: true,
            },
          }
        )
      })
    }, container)

    return () => ctx.revert()
  }, [activeCategory])

  return (
    <section id="projects" ref={containerRef} className="section-padding relative overflow-hidden bg-white border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Featured Portfolio"
          title="Selected Projects & "
          titleAccent="System Architecture"
          subtitle="Scroll to explore each production SaaS platform and AI evaluation benchmark stacking and overlaying on screen."
        />

        {/* Category Filter Pills */}
        <div
          data-animate
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 mb-14 sm:mb-20 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none"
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

        {/* Pinned Sticky Stacking Deck */}
        <div className="relative max-w-5xl mx-auto space-y-16 sm:space-y-24 pb-20">
          {filteredProjects.map((project, idx) => {
            const hasLive = Boolean(project.live)
            const hasGithub = Boolean(project.github)

            return (
              <article
                key={project.id}
                style={{
                  top: '90px',
                  zIndex: 10 + idx,
                }}
                className="project-overlay-card sticky rounded-3xl p-7 sm:p-12 bg-white border border-slate-200/90 shadow-elevated transition-all duration-300 min-h-[480px] flex flex-col justify-between"
              >
                <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center flex-1">
                  {/* Left: Project Details & Deliverables */}
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand">
                        {project.categoryLabel}
                      </span>
                      {project.confidential && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                          <FiLock size={12} className="text-amber-700" /> Confidential NDA
                        </span>
                      )}
                      <span className="text-xs font-mono text-slate-400 ml-auto font-bold">
                        0{idx + 1} / 0{filteredProjects.length}
                      </span>
                    </div>

                    <h3 className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key features checklist */}
                    <div className="space-y-2 pt-2">
                      {project.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <FiCheck size={16} className="text-brand flex-shrink-0 mt-0.5 font-bold" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack chips */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-50 border border-slate-200 text-slate-700 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Deliverables Card & Actions */}
                  <div className="p-7 sm:p-9 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between h-full space-y-6">
                    <div>
                      <div className="text-[11px] font-mono uppercase text-brand tracking-widest mb-2 font-bold flex items-center gap-2">
                        <FiLayers size={14} /> Key Deliverable &amp; Architecture
                      </div>
                      <div className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {project.metrics || 'Production Full-Stack Architecture'}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-3.5 rounded-full bg-brand text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-brand-deep transition-all shadow-brand"
                      >
                        Deep-Dive Case Study <FiArrowUpRight size={16} />
                      </button>

                      <div className="flex items-center gap-2">
                        {hasLive && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-3 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-brand hover:border-brand flex items-center justify-center gap-1.5 transition-colors shadow-subtle"
                          >
                            <FiExternalLink size={14} /> Live Demo
                          </a>
                        )}
                        {hasGithub && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-3 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-950 flex items-center justify-center gap-1.5 transition-colors shadow-subtle"
                          >
                            <FiGithub size={14} /> GitHub Code
                          </a>
                        )}
                        {project.confidential && (
                          <div className="w-full py-3 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-500 text-center flex items-center justify-center gap-1.5">
                            <FiLock size={13} className="text-amber-600" /> Internal Codebase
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
