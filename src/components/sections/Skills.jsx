import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaAws } from 'react-icons/fa'
import { FiCpu, FiTerminal } from 'react-icons/fi'
import {
    SiDocker,
    SiExpress,
    SiFastapi,
    SiFirebase,
    SiGit,
    SiJavascript,
    SiLaravel,
    SiLinux,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiOpenai,
    SiPhp,
    SiPostgresql,
    SiPython,
    SiReact,
    SiRedux,
    SiTailwindcss,
    SiVercel
} from 'react-icons/si'
import SectionHeader from '../SectionHeader'

const categories = [
    {
        id: 'frontend',
        label: 'Frontend',
        color: 'from-blue-500 to-cyan-500',
        skills: [
            { name: 'React.js', icon: SiReact, color: '#61DAFB', level: 95 },
            { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', level: 88 },
            { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 92 },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', level: 90 },
            { name: 'Redux', icon: SiRedux, color: '#764ABC', level: 82 },
        ],
    },
    {
        id: 'backend',
        label: 'Backend',
        color: 'from-purple-500 to-pink-500',
        skills: [
            { name: 'Node.js', icon: SiNodedotjs, color: '#8CC84B', level: 90 },
            { name: 'Express.js', icon: SiExpress, color: '#ffffff', level: 88 },
            { name: 'Python', icon: SiPython, color: '#3776AB', level: 85 },
            { name: 'FastAPI', icon: SiFastapi, color: '#009688', level: 82 },
            { name: 'PHP', icon: SiPhp, color: '#8892be', level: 78 },
            { name: 'Laravel', icon: SiLaravel, color: '#FF2D20', level: 75 },
        ],
    },
    {
        id: 'database',
        label: 'Database',
        color: 'from-green-500 to-emerald-500',
        skills: [
            { name: 'MongoDB', icon: SiMongodb, color: '#4DB33D', level: 90 },
            { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', level: 85 },
            { name: 'MySQL', icon: SiMysql, color: '#00758F', level: 82 },
        ],
    },
    {
        id: 'ai',
        label: 'AI & Modern Tech',
        color: 'from-yellow-500 to-orange-500',
        skills: [
            { name: 'AI Evaluation', icon: FiCpu, color: '#a855f7', level: 88 },
            { name: 'Large Language Models', icon: SiOpenai, color: '#ffffff', level: 86 },
            { name: 'AI Benchmarking', icon: FiCpu, color: '#f59e0b', level: 85 },
            { name: 'Prompt Engineering', icon: FiCpu, color: '#a855f7', level: 84 },
            { name: 'OpenAI API', icon: SiOpenai, color: '#ffffff', level: 85 },
            { name: 'AI Chatbots', icon: FiCpu, color: '#34d399', level: 88 },
        ],
    },
    {
        id: 'tools',
        label: 'Tools & DevOps',
        color: 'from-slate-500 to-slate-600',
        skills: [
            { name: 'Git', icon: SiGit, color: '#F05033', level: 90 },
            { name: 'Docker', icon: SiDocker, color: '#2496ED', level: 85 },
            { name: 'Linux', icon: SiLinux, color: '#FCC624', level: 82 },
            { name: 'Bash', icon: FiTerminal, color: '#4ADE80', level: 80 },
            { name: 'AWS', icon: FaAws, color: '#FF9900', level: 70 },
            { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', level: 80 },
            { name: 'Vercel', icon: SiVercel, color: '#ffffff', level: 88 },
        ],
    },
]

function SkillCard({ skill, delay }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-30px' })
    const Icon = skill.icon

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay }}
            className="glass-card glass-card-hover p-4 flex flex-col items-center gap-3 text-center group"
        >
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${skill.color}15` }}
            >
                <Icon size={26} style={{ color: skill.color }} />
            </div>
            <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">{skill.name}</p>
            <div className="w-full skill-bar">
                <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
                />
            </div>
        </motion.div>
    )
}

export default function Skills() {
    const [active, setActive] = useState('frontend')
    const activeCategory = categories.find((c) => c.id === active)

    return (
        <section id="skills" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #020617 0%, #0a0f1e 100%)' }}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="My Skills"
                    title="Technologies I "
                    titleAccent="Master"
                    subtitle="Full-stack development, AI evaluation, and DevOps tooling built over 4+ years across SaaS and LLM benchmark projects."
                />

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mt-10 mb-10 overflow-x-auto pb-2 scrollbar-none">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat.id}
                            onClick={() => setActive(cat.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${active === cat.id
                                ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                                : 'glass-card text-slate-400 hover:text-white'
                                }`}
                        >
                            {cat.label}
                        </motion.button>
                    ))}
                </div>

                {/* Skills Grid Container with min-height to prevent jumping */}
                <div className="min-h-[400px] sm:min-h-[280px] relative">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        {activeCategory.skills.map((skill, i) => (
                            <div key={skill.name} className="w-[calc(50%-8px)] sm:w-[calc(33.33%-11px)] md:w-[calc(25%-12px)] lg:w-[calc(20%-13px)] max-w-[200px]">
                                <SkillCard skill={skill} delay={i * 0.05} />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* All Icons Strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-slate-500 text-sm mb-6 uppercase tracking-wider font-medium">And many more...</p>
                    <div className="flex flex-wrap items-center justify-center gap-6 opacity-30">
                        {categories.flatMap(c => c.skills).map(skill => {
                            const Icon = skill.icon
                            return <Icon key={skill.name} size={22} style={{ color: skill.color }} />
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
