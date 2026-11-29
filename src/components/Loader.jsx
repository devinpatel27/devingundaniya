import { useEffect, useRef, useState } from 'react'
import { getGsap, prefersReducedMotion } from '../lib/gsap'

export default function Loader({ onDone }) {
  const rootRef = useRef(null)
  const numRef = useRef(null)
  const barRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.body.classList.add('loader-locked')
    const { gsap } = getGsap()
    const reduced = prefersReducedMotion()

    const obj = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.loader-line span',
        { y: '110%' },
        { y: '0%', duration: reduced ? 0 : 0.9, stagger: 0.08, ease: 'power3.out' }
      )
      gsap.to(obj, {
        v: 100,
        duration: reduced ? 0.2 : 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          const n = Math.round(obj.v)
          setCount(n)
          if (barRef.current) barRef.current.style.transform = `scaleX(${n / 100})`
        },
        onComplete: () => {
          if (reduced) {
            document.body.classList.remove('loader-locked')
            onDone?.()
            return
          }
          gsap
            .timeline({ onComplete: () => {
              document.body.classList.remove('loader-locked')
              onDone?.()
            }})
            .to('.loader-inner', { y: -24, autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
            .to(rootRef.current, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, '-=0.1')
            .set(rootRef.current, { display: 'none' })
        },
      })
    }, rootRef)

    return () => {
      ctx.revert()
      document.body.classList.remove('loader-locked')
    }
  }, [onDone])

  return (
    <div ref={rootRef} className="loader-curtain noise" role="status" aria-label="Loading portfolio">
      <div className="loader-inner w-full">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brand-mist mb-3">
              Portfolio © 2026
            </p>
            <div className="display-font text-[#F6F4EE] text-4xl sm:text-6xl font-extrabold leading-none" aria-hidden="true">
              <span className="loader-line mask-line"><span>Devin Gundaniya</span></span>
              <span className="loader-line mask-line"><span className="serif-accent font-normal text-brand-mist">engineering intelligence</span></span>
            </div>
          </div>
          <div ref={numRef} className="display-font text-6xl sm:text-8xl font-extrabold text-[#F6F4EE]/90 tabular-nums leading-none">
            {count}
          </div>
        </div>
        <div className="h-px w-full bg-white/15 overflow-hidden">
          <div ref={barRef} className="h-full w-full origin-left bg-brand-mist" style={{ transform: 'scaleX(0)' }} />
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span>Full-stack · AI Eval</span>
          <span className="hidden sm:block">React — Python — Docker — LLMs</span>
          <span>Loading experience</span>
        </div>
      </div>
    </div>
  )
}
