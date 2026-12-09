import { useRef } from 'react'
import { chapter } from '../data/site'
import { useGsap } from '../lib/motion/hooks'
import SplitText from '../lib/motion/SplitText'

/**
 * Editorial chapter heading: running folio ("§ 05 — Work"), split-word title with a serif
 * accent, an optional margin note, and a hairline that draws in.
 * Engine: GSAP ScrollTrigger (word reveal + hairline). Text is fully visible without JS / reduced motion.
 */
export default function ChapterHead({ id, title, accent, note, dark = false, className = '', children }) {
  const ref = useRef(null)
  const ch = chapter(id)

  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } })
    tl.from(ref.current.querySelectorAll('.split-inner'), { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06 })
      .from(ref.current.querySelector('.chapter-folio'), { autoAlpha: 0, x: -12, duration: 0.6 }, 0)
      .from(ref.current.querySelector('.chapter-rule'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.2, ease: 'expo.inOut' }, 0.1)
      .from(ref.current.querySelectorAll('.chapter-note'), { autoAlpha: 0, y: 14, duration: 0.8, ease: 'power3.out' }, 0.35)
  }, [])

  return (
    <header ref={ref} className={`mb-12 sm:mb-16 ${className}`}>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] items-end gap-6 lg:gap-12">
        <div className="min-w-0">
          {ch && (
            <p className={`chapter-folio folio ${dark ? 'text-brand-mist' : 'text-brand-deep'}`}>
              {ch.n} — {ch.label}
            </p>
          )}
          <h2 className={`mt-5 display-font font-extrabold text-display-lg text-balance ${dark ? 'text-[#F6F4EE]' : 'text-ink-950'}`}>
            <SplitText text={title} />
            {accent && (
              <>
                {' '}
                <SplitText text={accent} className={`serif-accent font-normal ${dark ? 'text-brand-mist' : 'text-brand'}`} />
              </>
            )}
          </h2>
        </div>
        {(note || children) && (
          <div className={`chapter-note text-[15px] leading-relaxed lg:pb-2 ${dark ? 'text-white/55' : 'text-slate-600'}`}>
            {note && <p>{note}</p>}
            {children}
          </div>
        )}
      </div>
      <div className={`chapter-rule mt-8 sm:mt-10 h-px w-full ${dark ? 'bg-white/15' : 'bg-ink-950/15'}`} aria-hidden="true" />
    </header>
  )
}
