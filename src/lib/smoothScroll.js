import Lenis from 'lenis'
import { getGsap, prefersReducedMotion } from './gsap'

/**
 * One shared Lenis instance, synchronised with GSAP ScrollTrigger.
 * - Skipped entirely for prefers-reduced-motion (native scrolling).
 * - Scroll locking goes through lockScroll()/unlockScroll() with named reasons,
 *   so overlapping overlays (menu, modal, game, loader) can't undo each other.
 */
let lenisInstance = null
const locks = new Set()

export function initSmoothScroll() {
  if (lenisInstance || prefersReducedMotion()) return lenisInstance

  const { gsap, ScrollTrigger } = getGsap()

  // Light, responsive smoothing: a high lerp keeps the page close to the wheel so it never feels
  // like it is lagging behind. Touch devices keep native scrolling (smoothTouch is off by default).
  lenisInstance = new Lenis({
    lerp: 0.16,
    smoothWheel: true,
    wheelMultiplier: 1,
  })

  lenisInstance.on('scroll', ScrollTrigger.update)

  const ticker = (time) => {
    lenisInstance?.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)
  lenisInstance._ticker = ticker

  if (locks.size) lenisInstance.stop()
  return lenisInstance
}

export function getLenis() {
  return lenisInstance
}

export function destroySmoothScroll() {
  if (!lenisInstance) return
  const { gsap } = getGsap()
  if (lenisInstance._ticker) gsap.ticker.remove(lenisInstance._ticker)
  lenisInstance.destroy()
  lenisInstance = null
}

function applyLock() {
  const locked = locks.size > 0
  document.documentElement.classList.toggle('scroll-locked', locked)
  try {
    if (locked) lenisInstance?.stop()
    else lenisInstance?.start()
  } catch { /* noop */ }
}

/** Lock page scrolling for a named reason (e.g. 'menu', 'modal', 'game', 'loader'). */
export function lockScroll(reason) {
  locks.add(reason)
  applyLock()
}

/** Release one named lock; scrolling resumes only when no locks remain. */
export function unlockScroll(reason) {
  locks.delete(reason)
  applyLock()
}

export function scrollToId(id, offset = -80) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.2 })
    return
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 })
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
