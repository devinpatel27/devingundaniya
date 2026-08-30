import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import AboutScrolly from './components/sections/AboutScrolly'
import AiEvaluation from './components/sections/AiEvaluation'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Process from './components/sections/Process'
import ProjectsStack from './components/sections/ProjectsStack'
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
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            onComplete: () => {
              gsap.set(el, { clearProps: 'opacity,transform' })
            },
          }
        )
      })
    })

    return () => {
      ctx.revert()
      destroySmoothScroll()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-brand-border selection:text-brand">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#0f172a',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
          },
        }}
      />
      <Navbar />
      <main>
        <Hero />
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
