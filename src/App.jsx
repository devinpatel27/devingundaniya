import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import About from './components/sections/About'
import AiEvaluation from './components/sections/AiEvaluation'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Process from './components/sections/Process'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Skills from './components/sections/Skills'
import Testimonials from './components/sections/Testimonials'
import { getGsap } from './lib/gsap'
import { destroySmoothScroll, initSmoothScroll } from './lib/smoothScroll'

function App() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap()
    initSmoothScroll()

    const ctx = gsap.context(() => {
      // Animate generic elements with [data-animate]
      gsap.utils.toArray('[data-animate]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
            onComplete: () => {
              gsap.set(el, { clearProps: 'opacity,transform' })
            },
          }
        )
      })

      // Parallax layers
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -10,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    })

    return () => {
      ctx.revert()
      destroySmoothScroll()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-300">
      <div className="page-noise" aria-hidden="true" />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0c1216',
            color: '#f1f5f9',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.6)',
          },
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <AiEvaluation />
        <About />
        <Projects />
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
