import { useEffect, useRef } from 'react'
import { getGsap } from '../lib/gsap'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'

/**
 * First-visit intro (~1.4 s, once per session; App skips it on mobile and reduced motion).
 * Engine: GSAP. The counter is written straight to the DOM — no React re-render per frame.
 */
export default function Loader({ onDone }) {
  const rootRef = useRef(null)
  const numRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    lockScroll('loader')
    const { gsap } = getGsap()
    const obj = { v: 0 }
    const finish = () => { unlockScroll('loader'); onDone?.() }

    const ctx = gsap.context(() => {
      gsap.fromTo('.loader-line .split-inner', { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.07, ease: 'expo.out' })
      gsap.to(obj, {
        v: 100,
        duration: 1,
        ease: 'power2.inOut',
        onUpdate: () => {
          const n = Math.round(obj.v)
          if (numRef.current) numRef.current.textContent = String(n).padStart(3, '0')
          if (barRef.current) barRef.current.style.transform = `scaleX(${n / 100})`
        },
        onComplete: () => {
          gsap.timeline({ onComplete: finish })
            .to('.loader-inner', { y: -24, autoAlpha: 0, duration: 0.35, ease: 'power2.in' })
            .to(rootRef.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.75, ease: 'expo.inOut' }, '-=0.1')
            .set(rootRef.current, { display: 'none' })
        },
      })
    }, rootRef)

    return () => { ctx.revert(); unlockScroll('loader') }
  }, [onDone])

  return (
    <div ref={rootRef} className="loader-curtain noise" style={{ clipPath: 'inset(0 0 0% 0)' }} role="status" aria-label="Loading portfolio">
      <div className="loader-inner w-full" aria-hidden="true">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <p className="folio text-brand-mist mb-4">00 — Folio 2026</p>
            <div className="display-font text-[#F6F4EE] text-4xl sm:text-6xl font-extrabold leading-none">
              <span className="loader-line split-word block"><span className="split-inner">Devin Gundaniya</span></span>
              <span className="loader-line split-word block"><span className="split-inner serif-accent font-normal text-brand-mist">engineering intelligence</span></span>
            </div>
          </div>
          <div ref={numRef} className="display-font text-6xl sm:text-8xl font-extrabold text-[#F6F4EE]/90 tabular-nums leading-none">000</div>
        </div>
        <div className="h-px w-full bg-white/15 overflow-hidden">
          <div ref={barRef} className="h-full w-full origin-left bg-brand-mist" style={{ transform: 'scaleX(0)' }} />
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span>Full-stack · AI Eval</span>
          <span className="hidden sm:block">React — Python — Docker — LLMs</span>
          <span>Calibrating</span>
        </div>
      </div>
    </div>
  )
}
