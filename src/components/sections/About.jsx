import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBriefcase, FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import SectionHeader from '../SectionHeader'

const highlights = [
    {
        icon: FiBriefcase,
        label: '4+ Years Experience',
        description: 'Full-stack development across diverse industries',
        color: 'from-blue-500 to-blue-600',
        glow: 'rgba(59, 130, 246, 0.15)',
    },
    {
        icon: FiCode,
        label: 'MERN Stack Expert',
        description: 'React.js, Next.js, Node.js, MongoDB & more',
        color: 'from-purple-500 to-purple-600',
        glow: 'rgba(168, 85, 247, 0.15)',
    },
    {
        icon: FiCpu,
        label: 'AI Evaluation Engineering',
        description: 'TerminalBench, coding agent eval & repository repair tasks',
        color: 'from-cyan-500 to-blue-500',
        glow: 'rgba(6, 182, 212, 0.15)',
    },
    {
        icon: FiTrendingUp,
        label: 'Scalable & Fast',
        description: 'Performance-first, SEO-friendly applications',
        color: 'from-green-500 to-emerald-600',
        glow: 'rgba(16, 185, 129, 0.15)',
    },
]

const technologies = ['React.js', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Docker', 'Linux', 'OpenAI API', 'TypeScript', 'Tailwind CSS']

function HighlightCard({ item, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })
    const Icon = item.icon

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass-card glass-card-hover card-shine p-6"
            style={{ '--glow-color': item.glow }}
        >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="text-white" size={22} />
            </div>
            <h3 className="font-bold text-white text-lg mb-2">{item.label}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
        </motion.div>
    )
}

export default function About() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="about" className="section-padding bg-[#020617] relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="About Me"
                    title="Software Engineer,"
                    titleAccent=" AI Evaluation Engineer"
                    subtitle="4+ years specializing in Full Stack Development and AI Evaluation Engineering — building scalable SaaS platforms and validating frontier LLMs."
                />

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-16">
                    {/* Left: Text Content */}
                    <div ref={ref}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                        >
                            {/* AI Badge */}
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">
                                <HiSparkles />
                                AI-Powered Development
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
                                I craft digital experiences that are{' '}
                                <span className="text-gradient">fast, intelligent</span>
                                {' '}and{' '}
                                <span className="text-gradient">scalable</span>
                            </h2>

                            <div className="space-y-4 text-slate-400 leading-relaxed">
                                <p>
                                    With <strong className="text-white">4+ years</strong> of experience, I specialize in{' '}
                                    <strong className="text-blue-400">Full Stack Development</strong> and{' '}
                                    <strong className="text-purple-400">AI Evaluation Engineering</strong> — building
                                    scalable web applications, SaaS platforms, and AI-powered solutions with React.js, Node.js, Python, and MongoDB.
                                </p>
                                <p>
                                    I recently expanded into designing and validating{' '}
                                    <strong className="text-purple-400">software engineering benchmarks</strong> for frontier LLMs —
                                    creating reproducible Linux/Docker environments and evaluating AI-generated code across
                                    complex debugging and repository repair tasks.
                                </p>
                                <p>
                                    Passionate about <strong className="text-white">software quality</strong>, developer tooling,
                                    and practical applications of Generative AI — delivering production-ready solutions that drive real results.
                                </p>
                            </div>

                            {/* Technologies */}
                            <div className="mt-8">
                                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Technologies I work with</p>
                                <div className="flex flex-wrap gap-2">
                                    {technologies.map((tech) => (
                                        <span key={tech} className="skill-badge text-xs">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="flex gap-4 mt-8">
                                <a
                                    href="/Devin_Gundaniya.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary text-sm px-6 py-3 inline-flex items-center gap-2"
                                >
                                    📄 Download Resume
                                </a>
                                <a
                                    href="mailto:devinpatel2708@gmail.com"
                                    className="btn-secondary text-sm px-6 py-3 inline-flex items-center gap-2"
                                >
                                    ✉️ Get in Touch
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Highlight Cards */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {highlights.map((item, i) => (
                            <HighlightCard key={item.label} item={item} i={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
