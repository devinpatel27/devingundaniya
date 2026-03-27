import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import SectionHeader from '../SectionHeader'

const projects = [
    {
        id: 1,
        title: 'Cabotto',
        description: 'A full-stack social media and creator monetization platform enabling creators to monetize content through subscriptions, tips, and referrals while providing real-time chat and live streaming.',
        tags: ['React.js', 'Node.js', 'Nest.js', 'MongoDB', 'Socket.io', 'Stripe', 'AWS S3', 'ZEGOCLOUD'],
        emoji: '📱',
        gradient: 'from-yellow-500/20 to-orange-500/10',
        border: 'border-yellow-500/20',
        accent: '#f59e0b',
        live: 'https://cabotto.com/',
        github: 'https://github.com/devinpatel27',
        features: ['Real-time chat & Live streaming', 'Subscriptions & Tips (Stripe)', 'Scheduled posts', 'Multi-role admin panel'],
    },
    {
        id: 2,
        title: 'Mona Agri Impex',
        description: 'Enterprise-grade agricultural import/export management system with inventory tracking, order management, and business analytics for a global trading company.',
        tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
        emoji: '🌾',
        gradient: 'from-green-500/20 to-emerald-500/10',
        border: 'border-green-500/20',
        accent: '#10b981',
        live: 'https://www.monaagriimpex.com/',
        github: 'https://github.com/devinpatel27',
        features: ['Inventory management', 'Order tracking', 'Export documentation', 'Analytics reports'],
    },
    {
        id: 3,
        title: 'Gopal Agri Export',
        description: 'A comprehensive agrochemical business platform featuring product catalogues, customer management, order processing, and export compliance tracking.',
        tags: ['PHP', 'Laravel', 'MySQL'],
        emoji: '🌿',
        gradient: 'from-teal-500/20 to-cyan-500/10',
        border: 'border-teal-500/20',
        accent: '#14b8a6',
        live: 'https://gopalagriexport.in/',
        github: 'https://github.com/devinpatel27',
        features: ['Product catalog', 'Customer portal', 'Export compliance', 'Invoice generation'],
    },
    {
        id: 4,
        title: 'AI Customer Support Chatbot',
        description: 'An intelligent customer support chatbot powered by OpenAI GPT that handles real-time queries with context-aware responses, reducing support load by 70%.',
        tags: ['OpenAI API', 'Node.js', 'React.js', 'MongoDB', 'Socket.io'],
        emoji: '🤖',
        gradient: 'from-purple-500/20 to-violet-500/10',
        border: 'border-purple-500/20',
        accent: '#a855f7',
        live: '#',
        github: '#',
        features: ['Context-aware GPT responses', 'Real-time chat UI', 'Conversation history', 'Analytics & handoff'],
        featured: true,
        github: 'https://github.com/devinpatel27',
    },
    {
        id: 5,
        title: 'get2net0',
        description: 'A dynamic web application utilizing real-time integrations to deliver optimized digital networking and connectivity solutions.',
        tags: ['React.js', 'Nest.js', 'Socket.io', 'Node.js'],
        emoji: '🌐',
        gradient: 'from-blue-500/20 to-indigo-500/10',
        border: 'border-blue-500/20',
        accent: '#3b82f6',
        live: '#',
        github: 'https://github.com/devinpatel27',
        features: ['Real-time networking', 'Scalable Nest.js architecture', 'Live data syncing', 'Responsive UI'],
    },
    {
        id: 6,
        title: 'AI-powered CRM System',
        description: 'An AI-powered CRM that automates customer interactions and lead management using OpenAI APIs, featuring intelligent lead scoring and automated email generation.',
        tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI API'],
        emoji: '📈',
        gradient: 'from-indigo-500/20 to-blue-500/10',
        border: 'border-indigo-500/20',
        accent: '#6366f1',
        live: '#',
        github: 'https://github.com/devinpatel27',
        features: ['Automated lead management', 'Intelligent lead scoring', 'AI email generation', 'Chatbot-based support'],
        featured: true,
    },
]

function ProjectCard({ project, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`glass-card card-shine overflow-hidden flex flex-col h-full group transition-all duration-300 hover:-translate-y-2 border ${project.border}`}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 20px 60px ${project.accent}20`
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = ''
            }}
        >
            {/* Project Visual */}
            <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                {/* Decorative pattern */}
                <div className="absolute inset-0 grid-pattern opacity-30" />

                {/* Project emoji / icon */}
                <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="relative z-10 text-7xl"
                >
                    {project.emoji}
                </motion.div>

                {/* Featured badge */}
                {project.featured && (
                    <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                            <HiSparkles size={10} /> AI Project
                        </span>
                    </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.live !== '#' && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                        >
                            <FiExternalLink size={18} />
                        </a>
                    )}
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                        onClick={(e) => { if (project.github === '#') e.preventDefault() }}
                    >
                        <FiGithub size={18} />
                    </a>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gradient transition-all">{project.title}</h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Features */}
                <ul className="space-y-1.5 mb-5 flex-1">
                    {project.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-slate-300">
                            <span className="text-green-400">✓</span>
                            {feat}
                        </li>
                    ))}
                </ul>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-5 pt-4 border-t border-white/5">
                    {project.tags.map((tag) => (
                        <span key={tag} className="tech-badge">{tag}</span>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                    {project.live !== '#' && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm py-2 px-4 flex items-center gap-2 flex-1 justify-center"
                        >
                            <FiExternalLink size={14} /> Live Demo
                        </a>
                    )}
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => { if (project.github === '#') e.preventDefault() }}
                        className="btn-secondary text-sm py-2 px-4 flex items-center gap-2 flex-1 justify-center"
                    >
                        <FiGithub size={14} /> GitHub
                    </a>
                </div>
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
                    subtitle="A selection of real-world projects that showcase my expertise in full-stack development and AI integration."
                />

                <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} i={i} />
                    ))}
                </div>

                {/* More projects note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-400">
                        <HiSparkles className="text-yellow-400" />
                        <span className="font-medium">And many more 25+ projects I have worked on...</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
