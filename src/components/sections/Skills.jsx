import { useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { FaAws } from 'react-icons/fa'
import { FiCpu, FiSearch, FiTerminal } from 'react-icons/fi'
import {
  SiDocker, SiExpress, SiFastapi, SiFirebase, SiGit, SiGraphql, SiJavascript, SiLaravel,
  SiLinux, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiOpenai, SiPostgresql,
  SiPython, SiReact, SiRedis, SiRedux, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si'
import ChapterHead from '../ChapterHead'
import { projectsUsing } from '../../data/projects'
import { ease } from '../../lib/motion/ease'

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
    { name: 'Laravel', icon: SiLaravel, color: '#ea580c', level: 72 },
  ]},
  { id: 'ai', label: 'AI & Eval', skills: [
    { name: 'TerminalBench', icon: FiTerminal, color: '#0f766e', level: 92 }, { name: 'LLM Eval', icon: FiCpu, color: '#0891b2', level: 90 },
    { name: 'Agent Eval', icon: FiCpu, color: '#0284c7', level: 88 }, { name: 'OpenAI API', icon: SiOpenai, color: '#0f172a', level: 86 },
    { name: 'Prompt Eng.', icon: FiCpu, color: '#059669', level: 87 }, { name: 'Det. Testing', icon: FiTerminal, color: '#0f766e', level: 93 },
  ]},
  { id: 'data', label: 'Data', skills: [
    { name: 'MongoDB', icon: SiMongodb, color: '#16a34a', level: 92 }, { name: 'PostgreSQL', icon: SiPostgresql, color: '#2563eb', level: 85 },
    { name: 'Redis', icon: SiRedis, color: '#dc2626', level: 84 }, { name: 'MySQL', icon: SiMysql, color: '#0284c7', level: 82 },
    { name: 'Firebase', icon: SiFirebase, color: '#d97706', level: 75 },
  ]},
  { id: 'devops', label: 'DevOps', skills: [
    { name: 'Docker', icon: SiDocker, color: '#0284c7', level: 86 }, { name: 'Linux', icon: SiLinux, color: '#b45309', level: 88 },
    { name: 'Git', icon: SiGit, color: '#ea580c', level: 94 }, { name: 'Bash', icon: FiTerminal, color: '#16a34a', level: 85 },
    { name: 'AWS', icon: FaAws, color: '#d97706', level: 74 }, { name: 'Vercel', icon: SiVercel, color: '#0f172a', level: 86 },
  ]},
]

// Map display names to the tags used in project data
const alias = { 'Python 3': 'Python', AWS: 'AWS S3', 'OpenAI API': 'OpenAI', 'Det. Testing': 'Pytest' }

const R = 20
const C = 2 * Math.PI * R

/** Progress ring that fills when the tile enters the viewport. Engine: Framer Motion (whileInView). */
function Ring({ level, color }) {
  return (
    <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
      <circle cx="24" cy="24" r={R} fill="none" stroke="rgba(9,14,13,0.08)" strokeWidth="2.5" />
      <m.circle
        cx="24" cy="24" r={R} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray={C}
        initial={{ strokeDashoffset: C }}
        whileInView={{ strokeDashoffset: C * (1 - level / 100) }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.2, ease: ease.outExpo }}
      />
    </svg>
  )
}

/** § 03 Stack. Engine: Framer Motion (tab indicator, tile layout/enter, rings). */
export default function Skills() {
  const [tab, setTab] = useState('frontend')
  const [q, setQ] = useState('')
  const [focus, setFocus] = useState(null)
  const searching = q.trim().length > 0
  const list = useMemo(() => {
    if (!searching) return categories.find((c) => c.id === tab).skills
    return categories.flatMap((c) => c.skills).filter((s) => s.name.toLowerCase().includes(q.toLowerCase()))
  }, [tab, q, searching])
  const usedIn = focus ? projectsUsing(alias[focus] || focus) : []

  return (
    <section id="skills" className="relative bg-paper-soft py-20 sm:py-28 overflow-clip border-t border-ink-950/10" aria-label="Technical stack">
      <div className="absolute inset-0 bg-dots-light opacity-40" aria-hidden="true" />
      <div className="container-wide relative z-10">
        <ChapterHead id="skills" title="Stack with" accent="depth, not buzzwords" note="Five disciplines, one bar. Hover a tool to see the projects it shipped in." />

        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)] gap-8 lg:gap-12">
          {/* Category rail */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="relative mb-4">
              <FiSearch size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter — try Docker…" aria-label="Filter skills" className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-white border border-ink-950/12 focus:outline-none focus:border-brand" />
            </div>
            <div className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-none pb-1" role="group" aria-label="Skill categories">
              {categories.map((c) => {
                const on = tab === c.id && !searching
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => { setTab(c.id); setQ('') }}
                    className={`relative shrink-0 text-left px-4 py-2.5 rounded-full lg:rounded-xl text-sm font-semibold transition-colors ${on ? 'text-[#F6F4EE]' : 'text-slate-600 hover:text-ink-950'}`}
                  >
                    {on && <m.span layoutId="skill-tab" className="absolute inset-0 rounded-full lg:rounded-xl bg-ink-950" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                    <span className="relative flex items-center justify-between gap-4">
                      {c.label}
                      <span className="font-mono text-[10px] opacity-50">{String(c.skills.length).padStart(2, '0')}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="min-w-0">
            <m.ul layout className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 list-none">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <m.li
                      key={s.name}
                      layout
                      initial={{ opacity: 0, y: 24, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.035, duration: 0.5, ease: ease.outExpo } }}
                      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                      whileHover={{ y: -6 }}
                      onHoverStart={() => setFocus(s.name)}
                      onHoverEnd={() => setFocus(null)}
                      onFocus={() => setFocus(s.name)}
                      onBlur={() => setFocus(null)}
                      tabIndex={0}
                      className="group rounded-3xl bg-white border border-ink-950/10 p-5 flex items-center gap-4 hover:border-brand/40 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                        <Ring level={s.level} color={s.color} />
                        <Icon size={22} style={{ color: s.color }} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-bold text-ink-950 truncate">{s.name}</span>
                        <span className="block font-mono text-[10.5px] text-slate-400 mt-0.5">{s.level}% fluency</span>
                      </span>
                    </m.li>
                  )
                })}
              </AnimatePresence>
              {list.length === 0 && <li className="col-span-full text-center py-12 text-slate-500">No skills match “{q}”.</li>}
            </m.ul>

            {/* "Used in" readout */}
            <div className="mt-6 min-h-[3.5rem] rounded-2xl border border-dashed border-ink-950/15 px-5 py-4 font-mono text-[12px] text-slate-500" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <m.p key={focus || 'idle'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                  {!focus && 'Hover or focus a tool to trace where it shipped →'}
                  {focus && usedIn.length > 0 && (
                    <>
                      <span className="text-ink-950 font-semibold">{focus}</span> shipped in{' '}
                      {usedIn.map((p, i) => (
                        <span key={p.id}><span className="text-brand-deep">{p.title}</span>{i < usedIn.length - 1 ? ' · ' : ''}</span>
                      ))}
                    </>
                  )}
                  {focus && usedIn.length === 0 && <><span className="text-ink-950 font-semibold">{focus}</span> — not tagged in the projects listed on this page</>}
                </m.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
