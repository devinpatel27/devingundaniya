import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getGsap, prefersReducedMotion } from '../gsap'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/** Live `prefers-reduced-motion` flag. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return reduced
}

/** True on devices with a precise pointer that can hover (mouse / trackpad), at desktop widths. */
export function isFinePointer() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 1024
}

/**
 * Run GSAP code scoped to a ref, with automatic cleanup (gsap.context + revert).
 * The callback receives { gsap, ScrollTrigger, mm } where mm is a gsap.matchMedia()
 * already bound to the context — use it for desktop-only pins:
 *   mm.add('(min-width: 1024px)', () => { ... })
 * Skipped entirely when the user prefers reduced motion (pass { reduced: true } to opt in).
 */
export function useGsap(scopeRef, callback, deps = [], { reduced = false } = {}) {
  const cb = useRef(callback)
  cb.current = callback
  useIsoLayoutEffect(() => {
    if (!scopeRef.current) return
    if (!reduced && prefersReducedMotion()) return
    const { gsap, ScrollTrigger } = getGsap()
    let mm
    const ctx = gsap.context(() => {
      mm = gsap.matchMedia()
      cb.current({ gsap, ScrollTrigger, mm })
    }, scopeRef)
    return () => {
      mm?.revert()
      ctx.revert()
    }
  }, deps)
}
