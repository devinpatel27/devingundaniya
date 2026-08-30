import { useEffect, useRef, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'
import { getGsap } from '../lib/gsap'
import { getLenis } from '../lib/smoothScroll'

const navLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'AI Eval', to: 'ai-eval' },
  { label: 'About', to: 'about' },
  { label: 'Projects', to: 'projects' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Process', to: 'process' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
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
      const currentScroll = window.scrollY
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, (currentScroll / totalScroll) * 100))
      }
      setScrolled(currentScroll > 30)

      let current = 'hero'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 140) current = id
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
        tl.to(linkEls, { opacity: 1, x: 0, duration: 0.35, stagger: 0.04 }, 0.12)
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
      {/* Top Scroll Progress Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <nav
        className={`site-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-950/85 backdrop-blur-xl border-b border-white/10 shadow-glass py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <ScrollLink to="hero" className="cursor-pointer group flex items-center gap-3" onClick={closeMenu}>
              <div className="relative">
                <div className="absolute -inset-1 bg-emerald-500/30 rounded-xl blur-sm group-hover:bg-emerald-400/50 transition-all duration-300" />
                <Logo className="w-10 h-10 relative z-10" />
              </div>
              <div className="flex flex-col">
                <span className="display-font font-bold text-slate-100 text-lg tracking-tight group-hover:text-emerald-400 transition-colors">
                  Devin Gundaniya
                </span>
                <span className="text-[11px] font-mono text-emerald-400 tracking-wider hidden sm:block">
                  AI & FULL STACK ENG
                </span>
              </div>
            </ScrollLink>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1 bg-dark-900/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = activeSection === link.to
                return (
                  <ScrollLink
                    key={link.to}
                    to={link.to}
                    className={`cursor-pointer px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-emerald-500 text-dark-950 font-semibold shadow-glow'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </ScrollLink>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="/Devin_Gundaniya.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-300 border border-white/15 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-200"
              >
                Resume
              </a>

              <ScrollLink to="contact" className="hidden md:block">
                <span className="btn-primary text-xs !py-2.5 !px-5 shadow-glow">
                  Let&apos;s Talk <FiArrowUpRight size={14} />
                </span>
              </ScrollLink>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className="xl:hidden p-2.5 rounded-xl text-slate-200 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-emerald-400 transition-colors"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop Overlay */}
      <div
        ref={overlayRef}
        className="xl:hidden fixed inset-0 z-[60] bg-dark-950/80 backdrop-blur-md"
        style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        onClick={closeMenu}
        aria-hidden={!isOpen}
      />

      {/* Mobile Drawer */}
      <aside
        ref={drawerRef}
        className="xl:hidden fixed top-0 right-0 z-[70] h-[100dvh] w-[min(90vw,380px)] bg-dark-900 border-l border-white/10 shadow-2xl flex flex-col justify-between"
        style={{ transform: 'translateX(100%)', pointerEvents: 'none' }}
        aria-hidden={!isOpen}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Logo className="w-9 h-9" />
              <div>
                <span className="display-font font-bold text-slate-100 block text-base">
                  Devin Gundaniya
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Navigation</span>
              </div>
            </div>
            <button
              type="button"
              onClick={closeMenu}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <HiX size={22} />
            </button>
          </div>

          {/* Links List */}
          <div ref={linksRef} className="px-5 py-6 space-y-1.5 overflow-y-auto max-h-[calc(100dvh-220px)]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.to
              return (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  onClick={closeMenu}
                  className={`block w-full text-left px-4 py-3.5 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                  </div>
                </ScrollLink>
              )
            })}
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-6 border-t border-white/10 space-y-3 bg-dark-950/50">
          <div className="flex gap-2">
            <a
              href="https://github.com/devinpatel27"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 transition-colors text-xs font-semibold gap-1.5"
            >
              <FiGithub size={15} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/devin-gundaniya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 transition-colors text-xs font-semibold gap-1.5"
            >
              <FiLinkedin size={15} /> LinkedIn
            </a>
          </div>

          <ScrollLink to="contact" onClick={closeMenu} className="block w-full">
            <span className="btn-primary w-full text-sm !py-3.5 justify-center">
              Let&apos;s Work Together <FiArrowUpRight size={16} />
            </span>
          </ScrollLink>
        </div>
      </aside>
    </>
  )
}
