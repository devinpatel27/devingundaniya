import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import Marquee from '../Marquee'
import { ease } from '../../lib/motion/ease'
import { useReducedMotion } from '../../lib/motion/hooks'

const testimonials = [
  { name: 'Alexandre M.', role: 'SaaS Product Lead', company: 'Cabotto', quote: 'Devin is a powerhouse full-stack engineer. He delivered realtime streaming and Stripe billing ahead of schedule with rock-solid WebSocket reliability.', tags: ['React', 'Node.js', 'Stripe'] },
  { name: 'Priya S.', role: 'AI Benchmark Lead', company: 'AI Eval Team', quote: 'Designing deterministic testbeds for LLM agents is notoriously hard — Devin’s Linux and Docker tasks are reproducible, airtight and zero-flake.', tags: ['Python', 'Docker', 'TerminalBench'] },
  { name: 'Kunal P.', role: 'Operations Director', company: 'Mona Agri Impex', quote: 'Our trade and inventory portal transformed daily operations. Devin understood complex customs workflows and built a lightning-fast app.', tags: ['MERN', 'Custom ERP'] },
]

const DURATION = 7000

/**
 * § 08 Voices: one large editorial pull-quote at a time. Engine: Framer Motion (crossfade,
 * word stagger, progress bar). Auto-advances only while visible, not hovered, and motion is allowed.
 */
export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-20% 0px' })
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const t = testimonials[i]
  const running = inView && !hold && !reduced

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => setI((n) => (n + 1) % testimonials.length), DURATION)
    return () => window.clearTimeout(id)
  }, [i, running])

  return (
    <section id="testimonials" ref={ref} className="relative bg-paper-soft pt-20 sm:pt-28 border-t border-ink-950/10 overflow-hidden" aria-label="Testimonials">
      <div className="container-wide">
        <ChapterHead id="testimonials" title="Founders & leads" accent="on the record" note="On reliability, evaluation precision and shipping speed." />

        <figure
          className="relative grid lg:grid-cols-[minmax(0,1fr)_18rem] gap-10 lg:gap-16 items-end"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="relative min-h-[16rem] sm:min-h-[19rem]">
            <span className="absolute -top-16 -left-2 serif-accent text-[10rem] leading-none text-brand/15 select-none" aria-hidden="true">“</span>
            <AnimatePresence mode="wait">
              <m.blockquote
                key={i}
                className="relative display-font text-[clamp(1.6rem,3.3vw,2.9rem)] font-bold leading-[1.18] text-ink-950 text-balance"
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
                variants={{ show: { transition: { staggerChildren: 0.018 } } }}
              >
                {t.quote.split(' ').map((w, wi) => (
                  <m.span key={wi} className="inline-block mr-[0.25em]" variants={{ hidden: { opacity: 0, y: 18, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: ease.outExpo } } }}>
                    {w}
                  </m.span>
                ))}
              </m.blockquote>
            </AnimatePresence>
          </div>

          <figcaption className="lg:pb-3">
            <div className="flex gap-1 text-amber-500 mb-5" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, s) => <FiStar key={s} size={15} className="fill-amber-400" />)}
            </div>
            <ul className="space-y-2" role="group" aria-label="Choose a testimonial">
              {testimonials.map((q, qi) => (
                <li key={q.name}>
                  <button
                    type="button"
                    onClick={() => setI(qi)}
                    aria-pressed={qi === i}
                    className={`w-full text-left flex items-center gap-3 rounded-2xl p-3 border transition-colors ${qi === i ? 'bg-ink-950 text-[#F6F4EE] border-ink-950' : 'border-ink-950/10 hover:border-ink-950/30'}`}
                  >
                    <span className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-extrabold ${qi === i ? 'bg-brand-mist text-ink-950' : 'bg-white text-ink-950 border border-ink-950/10'}`} aria-hidden="true">{q.name.charAt(0)}</span>
                    <span className="min-w-0">
                      <span className="block font-bold text-[14px]">{q.name}</span>
                      <span className={`block text-xs truncate ${qi === i ? 'text-white/55' : 'text-slate-500'}`}>{q.role} · <span className={qi === i ? 'text-brand-mist' : 'text-brand-deep'}>{q.company}</span></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 h-0.5 rounded-full bg-ink-950/10 overflow-hidden" aria-hidden="true">
              <m.div
                key={`${i}-${running}`}
                className="h-full bg-brand origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: running ? 1 : 0 }}
                transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {t.tags.map((tag) => <span key={tag} className="font-mono text-[10px] px-2 py-0.5 rounded-md border border-ink-950/12 text-slate-500">{tag}</span>)}
            </div>
          </figcaption>
        </figure>
      </div>
      <div className="mt-20">
        <Marquee slow items={['Available for Q3 2026', 'SaaS Platforms', 'LLM Benchmarking', 'Design Engineering', 'Remote Worldwide', 'Let’s build together']} />
      </div>
    </section>
  )
}
