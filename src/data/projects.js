// Shared project catalogue (Work index, project modal, and Stack → "used in" highlighting).
// Content carried over unchanged from the previous ProjectsStack / Projects / AppShowcase files.

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI Evaluation' },
  { id: 'saas', label: 'SaaS' },
  { id: 'enterprise', label: 'Enterprise' },
]

export const categoryName = (id) => categories.find((c) => c.id === id)?.label ?? id

export const projects = [
  {
    id: 'terminalbench', title: 'TerminalBench Benchmark Suite', category: 'ai', categoryLabel: 'Frontier AI Evaluation',
    description: 'Realistic SWE benchmark scenarios to evaluate frontier coding agents — terminal debugging, multi-file repair and deterministic validation in hermetic Docker.',
    tags: ['Python 3.11', 'Linux', 'Docker', 'Pytest', 'LLM Eval'], live: null, github: null, confidential: true,
    metrics: '98.8% deterministic verifier reliability',
    features: ['Multi-step terminal debugging scenarios', 'Hermetic Linux & Docker isolation', 'Automated assertion & scoring matrices', 'Agent failure telemetry & root-cause logs'],
  },
  {
    id: 'handshake', title: 'At Handshake — Repo Analysis Platform', category: 'ai', categoryLabel: 'AI Code Intelligence',
    description: 'Repository analysis & SWE evaluation platform — complex debugging, AST parsing and synthetic bug repair with deterministic verification.',
    tags: ['Python', 'Git API', 'Docker', 'Repo Analysis'], live: null, github: null, confidential: true,
    metrics: '50+ complex repository testbeds',
    features: ['Real-world repo structure extraction', 'Edge-case debugging & repair design', 'Zero-flakiness validation suites', 'Iterative grading refinement'],
  },
  {
    id: 'cabotto', title: 'Cabotto — Creator Monetization SaaS', category: 'saas', categoryLabel: 'Full-Stack SaaS',
    description: 'High-traffic creator platform — subscriptions, PPV live streaming, tips and referrals with Stripe billing and AWS S3 media.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3'], live: 'https://cabotto.com/', github: 'https://github.com/devinpatel27',
    metrics: 'Realtime WebSockets + Stripe billing', image: '/projects/cabotto-platform.webp',
    features: ['Realtime chat & low-latency streaming', 'Stripe recurring billing & payouts', 'Scheduled posts & creator analytics', 'Revenue dashboards'],
  },
  {
    id: 'get2net0', title: 'get2net0 — Climate Community Platform', category: 'saas', categoryLabel: 'Community Platform',
    description: 'A social experience centred on climate action. Discover communities, share ideas, and find people working toward the same future — with real-time networking.',
    tags: ['React', 'Nest.js', 'Socket.io', 'Node.js', 'PostgreSQL'], live: null, github: 'https://github.com/devinpatel27',
    metrics: 'Real-time social networking', image: '/projects/get2net0-platform.webp',
    features: ['Community discovery', 'Social feeds & conversations', 'Climate-focused collaboration', 'Real-time networking'],
  },
  {
    id: 'crm', title: 'Generative AI CRM Intelligence', category: 'saas', categoryLabel: 'AI CRM Platform',
    description: 'Enterprise CRM automating lead management with LLMs — OpenAI lead scoring, email generator and realtime support chatbot.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI'], live: null, github: 'https://github.com/devinpatel27',
    metrics: '3.4× faster lead triage',
    features: ['Predictive AI lead scoring', 'Context-aware email drafting', 'Multi-agent support chatbot', 'Indexed MongoDB schema'],
  },
  {
    id: 'customer-success', title: 'AI Customer Success Platform', category: 'enterprise', categoryLabel: 'Enterprise Microservices',
    description: 'Meeting summarization, sentiment classification and KPI triggers via FastAPI microservices with Redis caching.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'], live: null, github: 'https://github.com/devinpatel27',
    metrics: 'Sub-80ms API response time',
    features: ['LLM insight extraction & actions', 'Sentiment & churn heatmaps', 'Async workers with Redis', 'JWT RBAC & encryption'],
  },
  {
    id: 'analytics', title: 'Smart Analytics & Automation Engine', category: 'enterprise', categoryLabel: 'Data & Telemetry',
    description: 'Realtime analytics and workflow automation for multi-tenant interactions, reports and background jobs with RBAC.',
    tags: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker'], live: null, github: 'https://github.com/devinpatel27',
    metrics: '10k+ daily events ingested',
    features: ['Dynamic telemetry dashboards', 'High-throughput REST + Redis', 'RBAC & audit trails', 'Scheduled reporting'],
  },
  {
    id: 'mona', title: 'Mona Agri Impex Trade Portal', category: 'enterprise', categoryLabel: 'International Trade ERP',
    description: 'Agri import/export management — inventory sync, order management, customs docs and trading analytics.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB'], live: 'https://www.monaagriimpex.com/', github: 'https://github.com/devinpatel27',
    metrics: 'Production trade ERP',
    features: ['Inventory lifecycle tracking', 'Export docs & invoicing', 'Multi-currency reports', 'Branch permissions'],
  },
  {
    id: 'gopal', title: 'Gopal Agri Export Business Portal', category: 'enterprise', categoryLabel: 'Business Portal',
    description: 'Agrochemical and agricultural business platform with dynamic product catalogs, customer self-service portal, export compliance tracking, and automated invoicing.',
    tags: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'], live: 'https://gopalagriexport.in/', github: 'https://github.com/devinpatel27',
    metrics: 'Live business portal',
    features: ['Interactive product catalog & customer portal', 'Export compliance verification workflows', 'Automated PDF invoice generation & billing ledger', 'Order fulfillment status notifications'],
  },
]

/** Featured product banners (artwork lives in sections/showcaseArt.jsx) mapped to their case study. */
export const featuredProjectFor = { cabotto: 'cabotto', get2net0: 'get2net0', crm: 'crm', analytics: 'analytics' }

/** Normalise a tech name so "React", "React.js" and "react" match across sections. */
export const techKey = (name) => name.toLowerCase().replace(/\.js$/, '').replace(/\s+3(\.\d+)?$/, '').replace(/[^a-z0-9]/g, '')

/** Projects whose tags include the given tech (used by the Stack chapter). */
export const projectsUsing = (tech) => projects.filter((p) => p.tags.some((t) => techKey(t) === techKey(tech)))
