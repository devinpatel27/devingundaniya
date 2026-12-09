import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import MobileDock from './components/MobileDock'
import ScrollToTop from './components/ScrollToTop'
import Hero from './components/sections/Hero'
import { getGsap, prefersReducedMotion } from './lib/gsap'
import MotionProvider from './lib/motion/MotionProvider'
import { destroySmoothScroll, initSmoothScroll } from './lib/smoothScroll'

// Everything below the first screen is code-split and prefetched once the page is idle.
const sectionImports = {
  AboutScrolly: () => import('./components/sections/AboutScrolly'),
  Expertise: () => import('./components/sections/Expertise'),
  Skills: () => import('./components/sections/Skills'),
  Experience: () => import('./components/sections/Experience'),
  Work: () => import('./components/sections/Work'),
  GameArcade: () => import('./components/sections/GameArcade'),
  AiEvaluation: () => import('./components/sections/AiEvaluation'),
  Testimonials: () => import('./components/sections/Testimonials'),
  Contact: () => import('./components/sections/Contact'),
  Footer: () => import('./components/Footer'),
}
const AboutScrolly = lazy(sectionImports.AboutScrolly)
const Expertise = lazy(sectionImports.Expertise)
const Skills = lazy(sectionImports.Skills)
const Experience = lazy(sectionImports.Experience)
const Work = lazy(sectionImports.Work)
const GameArcade = lazy(sectionImports.GameArcade)
const AiEvaluation = lazy(sectionImports.AiEvaluation)
const Testimonials = lazy(sectionImports.Testimonials)
const Contact = lazy(sectionImports.Contact)
const Footer = lazy(sectionImports.Footer)

/**
 * Generic scroll reveal for any [data-reveal] element, including ones inside lazily loaded
 * sections (a MutationObserver picks them up). Engine: GSAP ScrollTrigger.batch.
 */
function useScrollReveals(enabled, rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!enabled || !root || prefersReducedMotion()) return
    const { gsap, ScrollTrigger } = getGsap()
    const triggers = []

    const setup = () => {
      const fresh = [...root.querySelectorAll('[data-reveal]:not([data-reveal-ready])')]
      if (!fresh.length) return
      fresh.forEach((el) => el.setAttribute('data-reveal-ready', ''))
      gsap.set(fresh, { opacity: 0, y: 36 })
      const show = (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform', overwrite: true })
      triggers.push(
        ...ScrollTrigger.batch(fresh, {
          start: 'top 90%',
          once: true,
          onEnter: show,
          // Jumping past an element (nav links, deep links) still reveals it
          onLeave: show,
        })
      )
      ScrollTrigger.refresh()
    }

    let t = 0
    const mo = new MutationObserver(() => { window.clearTimeout(t); t = window.setTimeout(setup, 60) })
    mo.observe(root, { childList: true, subtree: true })
    setup()

    return () => {
      mo.disconnect()
      window.clearTimeout(t)
      triggers.forEach((st) => st.kill())
    }
  }, [enabled, rootRef])
}

function SectionFallback() {
  return <div className="min-h-[60vh] bg-ink-950" aria-hidden="true" />
}

function App() {
  const [loaded, setLoaded] = useState(() => {
    if (prefersReducedMotion() || window.matchMedia('(max-width: 767px)').matches) return true
    try { return sessionStorage.getItem('intro-seen') === '1' } catch { return false }
  })
  const finishLoading = useCallback(() => {
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* noop */ }
    setLoaded(true)
  }, [])
  const rootRef = useRef(null)

  useEffect(() => {
    if (loaded) return
    // Never leave the page behind an animation that did not finish.
    const timeout = window.setTimeout(finishLoading, 2600)
    return () => window.clearTimeout(timeout)
  }, [loaded, finishLoading])

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  // Prefetch the code-split sections once the browser is idle.
  useEffect(() => {
    const idle = window.requestIdleCallback || ((fn) => window.setTimeout(fn, 1200))
    const id = idle(() => Object.values(sectionImports).forEach((load) => load()))
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id))
  }, [])

  useScrollReveals(loaded, rootRef)

  return (
    <MotionProvider>
      <div ref={rootRef} className="min-h-screen bg-paper-soft text-slate-900 overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:bg-ink-950 focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-sm">
          Skip to content
        </a>
        {!loaded && <Loader onDone={finishLoading} />}
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#0E1514', color: '#F6F4EE', border: '1px solid rgba(255,255,255,0.12)' },
          }}
        />
        <Navbar loaded={loaded} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero started={loaded} />
          <Suspense fallback={<SectionFallback />}>
            <Work />
            <GameArcade />
            <AboutScrolly />
            <Expertise />
            <Skills />
            <Experience />
            <AiEvaluation />
            <Testimonials />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <ScrollToTop />
        <MobileDock />
      </div>
    </MotionProvider>
  )
}

export default App
