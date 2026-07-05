import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBriefcase, FiMapPin } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import SectionHeader from '../SectionHeader'

const experiences = [
    {
        company: 'Handshake AI',
        role: 'AI Evaluation Engineer',
        location: 'Remote · San Francisco, California, United States',
        period: null,
        featured: true,
        bullets: [
            'Designed TerminalBench & software engineering benchmark tasks for frontier LLMs',
            'Evaluated AI coding agents across complex programming and debugging scenarios',
            'Built repository debugging & repair tasks with deterministic verification criteria',
            'Developed reproducible Linux, Docker, Git, and Python evaluation workflows',
            'Performed benchmark validation & AI failure analysis to improve task quality',
        ],
        tech: ['Python', 'Linux', 'Docker', 'Git', 'Bash', 'LLM Evaluation', 'Prompt Engineering'],
        accent: '#a855f7',
        gradient: 'from-purple-500 to-violet-600',
    },
    {
        company: 'Desilo Technologies Pvt. Ltd.',
        role: 'Software Engineer',
        roleDetail: 'Junior Software Developer → Full Stack Developer',
        location: 'Ahmadabad, India',
        period: 'June 2022 – June 2026',
        featured: false,
        bullets: [
            'Started as Junior Software Developer building responsive UIs with React.js, Redux, HTML, CSS, and JavaScript',
            'Progressed to Full Stack Developer delivering scalable apps with React.js, Node.js, Express.js, and MongoDB',
            'Built dynamic user interfaces integrating ContentAPI for efficient content management',
            'Designed and consumed REST APIs for seamless front-end and back-end communication',
            'Developed full-stack MERN applications with additional Laravel and PHP experience',
            'Collaborated with cross-functional teams to deliver efficient, scalable software solutions',
        ],
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Laravel', 'Redux'],
        accent: '#3b82f6',
        gradient: 'from-blue-500 to-blue-600',
    },
]

function ExperienceCard({ exp, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="relative pl-8 sm:pl-10"
        >
            {/* Timeline dot & line */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
                <div
                    className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.gradient} shadow-lg flex-shrink-0 z-10`}
                    style={{ boxShadow: `0 0 12px ${exp.accent}40` }}
                />
                {i < experiences.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-blue-500/30 to-transparent mt-2" />
                )}
            </div>

            <div className={`glass-card card-shine p-6 sm:p-8 mb-8 ${exp.featured ? 'ring-1 ring-purple-500/30' : ''}`}>
                {exp.featured && (
                    <div className="mb-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                            <HiSparkles size={10} />
                            Latest Role
                        </span>
                    </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <FiBriefcase className="text-blue-400 flex-shrink-0" size={18} />
                            <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                        </div>
                        <p className="text-blue-400 font-semibold">{exp.role}</p>
                        {exp.roleDetail && (
                            <p className="text-slate-500 text-sm mt-0.5">{exp.roleDetail}</p>
                        )}
                    </div>
                    {exp.period && (
                        <span className="text-sm font-medium text-slate-400 bg-white/5 px-3 py-1 rounded-lg whitespace-nowrap self-start">
                            {exp.period}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-5">
                    <FiMapPin size={14} className="flex-shrink-0" />
                    <span>{exp.location}</span>
                </div>

                <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                            <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                            {bullet}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {exp.tech.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default function Experience() {
    return (
        <section id="experience" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #020617 0%, #0a0f1e 100%)' }}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
            <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl pointer-events-none" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="Work Experience"
                    title="Professional "
                    titleAccent="Journey"
                    subtitle="From full-stack SaaS development to designing software engineering benchmarks for frontier AI coding agents."
                />

                <div className="max-w-3xl mx-auto mt-12">
                    {experiences.map((exp, i) => (
                        <ExperienceCard key={exp.company} exp={exp} i={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
