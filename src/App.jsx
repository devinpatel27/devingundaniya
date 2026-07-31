import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './components/sections/About'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Skills from './components/sections/Skills'
import TalkCTA from './components/sections/TalkCTA'
import { getGsap } from './lib/gsap'
import { destroySmoothScroll, initSmoothScroll } from './lib/smoothScroll'

function App() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap()
    initSmoothScroll()

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-animate]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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

      gsap.utils.toArray('[data-animate-left]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -36 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      gsap.utils.toArray('[data-animate-scale]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -12,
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
    <div className="min-h-screen bg-mist text-ink overflow-x-hidden">
      <div className="page-noise" aria-hidden="true" />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#10211c',
            border: '1px solid rgba(16,33,28,0.08)',
            boxShadow: '0 12px 32px rgba(16,33,28,0.06)',
          },
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Certificates />
        <TalkCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
