import { useEffect, useRef, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'
import { getGsap } from '../lib/gsap'
import { getLenis } from '../lib/smoothScroll'

const navLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Experience', to: 'experience' },
  { label: 'Skills', to: 'skills' },
  { label: 'Services', to: 'services' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const drawerRef = useRef(null)
  const overlayRef = useRef(null)
  const linksRef = useRef(null)
  const hasOpened = useRef(false)

  useEffect(() => {
    const { gsap } = getGsap()
    gsap.fromTo(
      '.site-nav',
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    )

    const sectionIds = navLinks.map((l) => l.to)
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let current = 'hero'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 120) current = id
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const { gsap } = getGsap()
    const drawer = drawerRef.current
    const overlay = overlayRef.current
    const linkEls = linksRef.current ? Array.from(linksRef.current.children) : []
    const lenis = getLenis()

    if (!drawer || !overlay) return

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (isOpen) {
      hasOpened.current = true
      document.body.classList.add('menu-open')
      try {
        lenis?.stop()
      } catch {
        /* ignore */
      }

      overlay.style.pointerEvents = 'auto'
      drawer.style.pointerEvents = 'auto'

      gsap.set(overlay, { autoAlpha: 0 })
      if (linkEls.length) gsap.set(linkEls, { opacity: 0, x: 24 })

      tl.to(overlay, { autoAlpha: 1, duration: 0.25 }, 0).fromTo(
        drawer,
        { x: '100%' },
        { x: '0%', duration: 0.45 },
        0
      )
      if (linkEls.length) {
        tl.to(linkEls, { opacity: 1, x: 0, duration: 0.35, stagger: 0.05 }, 0.15)
      }
    } else if (hasOpened.current) {
      document.body.classList.remove('menu-open')
      try {
        lenis?.start()
      } catch {
        /* ignore */
      }

      tl.to(overlay, { autoAlpha: 0, duration: 0.2, ease: 'power2.in' }, 0).to(
        drawer,
        {
          x: '100%',
          duration: 0.35,
          ease: 'power2.in',
          onComplete: () => {
            overlay.style.pointerEvents = 'none'
            drawer.style.pointerEvents = 'none'
          },
        },
        0
      )
    } else {
      overlay.style.pointerEvents = 'none'
      drawer.style.pointerEvents = 'none'
    }

    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      tl.kill()
      if (!isOpen) {
        document.body.classList.remove('menu-open')
        try {
          lenis?.start()
        } catch {
          /* ignore */
        }
      }
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <nav
        className={`site-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/92 backdrop-blur-xl border-b border-black/5 shadow-soft' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <ScrollLink to="hero" className="cursor-pointer" onClick={closeMenu}>
              <div className="flex items-center gap-2.5">
                <Logo className="w-10 h-10" />
                <span className="display-font font-bold text-ink text-lg hidden sm:block tracking-tight">
                  Devin Gundaniya
                </span>
              </div>
            </ScrollLink>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  className={`cursor-pointer px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeSection === link.to ? 'brand-soft' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </ScrollLink>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <ScrollLink to="contact" className="hidden lg:block">
                <span className="btn-primary text-sm px-5 py-2.5">Hire Me</span>
              </ScrollLink>

              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className="lg:hidden p-2.5 rounded-xl text-ink hover:bg-brand-soft transition-colors"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay + drawer — always mounted for GSAP */}
      <div
        ref={overlayRef}
        className="lg:hidden fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px]"
        style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        onClick={closeMenu}
        aria-hidden={!isOpen}
      />

      <aside
        ref={drawerRef}
        className="lg:hidden fixed top-0 right-0 z-[70] h-[100dvh] w-[min(88vw,360px)] bg-white shadow-soft flex flex-col"
        style={{ transform: 'translateX(100%)', pointerEvents: 'none' }}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-black/5">
          <div className="flex items-center gap-2.5">
            <Logo className="w-9 h-9" />
            <span className="display-font font-bold text-ink">Menu</span>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            className="p-2 rounded-xl text-ink hover:bg-brand-soft transition-colors"
            aria-label="Close menu"
          >
            <HiX size={22} />
          </button>
        </div>

        <div ref={linksRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={`block w-full text-left px-4 py-3.5 rounded-2xl font-semibold transition-colors ${
                activeSection === link.to
                  ? 'brand-soft'
                  : 'text-ink-soft hover:bg-mist hover:text-ink'
              }`}
            >
              {link.label}
            </ScrollLink>
          ))}
        </div>

        <div className="p-4 border-t border-black/5">
          <ScrollLink to="contact" onClick={closeMenu} className="block w-full">
            <span className="btn-primary w-full text-sm py-3.5">Hire Me</span>
          </ScrollLink>
        </div>
      </aside>
    </>
  )
}
