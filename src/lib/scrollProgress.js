/**
 * One passive, rAF-throttled scroll listener for the whole page.
 * Writes --scroll-progress (0..1) on <html> so progress bars/rings can animate in CSS
 * without React re-renders, and lets components subscribe to coarse changes.
 */
const subscribers = new Set()
let started = false
let state = { y: 0, progress: 0 }

function measure() {
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  state = { y, progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0 }
  document.documentElement.style.setProperty('--scroll-progress', state.progress.toFixed(4))
  subscribers.forEach((fn) => fn(state))
}

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  let raf = 0
  const onScroll = () => {
    if (raf) return
    raf = requestAnimationFrame(() => { raf = 0; measure() })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  measure()
}

/** Subscribe to { y, progress }. Returns an unsubscribe function. */
export function onScrollProgress(fn) {
  start()
  subscribers.add(fn)
  fn(state)
  return () => subscribers.delete(fn)
}
