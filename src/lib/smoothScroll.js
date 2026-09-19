import Lenis from 'lenis'
import { getGsap } from './gsap'

let lenisInstance = null

export function initSmoothScroll() {
  if (lenisInstance) return lenisInstance

  const { gsap, ScrollTrigger } = getGsap()

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  })

  lenisInstance.on('scroll', ScrollTrigger.update)

  const ticker = (time) => {
    lenisInstance?.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  lenisInstance._ticker = ticker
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

export function scrollToId(id, offset = -80) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.2 })
    return
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: 'smooth' })
}
