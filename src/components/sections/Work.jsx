import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { FiArrowUpRight, FiCheck, FiLock } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import ProjectModal from '../ProjectModal'
import { ProductArtwork } from './showcaseArt'
import { apps } from '../../data/showcaseApps'
import { categories, featuredProjectFor, projects } from '../../data/projects'
import { useGsap } from '../../lib/motion/hooks'
import { ease } from '../../lib/motion/ease'

/**
 * § 05 Work.
 * - Featured stack (GSAP): product banners stick and stack; each one scales back and dims as the
 *   next slides over it; artwork has a slight parallax.
 * - Project index (Framer Motion for filter/layout). No mouse-following effects.
 */
export default function Work() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const open = (id) => setSelected(projects.find((p) => p.id === id) || null)

  useGsap(ref, ({ gsap, mm }) => {
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray('.stack-card')
      cards.forEach((card, i) => {
        const inner = card.querySelector('.stack-inner')
        const shade = card.querySelector('.stack-shade')
        gsap.fromTo(card.querySelectorAll('.showcase-art img, .crm-window, .analytics-window'), { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } })
        const next = cards[i + 1]
        if (!next) return
        gsap.to(inner, { scale: 0.9, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 14%', scrub: true } })
        gsap.to(shade, { opacity: 0.55, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 14%', scrub: true } })
      })
    })
  }, [])

  return (
    <section id="work" ref={ref} className="relative bg-paper-soft pt-20 sm:pt-28 pb-20 sm:pb-28 overflow-clip" aria-label="Selected work">
      <div className="container-wide">
        <ChapterHead
          id="work"
          title="Work that"
          accent="shipped & scaled"
          note="Creator communities, climate connections, intelligent sales and live analytics — every product deserves an experience of its own."
        />

        {/* Featured stack */}
        <ol className="list-none space-y-8 lg:space-y-[18vh]" aria-label="Featured products">
          {apps.map((app, i) => (
            <li key={app.id} className="stack-card lg:sticky lg:top-[13vh]" style={{ zIndex: i + 1 }}>
              <div className="stack-inner relative will-change-transform origin-top" style={{ '--app-accent': app.accent }}>
                <div className={`showcase-banner showcase-${app.id}`}>
                  <div className="showcase-copy">
                    <span className="showcase-kicker"><span /> {String(i + 1).padStart(2, '0')} / {app.type}</span>
                    <h3 className="display-font whitespace-pre-line">{app.title}</h3>
                    <p>{app.description}</p>
                    <button type="button" onClick={() => open(featuredProjectFor[app.id])} className="showcase-link" data-cursor-label="Open">
                      Read the case study <FiArrowUpRight />
                    </button>
                    <div className="showcase-tech">{app.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <ProductArtwork app={app} />
                  <div className="showcase-caption"><span>{app.caption} / {app.name.toUpperCase()}</span><span>{app.note}</span></div>
                </div>
                <div className="showcase-features">
                  {app.features.map((feature, fi) => (
                    <div key={feature}><span className="font-mono text-xs text-brand">0{fi + 1}</span><FiCheck className="text-brand" /><span>{feature}</span></div>
                  ))}
                </div>
                <div className="stack-shade pointer-events-none absolute inset-0 rounded-[28px] bg-ink-950 opacity-0" aria-hidden="true" />
              </div>
            </li>
          ))}
        </ol>

        {/* Project index */}
        <div className="mt-24 sm:mt-32">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="folio text-brand-deep">Index — 2022 → 2026</p>
              <h3 className="mt-3 display-font text-display-md font-extrabold text-ink-950">Every system, <span className="serif-accent font-normal text-brand">on the record</span></h3>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={filter === c.id}
                  onClick={() => setFilter(c.id)}
                  className={`relative tab-pill ${filter === c.id ? 'text-[#F6F4EE]' : 'tab-pill-idle'}`}
                >
                  {filter === c.id && <m.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-ink-950" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{c.label} <span className="opacity-50 font-mono text-[10px]">{c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length}</span></span>
                </button>
              ))}
            </div>
          </div>

          <m.ul layout className="list-none border-t border-ink-950/15">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((p, i) => (
                <m.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className="border-b border-ink-950/15"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    data-cursor-label="View"
                    className="project-row group w-full text-left grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,16rem)_3rem] gap-x-4 items-center py-5 sm:py-7 px-1 sm:px-3"
                  >
                    <span className="font-mono text-xs text-slate-400">/{String(i + 1).padStart(2, '0')}</span>
                    <span className="min-w-0">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-deep flex flex-wrap items-center gap-2">
                        {p.categoryLabel}
                        {p.confidential && <span className="inline-flex items-center gap-1 text-amber-700"><FiLock size={11} /> NDA</span>}
                        {p.live && <span className="inline-flex items-center gap-1 text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live</span>}
                      </span>
                      <span className="project-title display-font block text-xl sm:text-2xl lg:text-[2rem] font-bold tracking-tight mt-1 text-ink-950">{p.title}</span>
                      <span className="md:hidden block text-[13px] text-slate-500 mt-1">{p.metrics}</span>
                    </span>
                    <span className="hidden md:block text-[14px] text-slate-600">{p.metrics}</span>
                    <span className="project-arrow justify-self-end w-11 h-11 rounded-full border border-ink-950/15 flex items-center justify-center text-ink-950"><FiArrowUpRight size={18} /></span>
                  </button>
                </m.li>
              ))}
            </AnimatePresence>
          </m.ul>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
