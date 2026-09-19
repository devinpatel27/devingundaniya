import { useEffect, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import Logo from './Logo'
import Magnetic from './Magnetic'
import ScrollLink from './ScrollLink'
import { getGsap } from '../lib/gsap'
import { getLenis, scrollToId } from '../lib/smoothScroll'

const navLinks = [
  { label: 'Manifesto', to: 'about', index: '01' },
  { label: 'Work', to: 'projects', index: '02' },
  { label: 'AI Lab', to: 'ai-eval', index: '03' },
  { label: 'Stack', to: 'skills', index: '04' },
  { label: 'Journey', to: 'experience', index: '05' },
  { label: 'Contact', to: 'contact', index: '06' },
]

const menuLinks = [{ label: 'Home', to: 'hero', index: '00' }, ...navLinks]

export default function Navbar({ loaded }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('hero')
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true })
      )
    }
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!loaded) return
    const { gsap } = getGsap()
    gsap.fromTo('.site-nav-inner', { y: -32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 })
  }, [loaded])

  useEffect(() => {
    const ids = ['hero', ...navLinks.map((l) => l.to)]
    const onScroll = () => {
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(100, (y / total) * 100) : 0)
      setScrolled(y > 40)
      let cur = 'hero'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) cur = id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll + pause Lenis while the fullscreen menu is open
  useEffect(() => {
    const lenis = getLenis()
    if (isOpen) {
      document.body.classList.add('menu-open')
      try { lenis?.stop() } catch { /* noop */ }
    } else {
      document.body.classList.remove('menu-open')
      try { lenis?.start() } catch { /* noop */ }
    }
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  // Close first (restarts Lenis), then scroll — scrolling while Lenis is stopped is a no-op
  const handleNav = (to) => {
    setIsOpen(false)
    window.setTimeout(() => scrollToId(to, -72), 90)
  }

  const toggleMenu = (e) => {
    // Drop the sticky tap-focus ring seen on mobile after opening/closing
    e.currentTarget.blur()
    setIsOpen((v) => !v)
  }

  return (
    <>
      <div className="scroll-progress-bar pointer-events-none" style={{ width: `${progress}%` }} aria-hidden="true" />

      <header className="fixed top-0 left-0 right-0 z-[90]">
        <div
          className={`site-nav-inner transition-all duration-500 ${
            scrolled || isOpen ? 'bg-ink-950/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent border-b border-transparent'
          }`}
        >
          <div className="container-wide flex items-center justify-between gap-3 h-16 sm:h-[76px]">
            <ScrollLink to="hero" className="flex min-w-0 items-center gap-2.5 group" aria-label="Back to top">
              <Logo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl object-cover ring-1 ring-white/15" />
              <span className="leading-none min-w-0">
                <span className="display-font block whitespace-nowrap text-sm sm:text-[15px] font-bold text-[#F6F4EE] tracking-tight">Devin Gundaniya</span>
                <span className="mono-font block whitespace-nowrap text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.24em] text-brand-mist mt-1">AI · FULL-STACK</span>
              </span>
            </ScrollLink>

            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
              {navLinks.slice(0, 5).map((l) => (
                <ScrollLink
                  key={l.to}
                  to={l.to}
                  className={`link-sweep font-mono text-[12px] tracking-[0.14em] uppercase transition-colors ${
                    active === l.to ? 'text-brand-mist' : 'text-white/60 hover:text-white'
                  }`}
                  data-active={active === l.to}
                >
                  <span className="opacity-40 mr-1.5 text-[10px]">{l.index}</span>{l.label}
                </ScrollLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden md:flex items-center gap-2 font-mono text-[11px] text-white/50 tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {time ? `${time} IST` : 'IND · OPEN'}
              </span>
              <Magnetic>
                <ScrollLink to="contact" className="hidden sm:inline-flex">
                  <span className="btn-ink !py-2.5 !px-5 text-[13px]">
                    Let&apos;s Talk <FiArrowUpRight size={15} />
                  </span>
                </ScrollLink>
              </Magnetic>
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-controls="fullscreen-menu"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden h-11 w-11 rounded-full border border-white/15 bg-white/5 text-white flex flex-col items-center justify-center gap-[5px] backdrop-blur [touch-action:manipulation]"
              >
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
              </button>
              <button
                type="button"
                onClick={toggleMenu}
                className="hidden lg:inline-flex font-mono text-[12px] uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors"
                aria-expanded={isOpen}
                aria-controls="fullscreen-menu"
              >
                {isOpen ? 'Close' : 'Menu'} +
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen menu — pure CSS transition so open/close can never desync */}
      <div
        id="fullscreen-menu"
        className={`fixed inset-0 z-[80] bg-ink-950 noise transition-[clip-path,visibility] duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? 'visible' : 'invisible pointer-events-none'
        }`}
        style={{ clipPath: isOpen ? 'inset(0% 0 0% 0)' : 'inset(0 0 100% 0)' }}
        aria-hidden={!isOpen}
      >
        <div className="h-full overflow-y-auto">
          <div className="min-h-full flex flex-col justify-end pb-8 pt-24 container-wide">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40 mb-5">Navigation — Select a chapter</p>
            <nav className="flex flex-col" aria-label="Fullscreen">
              {menuLinks.map((l, i) => (
                <button
                  key={l.to}
                  type="button"
                  onClick={() => handleNav(l.to)}
                  tabIndex={isOpen ? 0 : -1}
                  style={{ transitionDelay: isOpen ? `${140 + i * 55}ms` : '0ms' }}
                  className={`group flex w-full items-baseline gap-4 py-2 sm:py-3 border-t border-white/10 last:border-b text-left transition-all duration-500 [touch-action:manipulation] ${
                    isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  <span className="font-mono text-xs text-brand-mist">{l.index}</span>
                  <span className="display-font text-[clamp(1.9rem,8vw,4.5rem)] font-extrabold leading-none text-[#F6F4EE] group-hover:text-brand-mist group-active:text-brand-mist transition-colors duration-300">
                    {l.label}
                  </span>
                  <FiArrowUpRight className="ml-auto shrink-0 self-center text-white/30 group-hover:text-brand-mist transition-colors" size={26} />
                </button>
              ))}
            </nav>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-white/50">
              <a className="underline underline-offset-4 hover:text-white py-1" href="mailto:hello@devingundaniya.com">hello@devingundaniya.com</a>
              <span aria-hidden="true">·</span>
              <a className="underline underline-offset-4 hover:text-white py-1" href="https://github.com/devinpatel27" target="_blank" rel="noreferrer">GitHub</a>
              <span aria-hidden="true">·</span>
              <a className="underline underline-offset-4 hover:text-white py-1" href="https://linkedin.com/in/devin-gundaniya" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
