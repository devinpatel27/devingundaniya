import { useState } from 'react'
import { FaAws } from 'react-icons/fa'
import { FiCpu, FiSearch, FiTerminal } from 'react-icons/fi'
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGraphql,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import SectionHeader from '../SectionHeader'

const categories = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#0284c7', level: 'Expert', years: '4+ yrs' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#0f172a', level: 'Advanced', years: '3+ yrs' },
      { name: 'TypeScript', icon: SiTypescript, color: '#2563eb', level: 'Advanced', years: '3+ yrs' },
      { name: 'JavaScript', icon: SiJavascript, color: '#ca8a04', level: 'Expert', years: '4+ yrs' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0284c7', level: 'Expert', years: '4+ yrs' },
      { name: 'Redux / Zustand', icon: SiRedux, color: '#7c3aed', level: 'Advanced', years: '3+ yrs' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#16a34a', level: 'Expert', years: '4+ yrs' },
      { name: 'Express.js', icon: SiExpress, color: '#0f172a', level: 'Expert', years: '4+ yrs' },
      { name: 'Python 3', icon: SiPython, color: '#2563eb', level: 'Expert', years: '3+ yrs' },
      { name: 'FastAPI', icon: SiFastapi, color: '#0d9488', level: 'Advanced', years: '2+ yrs' },
      { name: 'Nest.js', icon: SiNestjs, color: '#e11d48', level: 'Advanced', years: '2+ yrs' },
      { name: 'Laravel / PHP', icon: SiLaravel, color: '#ea580c', level: 'Intermediate', years: '2+ yrs' },
      { name: 'GraphQL / REST', icon: SiGraphql, color: '#db2777', level: 'Advanced', years: '3+ yrs' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & LLM Evaluation',
    skills: [
      { name: 'TerminalBench Tasks', icon: FiTerminal, color: '#0f766e', level: 'Specialist', years: 'Active' },
      { name: 'LLM Evaluation', icon: FiCpu, color: '#0891b2', level: 'Specialist', years: 'Active' },
      { name: 'AI Coding Agent Eval', icon: FiCpu, color: '#0284c7', level: 'Specialist', years: 'Active' },
      { name: 'OpenAI API', icon: SiOpenai, color: '#0f172a', level: 'Advanced', years: '2+ yrs' },
      { name: 'Prompt Engineering', icon: FiCpu, color: '#059669', level: 'Advanced', years: '2+ yrs' },
      { name: 'Deterministic Testing', icon: FiTerminal, color: '#0f766e', level: 'Specialist', years: 'Active' },
    ],
  },
  {
    id: 'database',
    label: 'Database & Caching',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#16a34a', level: 'Expert', years: '4+ yrs' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#2563eb', level: 'Advanced', years: '3+ yrs' },
      { name: 'Redis', icon: SiRedis, color: '#dc2626', level: 'Advanced', years: '2+ yrs' },
      { name: 'MySQL', icon: SiMysql, color: '#0284c7', level: 'Advanced', years: '3+ yrs' },
      { name: 'Firebase', icon: SiFirebase, color: '#d97706', level: 'Intermediate', years: '2+ yrs' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Tooling',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#0284c7', level: 'Advanced', years: '3+ yrs' },
      { name: 'Linux / Ubuntu', icon: SiLinux, color: '#d97706', level: 'Advanced', years: '4+ yrs' },
      { name: 'Git & GitHub', icon: SiGit, color: '#ea580c', level: 'Expert', years: '4+ yrs' },
      { name: 'Bash Scripting', icon: FiTerminal, color: '#16a34a', level: 'Advanced', years: '3+ yrs' },
      { name: 'AWS (S3/EC2)', icon: FaAws, color: '#d97706', level: 'Intermediate', years: '2+ yrs' },
      { name: 'Vercel / Cloud', icon: SiVercel, color: '#0f172a', level: 'Advanced', years: '3+ yrs' },
    ],
  },
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend')
  const [searchQuery, setSearchQuery] = useState('')

  const activeCategory = categories.find((c) => c.id === activeTab)

  const isSearching = searchQuery.trim().length > 0
  const searchResults = isSearching
    ? categories.flatMap((c) => c.skills).filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : []

  const skillsToDisplay = isSearching ? searchResults : activeCategory.skills

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-white border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Technical Stack"
          title="Technologies & "
          titleAccent="Architecture Stack"
          subtitle="A comprehensive toolkit across Full-Stack engineering, AI Evaluation testbeds, distributed databases, and DevOps tooling."
        />

        {/* Search & Category Tabs Bar */}
        <div data-animate className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-nowrap sm:flex-wrap justify-start gap-2 overflow-x-auto pb-2 sm:pb-0 w-full md:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveTab(cat.id)
                  setSearchQuery('')
                }}
                className={`tab-pill ${activeTab === cat.id && !isSearching ? 'tab-pill-active' : 'tab-pill-idle'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Filter Search */}
          <div className="relative w-full md:w-64">
            <FiSearch size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Docker, React)..."
              className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-brand transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="min-h-[260px]">
          {skillsToDisplay.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No skills found matching &ldquo;{searchQuery}&rdquo;
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {skillsToDisplay.map((skill) => {
                const Icon = skill.icon
                return (
                  <div
                    key={skill.name}
                    data-animate
                    className="surface-card p-5 flex flex-col items-center justify-between text-center gap-3"
                  >
                    {/* Icon Container */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-50 border border-slate-200/80 transition-all duration-200 group-hover:scale-105"
                    >
                      <Icon size={24} style={{ color: skill.color }} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {skill.name}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] font-mono text-brand font-semibold">
                          {skill.level}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          • {skill.years}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
