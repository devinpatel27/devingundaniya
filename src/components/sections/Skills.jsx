import { useState } from 'react'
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
  SiVercel,
} from 'react-icons/si'
import SectionHeader from '../SectionHeader'

const categories = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#0b1220' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#8CC84B' },
      { name: 'Express.js', icon: SiExpress, color: '#0b1220' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'PHP', icon: SiPhp, color: '#8892be' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#4DB33D' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'MySQL', icon: SiMysql, color: '#00758F' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Modern Tech',
    skills: [
      { name: 'AI Evaluation', icon: FiCpu, color: '#0d9488' },
      { name: 'Large Language Models', icon: SiOpenai, color: '#10211c' },
      { name: 'AI Benchmarking', icon: FiCpu, color: '#0f766e' },
      { name: 'Prompt Engineering', icon: FiCpu, color: '#0d9488' },
      { name: 'OpenAI API', icon: SiOpenai, color: '#0b1220' },
      { name: 'AI Chatbots', icon: FiCpu, color: '#34d399' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & DevOps',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05033' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Linux', icon: SiLinux, color: '#0b1220' },
      { name: 'Bash', icon: FiTerminal, color: '#4ADE80' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'Vercel', icon: SiVercel, color: '#0b1220' },
    ],
  },
]

export default function Skills() {
  const [active, setActive] = useState('frontend')
  const activeCategory = categories.find((c) => c.id === active)

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-white">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="My Skills"
          title="Technologies I "
          titleAccent="Master"
          subtitle="Full-stack development, AI evaluation, and DevOps tooling built over 4+ years across SaaS and LLM benchmark projects."
        />

        <div
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 mt-10 mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none"
          data-animate
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`tab-pill ${active === cat.id ? 'tab-pill-active' : 'tab-pill-idle'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="min-h-[220px]">
          <div className="flex flex-wrap justify-center gap-4">
            {activeCategory.skills.map((skill) => {
              const Icon = skill.icon
              return (
                <div
                  key={skill.name}
                  data-animate
                  className="w-[calc(50%-8px)] sm:w-[calc(33.33%-11px)] md:w-[calc(25%-12px)] lg:w-[calc(20%-13px)] max-w-[200px] surface-card p-5 flex flex-col items-center gap-3 text-center shadow-sm hover:-translate-y-1 transition-transform"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: `${skill.color}18` }}
                  >
                    <Icon size={24} style={{ color: skill.color }} />
                  </div>
                  <p className="text-sm font-semibold text-ink">{skill.name}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
