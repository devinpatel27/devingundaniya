import { useCallback, useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import AboutScrolly from './components/sections/AboutScrolly'
import AiEvaluation from './components/sections/AiEvaluation'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import AppShowcase from './components/sections/AppShowcase'
import Process from './components/sections/Process'
import ProjectsStack from './components/sections/ProjectsStack'
import Services from './components/sections/Services'
import Skills from './components/sections/Skills'
import Testimonials from './components/sections/Testimonials'
import { getGsap, prefersReducedMotion } from './lib/gsap'
import { destroySmoothScroll, initSmoothScroll } from './lib/smoothScroll'

function App() {
  const [loaded, setLoaded] = useState(() => prefersReducedMotion() || window.matchMedia('(max-width: 767px)').matches)
  const finishLoading = useCallback(() => setLoaded(true), [])

  useEffect(() => {
    if (loaded) return
    // Never leave the page behind an animation that did not finish.
    const timeout = window.setTimeout(finishLoading, 3500)
    return () => window.clearTimeout(timeout)
  }, [loaded, finishLoading])

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  useEffect(() => {
    if (!loaded) return
    const { gsap, ScrollTrigger } = getGsap()
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      // Generic reveals
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            onComplete: () => gsap.set(el, { clearProps: 'transform' }),
          }
        )
      })

      // Mask line reveals
      gsap.utils.toArray('[data-mask-group]').forEach((group) => {
        const lines = group.querySelectorAll('.mask-line > span')
        if (!lines.length) return
        gsap.to(lines, {
          y: '0%',
          duration: 1,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: { trigger: group, start: 'top 85%', toggleActions: 'play none none none' },
        })
      })

      // Parallax
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.12')
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      })

      ScrollTrigger.refresh()
    })

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [loaded])

  return (
    <div className="min-h-screen bg-paper-soft text-slate-900 overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:bg-ink-950 focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-sm">
        Skip to content
      </a>
      {!loaded && <Loader onDone={finishLoading} />}
      <Cursor />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#0E1514', color: '#F6F4EE', border: '1px solid rgba(255,255,255,0.12)' },
        }}
      />
      <Navbar loaded={loaded} />
      <main id="main">
        <Hero started={loaded} />
        <AppShowcase />
        <AboutScrolly />
        <ProjectsStack />
        <AiEvaluation />
        <Skills />
        <Experience />
        <Process />
        <Services />
        <Certificates />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
