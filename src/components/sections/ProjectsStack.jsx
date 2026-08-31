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
  const [currentIndex, setCurrentIndex] = useState(0)
  const pinSectionRef = useRef(null)
  const cardRefs = useRef([])

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  // Reset cardRefs when filteredProjects change
  cardRefs.current = cardRefs.current.slice(0, filteredProjects.length)

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap()
    const pinSection = pinSectionRef.current
    if (!pinSection || filteredProjects.length <= 1) return

    const isMobile = window.innerWidth < 768

    // On mobile screens, use responsive CSS sticky stacking
    if (isMobile) return

    const totalCards = filteredProjects.length

    const ctx = gsap.context(() => {
      // Set initial positions
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        if (i === 0) {
          gsap.set(card, { yPercent: 0, opacity: 1, scale: 1 })
        } else {
          gsap.set(card, { yPercent: 120, opacity: 0, scale: 0.95 })
        }
      })

      // Create a master timeline pinned on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSection,
          pin: true,
          start: 'top top+=75',
          end: () => `+=${(totalCards - 1) * window.innerHeight * 0.85}`,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress
            const activeIdx = Math.min(
              totalCards - 1,
              Math.floor(progress * totalCards)
            )
            setCurrentIndex(activeIdx)
          },
        },
      })

      // Add stacking transitions
      for (let i = 1; i < totalCards; i++) {
        const prevCard = cardRefs.current[i - 1]
        const currCard = cardRefs.current[i]

        if (prevCard && currCard) {
          // Slide in next card and scale down previous
          tl.to(
            prevCard,
            {
              scale: 0.93,
              yPercent: -4,
              opacity: 0.4,
              duration: 1,
              ease: 'power2.inOut',
            },
            `step-${i}`
          ).to(
            currCard,
            {
              yPercent: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: 'power2.out',
            },
            `step-${i}`
          )
        }
      }
    }, pinSection)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [activeCategory, filteredProjects.length])

  return (
    <section
      id="projects"
      ref={pinSectionRef}
      className="section-padding relative overflow-hidden bg-white border-t border-slate-200/80 min-h-screen flex flex-col justify-center"
    >
      <div className="container-max relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-3 badge-brand">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Pinned Project Showcase
            </div>
            <h2 className="display-font text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Selected Work &amp; <span className="brand-text">Architecture</span>
            </h2>
          </div>

          {/* Active Card Counter & Progress Indicator */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {filteredProjects.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-8 bg-brand'
                      : idx < currentIndex
                      ? 'w-3 bg-brand/40'
                      : 'w-3 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              0{currentIndex + 1} / 0{filteredProjects.length}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          data-animate
          className="flex flex-nowrap sm:flex-wrap justify-start gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id)
                setCurrentIndex(0)
              }}
              className={`tab-pill ${activeCategory === cat.id ? 'tab-pill-active' : 'tab-pill-idle'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Desktop Pinned Deck / Mobile Stack Stage */}
        <div className="relative max-w-5xl mx-auto min-h-[520px] sm:min-h-[540px]">
          {filteredProjects.map((project, idx) => {
            const hasLive = Boolean(project.live)
            const hasGithub = Boolean(project.github)

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                style={{
                  zIndex: 10 + idx,
                }}
                className={`rounded-3xl p-7 sm:p-12 bg-white border border-slate-200/90 shadow-elevated transition-all duration-300 w-full md:absolute md:top-0 md:left-0 mb-8 md:mb-0 ${
                  idx === 0 ? 'relative' : ''
                }`}
              >
                <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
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
                        PROJECT #{String(idx + 1).padStart(2, '0')}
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
