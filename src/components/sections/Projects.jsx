import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiExternalLink, FiGithub, FiLock } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import SectionHeader from '../SectionHeader'

const projects = [
    {
        id: 1,
        title: 'TerminalBench',
        description: 'TerminalBench benchmark tasks designed to evaluate frontier LLMs on realistic software engineering challenges — terminal-based debugging, multi-step programming, and automated validation workflows.',
        tags: ['Python', 'Linux', 'Docker', 'Git', 'Bash', 'TerminalBench', 'LLM Evaluation'],
        emoji: '⚡',
        gradient: 'from-violet-500/20 to-purple-500/10',
        border: 'border-violet-500/20',
        accent: '#8b5cf6',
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
        description: 'Repository analysis and AI software engineering evaluation platform — designing realistic debugging and repository repair scenarios with comprehensive edge-case analysis for frontier coding agents.',
        tags: ['Python', 'Git', 'Docker', 'Repository Analysis', 'AI Benchmarking', 'Prompt Engineering'],
        emoji: '🪷',
        gradient: 'from-fuchsia-500/20 to-pink-500/10',
        border: 'border-fuchsia-500/20',
        accent: '#d946ef',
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
        description: 'Production SaaS platform enabling creators to monetize content through exclusive subscriptions, live streaming, tips, and referrals — with real-time analytics, Stripe billing, and AWS S3 media storage.',
        tags: ['React.js', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Socket.io', 'Stripe', 'AWS S3', 'Chart.js'],
        emoji: '📱',
        gradient: 'from-yellow-500/20 to-orange-500/10',
        border: 'border-yellow-500/20',
        accent: '#f59e0b',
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
        description: 'Full-stack CRM platform automating lead management and customer engagement with Generative AI — OpenAI-powered lead scoring, personalized email generation, and a real-time Socket.io chatbot.',
        tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API', 'Socket.io', 'TailwindCSS'],
        emoji: '📈',
        gradient: 'from-indigo-500/20 to-blue-500/10',
        border: 'border-indigo-500/20',
        accent: '#6366f1',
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
        description: 'Enterprise AI-powered customer success platform with sentiment analysis, automated meeting summaries, KPI tracking, and workflow management — built for scalable enterprise usage.',
        tags: ['Next.js', 'React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenAI API', 'Chart.js'],
        emoji: '🎯',
        gradient: 'from-cyan-500/20 to-blue-500/10',
        border: 'border-cyan-500/20',
        accent: '#06b6d4',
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
        description: 'Real-time analytics and business automation platform managing customer interactions, reports, and workflow tracking with AI-driven reporting and role-based authentication.',
        tags: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Recharts', 'JWT', 'TailwindCSS'],
        emoji: '📊',
        gradient: 'from-emerald-500/20 to-teal-500/10',
        border: 'border-emerald-500/20',
        accent: '#10b981',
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
        description: 'Enterprise agricultural import/export management system with inventory tracking, order management, export documentation, and business analytics for global trading operations.',
        tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
        emoji: '🌾',
        gradient: 'from-green-500/20 to-emerald-500/10',
        border: 'border-green-500/20',
        accent: '#10b981',
        live: 'https://www.monaagriimpex.com/',
        github: 'https://github.com/devinpatel27',
        features: ['Inventory & order management', 'Export documentation', 'Analytics reports', 'Multi-user workflows'],
    },
    {
        id: 8,
        title: 'get2net0',
        description: 'Real-time digital networking platform with live data syncing, scalable Nest.js architecture, and responsive UI for optimized connectivity solutions.',
        tags: ['React.js', 'Nest.js', 'Socket.io', 'Node.js'],
        emoji: '🌐',
        gradient: 'from-blue-500/20 to-indigo-500/10',
        border: 'border-blue-500/20',
        accent: '#3b82f6',
        live: null,
        github: 'https://github.com/devinpatel27',
        features: ['Real-time networking', 'Scalable Nest.js architecture', 'Live data syncing', 'Responsive UI'],
    },
    {
        id: 9,
        title: 'Gopal Agri Export',
        description: 'Agrochemical business platform with product catalogues, customer portal, order processing, export compliance tracking, and invoice generation.',
        tags: ['PHP', 'Laravel', 'MySQL'],
        emoji: '🌿',
        gradient: 'from-teal-500/20 to-cyan-500/10',
        border: 'border-teal-500/20',
        accent: '#14b8a6',
        live: 'https://gopalagriexport.in/',
        github: 'https://github.com/devinpatel27',
        features: ['Product catalog & customer portal', 'Export compliance tracking', 'Invoice generation', 'Order processing'],
    },
]

function hasLink(url) {
    return url && url !== '#'
}

function ProjectCard({ project, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })
    const showLive = hasLink(project.live)
    const showGithub = hasLink(project.github)
    const showButtons = showLive || showGithub

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`glass-card card-shine overflow-hidden flex flex-col h-full group transition-all duration-300 hover:-translate-y-2 border ${project.border}`}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 20px 60px ${project.accent}20`
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = ''
            }}
        >
            <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 grid-pattern opacity-30" />

                <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="relative z-10 text-7xl"
                >
                    {project.emoji}
                </motion.div>

                {project.featured && (
                    <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                            <HiSparkles size={10} /> {project.badge || 'AI Project'}
                        </span>
                    </div>
                )}

                {project.confidential && (
                    <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-black/40 backdrop-blur-sm text-slate-300 border border-white/10">
                            <FiLock size={10} /> Confidential
                        </span>
                    </div>
                )}

                {showButtons && (
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        {showLive && (
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View live demo of ${project.title}`}
                                className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500/50"
                            >
                                <FiExternalLink size={18} />
                            </a>
                        )}
                        {showGithub && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} on GitHub`}
                                className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500/50"
                            >
                                <FiGithub size={18} />
                            </a>
                        )}
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gradient transition-all">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

                <ul className="space-y-1.5 mb-5 flex-1">
                    {project.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-slate-300">
                            <span className="text-green-400">✓</span>
                            {feat}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5 pt-4 border-t border-white/5">
                    {project.tags.map((tag) => (
                        <span key={tag} className="tech-badge">{tag}</span>
                    ))}
                </div>

                {showButtons ? (
                    <div className="flex gap-3">
                        {showLive && (
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary text-sm py-2 px-4 flex items-center gap-2 flex-1 justify-center focus-visible:ring-2 focus-visible:ring-blue-500/50"
                            >
                                <FiExternalLink size={14} /> Live Demo
                            </a>
                        )}
                        {showGithub && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary text-sm py-2 px-4 flex items-center gap-2 flex-1 justify-center focus-visible:ring-2 focus-visible:ring-blue-500/50"
                            >
                                <FiGithub size={14} /> GitHub
                            </a>
                        )}
                    </div>
                ) : project.confidential ? (
                    <div className="text-center py-2 px-4 rounded-xl bg-white/5 border border-white/10 text-slate-400 text-sm flex items-center justify-center gap-2">
                        <FiLock size={14} />
                        Internal AI Evaluation Project
                    </div>
                ) : null}
            </div>
        </motion.div>
    )
}

export default function Projects() {
    return (
        <section id="projects" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #020617 100%)' }}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="My Work"
                    title="Featured "
                    titleAccent="Projects"
                    subtitle="AI evaluation benchmarks, production SaaS platforms, and enterprise AI-powered applications — from TerminalBench tasks to full-stack deployments."
                />

                <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} i={i} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-400">
                        <HiSparkles className="text-yellow-400" />
                        <span className="font-medium">And many more 30+ projects I have worked on...</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
