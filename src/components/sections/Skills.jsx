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
      { name: 'React.js', icon: SiReact, color: '#61DAFB', level: 'Expert', years: '4+ yrs' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', level: 'Advanced', years: '3+ yrs' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 'Advanced', years: '3+ yrs' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 'Expert', years: '4+ yrs' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', level: 'Expert', years: '4+ yrs' },
      { name: 'Redux / Zustand', icon: SiRedux, color: '#764ABC', level: 'Advanced', years: '3+ yrs' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#8CC84B', level: 'Expert', years: '4+ yrs' },
      { name: 'Express.js', icon: SiExpress, color: '#ffffff', level: 'Expert', years: '4+ yrs' },
      { name: 'Python 3', icon: SiPython, color: '#3776AB', level: 'Expert', years: '3+ yrs' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688', level: 'Advanced', years: '2+ yrs' },
      { name: 'Nest.js', icon: SiNestjs, color: '#E0234E', level: 'Advanced', years: '2+ yrs' },
      { name: 'Laravel / PHP', icon: SiLaravel, color: '#FF2D20', level: 'Intermediate', years: '2+ yrs' },
      { name: 'GraphQL / REST', icon: SiGraphql, color: '#E10098', level: 'Advanced', years: '3+ yrs' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & LLM Evaluation',
    skills: [
      { name: 'TerminalBench Tasks', icon: FiTerminal, color: '#10b981', level: 'Specialist', years: 'Active' },
      { name: 'LLM Evaluation', icon: FiCpu, color: '#06b6d4', level: 'Specialist', years: 'Active' },
      { name: 'AI Coding Agent Eval', icon: FiCpu, color: '#22d3ee', level: 'Specialist', years: 'Active' },
      { name: 'OpenAI API', icon: SiOpenai, color: '#10b981', level: 'Advanced', years: '2+ yrs' },
      { name: 'Prompt Engineering', icon: FiCpu, color: '#34d399', level: 'Advanced', years: '2+ yrs' },
      { name: 'Deterministic Testing', icon: FiTerminal, color: '#059669', level: 'Specialist', years: 'Active' },
    ],
  },
  {
    id: 'database',
    label: 'Database & Caching',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 'Expert', years: '4+ yrs' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', level: 'Advanced', years: '3+ yrs' },
      { name: 'Redis', icon: SiRedis, color: '#DC382D', level: 'Advanced', years: '2+ yrs' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1', level: 'Advanced', years: '3+ yrs' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', level: 'Intermediate', years: '2+ yrs' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Tooling',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED', level: 'Advanced', years: '3+ yrs' },
      { name: 'Linux / Ubuntu', icon: SiLinux, color: '#FCC624', level: 'Advanced', years: '4+ yrs' },
      { name: 'Git & GitHub', icon: SiGit, color: '#F05033', level: 'Expert', years: '4+ yrs' },
      { name: 'Bash Scripting', icon: FiTerminal, color: '#4ADE80', level: 'Advanced', years: '3+ yrs' },
      { name: 'AWS (S3/EC2)', icon: FaAws, color: '#FF9900', level: 'Intermediate', years: '2+ yrs' },
      { name: 'Vercel / Cloud', icon: SiVercel, color: '#ffffff', level: 'Advanced', years: '3+ yrs' },
    ],
  },
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend')
  const [searchQuery, setSearchQuery] = useState('')

  const activeCategory = categories.find((c) => c.id === activeTab)

  // Filter skills across all categories if search query exists
  const isSearching = searchQuery.trim().length > 0
  const searchResults = isSearching
    ? categories.flatMap((c) => c.skills).filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : []

  const skillsToDisplay = isSearching ? searchResults : activeCategory.skills

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-dark-950/90">
      {/* Background ambient orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Technical Skills"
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
            <FiSearch size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Docker, React)..."
              className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-dark-900/80 border border-white/10 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="min-h-[280px]">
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
                    className="glass-card p-5 flex flex-col items-center justify-between text-center gap-3 group hover:border-emerald-500/40 relative overflow-hidden"
                  >
                    {/* Icon Container with glow */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${skill.color}15`, border: `1px solid ${skill.color}30` }}
                    >
                      <Icon size={26} style={{ color: skill.color }} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors">
                        {skill.name}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] font-mono text-emerald-400">
                          {skill.level}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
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
