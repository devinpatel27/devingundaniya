import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function getGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return { gsap, ScrollTrigger }
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function fadeUp(targets, vars = {}) {
  const { gsap } = getGsap()
  if (prefersReducedMotion()) {
    return gsap.set(targets, { clearProps: 'all' })
  }
  return gsap.from(targets, {
    opacity: 0,
    y: 48,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.08,
    ...vars,
  })
}

export function revealOnScroll(scope, selector = '[data-reveal]', options = {}) {
  const { gsap } = getGsap()
  const root = typeof scope === 'string' ? document.querySelector(scope) : scope
  if (!root) return
  if (prefersReducedMotion()) return

  const elements = root.querySelectorAll(selector)
  elements.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: (options.stagger ?? 0.06) * Math.min(i, 4),
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    )
  })
}
