import { useState } from 'react'
import { FaAws } from 'react-icons/fa'
import { FiCpu, FiSearch, FiTerminal } from 'react-icons/fi'
import {
  SiDocker, SiExpress, SiFastapi, SiFirebase, SiGit, SiGraphql, SiJavascript, SiLaravel,
  SiLinux, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiOpenai, SiPostgresql,
  SiPython, SiReact, SiRedis, SiRedux, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si'
import SectionHeader from '../SectionHeader'

const categories = [
  { id: 'frontend', label: 'Frontend', skills: [
    { name: 'React.js', icon: SiReact, color: '#0284c7', level: 95 }, { name: 'Next.js', icon: SiNextdotjs, color: '#0f172a', level: 85 },
    { name: 'TypeScript', icon: SiTypescript, color: '#2563eb', level: 85 }, { name: 'JavaScript', icon: SiJavascript, color: '#a16207', level: 95 },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#0284c7', level: 95 }, { name: 'Redux', icon: SiRedux, color: '#7c3aed', level: 85 },
  ]},
  { id: 'backend', label: 'Backend', skills: [
    { name: 'Node.js', icon: SiNodedotjs, color: '#16a34a', level: 94 }, { name: 'Express', icon: SiExpress, color: '#0f172a', level: 92 },
    { name: 'Python 3', icon: SiPython, color: '#2563eb', level: 90 }, { name: 'FastAPI', icon: SiFastapi, color: '#0d9488', level: 84 },
    { name: 'Nest.js', icon: SiNestjs, color: '#e11d48', level: 80 }, { name: 'GraphQL', icon: SiGraphql, color: '#db2777', level: 83 },
  ]},
  { id: 'ai', label: 'AI & Eval', skills: [
    { name: 'TerminalBench', icon: FiTerminal, color: '#0f766e', level: 92 }, { name: 'LLM Eval', icon: FiCpu, color: '#0891b2', level: 90 },
    { name: 'Agent Eval', icon: FiCpu, color: '#0284c7', level: 88 }, { name: 'OpenAI API', icon: SiOpenai, color: '#0f172a', level: 86 },
    { name: 'Prompt Eng.', icon: FiCpu, color: '#059669', level: 87 }, { name: 'Det. Testing', icon: FiTerminal, color: '#0f766e', level: 93 },
  ]},
  { id: 'data', label: 'Data', skills: [
    { name: 'MongoDB', icon: SiMongodb, color: '#16a34a', level: 92 }, { name: 'PostgreSQL', icon: SiPostgresql, color: '#2563eb', level: 85 },
    { name: 'Redis', icon: SiRedis, color: '#dc2626', level: 84 }, { name: 'MySQL', icon: SiMysql, color: '#0284c7', level: 82 },
    { name: 'Firebase', icon: SiFirebase, color: '#d97706', level: 75 }, { name: 'Laravel', icon: SiLaravel, color: '#ea580c', level: 72 },
  ]},
  { id: 'devops', label: 'DevOps', skills: [
    { name: 'Docker', icon: SiDocker, color: '#0284c7', level: 86 }, { name: 'Linux', icon: SiLinux, color: '#b45309', level: 88 },
    { name: 'Git', icon: SiGit, color: '#ea580c', level: 94 }, { name: 'Bash', icon: FiTerminal, color: '#16a34a', level: 85 },
    { name: 'AWS', icon: FaAws, color: '#d97706', level: 74 }, { name: 'Vercel', icon: SiVercel, color: '#0f172a', level: 86 },
  ]},
]

export default function Skills() {
  const [tab, setTab] = useState('frontend')
  const [q, setQ] = useState('')
  const active = categories.find((c) => c.id === tab)
  const searching = q.trim().length > 0
  const list = searching ? categories.flatMap((c) => c.skills).filter((s) => s.name.toLowerCase().includes(q.toLowerCase())) : active.skills

  return (
    <section id="skills" className="section-padding bg-paper-soft relative overflow-hidden" aria-label="Technical skills">
      <div className="container-max">
        <SectionHeader index="04" eyebrow="Technical arsenal" title="Stack with" serifAccent="depth, not buzzwords" subtitle="Five disciplines, one bar — production fluency you can verify in the work above." />

        <div data-reveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1" role="tablist" aria-label="Skill categories">
            {categories.map((c) => (
              <button key={c.id} role="tab" aria-selected={tab === c.id && !searching} onClick={() => { setTab(c.id); setQ('') }} className={`tab-pill ${tab === c.id && !searching ? 'tab-pill-active' : 'tab-pill-idle'}`}>{c.label}</button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <FiSearch size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter — try Docker…" aria-label="Filter skills" className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-white border border-ink-950/12 focus:outline-none focus:border-brand" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-start">
          {list.length === 0 && <p className="col-span-full text-center py-12 text-slate-500">No skills match “{q}”.</p>}
          {list.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={s.name} data-reveal className="group rounded-3xl bg-white border border-ink-950/10 p-5 flex flex-col items-center self-start text-center gap-3 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-card-hover transition-all duration-300" style={{ transitionDelay: `${Math.min(i, 5) * 20}ms` }}>
                <span className="w-14 h-14 rounded-2xl bg-paper-soft border border-ink-950/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 p-3">
                  <Icon size={26} style={{ color: s.color }} aria-hidden="true" />
                </span>
                <div className="w-full">
                  <p className="text-[13.5px] font-bold">{s.name}</p>
                  <div className="mt-2 h-1 rounded-full bg-slate-100 overflow-hidden" role="img" aria-label={`${s.name} proficiency ${s.level} percent`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-deep to-brand-light" style={{ width: `${s.level}%` }} />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-slate-400">{s.level}% fluency</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
