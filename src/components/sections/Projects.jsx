import { FiExternalLink, FiGithub, FiLock } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const projects = [
  {
    id: 1,
    title: 'TerminalBench',
    description:
      'TerminalBench benchmark tasks designed to evaluate frontier LLMs on realistic software engineering challenges — terminal-based debugging, multi-step programming, and automated validation workflows.',
    tags: ['Python', 'Linux', 'Docker', 'Git', 'Bash', 'LLM Evaluation'],
    live: null,
    github: null,
    confidential: true,
    featured: true,
    badge: 'AI Evaluation',
    features: [
      'TerminalBench benchmark task design',
      'Reproducible Docker/Linux environments',
      'Deterministic verification & scoring',
      'AI coding agent failure analysis',
    ],
  },
  {
    id: 2,
    title: 'At Handshake',
    description:
      'Repository analysis and AI software engineering evaluation platform — designing realistic debugging and repository repair scenarios with comprehensive edge-case analysis for frontier coding agents.',
    tags: ['Python', 'Git', 'Docker', 'Repository Analysis', 'AI Benchmarking'],
    live: null,
    github: null,
    confidential: true,
    featured: true,
    badge: 'AI Evaluation',
    features: [
      'Complex repository structure analysis',
      'Debugging & repair scenario design',
      'Automated validation logic',
      'Iterative benchmark quality refinement',
    ],
  },
  {
    id: 3,
    title: 'Cabotto',
    description:
      'Production SaaS platform enabling creators to monetize content through exclusive subscriptions, live streaming, tips, and referrals — with real-time analytics, Stripe billing, and AWS S3 media storage.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Stripe', 'AWS S3'],
    live: 'https://cabotto.com/',
    github: 'https://github.com/devinpatel27',
    features: [
      'Real-time chat & live streaming',
      'Stripe subscriptions, tips & referrals',
      'Scheduled posts & advanced admin panel',
      'Interactive analytics with Chart.js',
    ],
  },
  {
    id: 4,
    title: 'AI CRM System',
    description:
      'Full-stack CRM platform automating lead management and customer engagement with Generative AI — OpenAI-powered lead scoring, personalized email generation, and a real-time Socket.io chatbot.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI API', 'Socket.io'],
    live: null,
    github: 'https://github.com/devinpatel27',
    featured: true,
    badge: 'AI Project',
    features: [
      'AI-powered lead scoring & management',
      'Automated personalized email generation',
      'Real-time context-aware chatbot',
      'Scalable MongoDB backend',
    ],
  },
  {
    id: 5,
    title: 'AI Customer Success Platform',
    description:
      'Enterprise AI-powered customer success platform with sentiment analysis, automated meeting summaries, KPI tracking, and workflow management — built for scalable enterprise usage.',
    tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenAI API'],
    live: null,
    github: 'https://github.com/devinpatel27',
    featured: true,
    badge: 'AI Project',
    features: [
      'LLM-generated meeting summaries & insights',
      'Sentiment analysis & KPI dashboards',
      'FastAPI microservices with Redis caching',
      'Secure auth & real-time updates',
    ],
  },
  {
    id: 6,
    title: 'Smart Analytics & Automation',
    description:
      'Real-time analytics and business automation platform managing customer interactions, reports, and workflow tracking with AI-driven reporting and role-based authentication.',
    tags: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    live: null,
    github: 'https://github.com/devinpatel27',
    features: [
      'Dynamic dashboards with Recharts',
      'FastAPI REST APIs with Redis caching',
      'Role-based authentication (JWT)',
      'AI-driven reporting & workflow tracking',
    ],
  },
  {
    id: 7,
    title: 'Mona Agri Impex',
    description:
      'Enterprise agricultural import/export management system with inventory tracking, order management, export documentation, and business analytics for global trading operations.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://www.monaagriimpex.com/',
    github: 'https://github.com/devinpatel27',
    features: ['Inventory & order management', 'Export documentation', 'Analytics reports', 'Multi-user workflows'],
  },
  {
    id: 8,
    title: 'get2net0',
    description:
      'Real-time digital networking platform with live data syncing, scalable Nest.js architecture, and responsive UI for optimized connectivity solutions.',
    tags: ['React.js', 'Nest.js', 'Socket.io', 'Node.js'],
    live: null,
    github: 'https://github.com/devinpatel27',
    features: ['Real-time networking', 'Scalable Nest.js architecture', 'Live data syncing', 'Responsive UI'],
  },
  {
    id: 9,
    title: 'Gopal Agri Export',
    description:
      'Agrochemical business platform with product catalogues, customer portal, order processing, export compliance tracking, and invoice generation.',
    tags: ['PHP', 'Laravel', 'MySQL'],
    live: 'https://gopalagriexport.in/',
    github: 'https://github.com/devinpatel27',
    features: ['Product catalog & customer portal', 'Export compliance tracking', 'Invoice generation', 'Order processing'],
  },
]

function hasLink(url) {
  return url && url !== '#'
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-white">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="My Work"
          title="Explore my "
          titleAccent="top creations"
          subtitle="AI evaluation benchmarks, production SaaS platforms, and enterprise AI-powered applications."
        />

        <div className="mt-14 space-y-10 md:space-y-16">
          {projects.map((project, i) => {
            const showLive = hasLink(project.live)
            const showGithub = hasLink(project.github)
            const reverse = i % 2 === 1
            const panelStyles = [
              { bg: '#0f766e', light: false },
              { bg: '#10211c', light: false },
              { bg: '#e7f5f3', light: true },
            ][i % 3]

            return (
              <article
                key={project.id}
                data-animate
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  reverse ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div
                  className="relative rounded-[1.5rem] sm:rounded-[2rem] min-h-[220px] sm:min-h-[280px] md:min-h-[320px] overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
                  style={{ backgroundColor: panelStyles.bg, color: panelStyles.light ? '#10211c' : '#ffffff' }}
                >
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {project.featured && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          panelStyles.light ? 'brand-bg' : 'bg-white/20 text-white'
                        }`}
                      >
                        {project.badge || 'Featured'}
                      </span>
                    )}
                    {project.confidential && (
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          panelStyles.light ? 'bg-white text-ink border border-black/10' : 'bg-black/25 text-white'
                        }`}
                      >
                        <FiLock size={10} /> Confidential
                      </span>
                    )}
                  </div>
                  <div className="relative z-10">
                    <p
                      className="text-sm uppercase tracking-[0.18em] mb-2"
                      style={{ opacity: 0.6 }}
                    >
                      Project {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="display-font text-3xl md:text-4xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div>
                  <h3 className="display-font text-2xl md:text-3xl font-bold text-ink mb-4 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted leading-relaxed mb-5">{project.description}</p>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-ink-soft">
                        <span className="text-brand font-bold">✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-mist text-ink-soft border border-black/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {showLive || showGithub ? (
                    <div className="flex flex-wrap gap-3">
                      {showLive && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-sm py-2.5 px-5"
                        >
                          <FiExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      {showGithub && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-sm py-2.5 px-5"
                        >
                          <FiGithub size={14} /> GitHub
                        </a>
                      )}
                    </div>
                  ) : project.confidential ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mist text-muted text-sm border border-black/5">
                      <FiLock size={14} />
                      Internal AI Evaluation Project
                    </div>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>

        <div data-animate className="text-center mt-14">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-brand-soft text-brand-deep font-medium">
            And many more 30+ projects delivered
          </div>
        </div>
      </div>
    </section>
  )
}
