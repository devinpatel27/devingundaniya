import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'
import { chapters, contact, primaryNav, socials } from '../data/site'
import { getGsap } from '../lib/gsap'
import { ease } from '../lib/motion/ease'
import { onScrollProgress } from '../lib/scrollProgress'
import { lockScroll, scrollToId, unlockScroll } from '../lib/smoothScroll'

/**
 * Engines: GSAP for the one-off entrance; Framer Motion for the sliding active
 * indicator (layoutId) and the menu's staggered links. Progress bar is pure CSS
 * driven by --scroll-progress (see lib/scrollProgress.js).
 */
export default function Navbar({ loaded }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [hovered, setHovered] = useState(null)
  const [time, setTime] = useState('')

  // One IST clock for the whole site
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }))
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!loaded) return
    const { gsap } = getGsap()
    gsap.fromTo('.site-nav-inner', { y: -32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.1 })
  }, [loaded])

  // Background change once scrolled (re-renders only when the boolean flips)
  useEffect(() => onScrollProgress(({ y }) => setScrolled(y > 40)), [])

  // Active chapter via IntersectionObserver; sections are lazy so we re-scan until all exist.
  useEffect(() => {
    const ids = ['hero', ...chapters.map((c) => c.id)]
    const seen = new Set()
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    const scan = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && !seen.has(id)) { seen.add(id); io.observe(el) }
      })
      return seen.size === ids.length
    }
    let tries = 0
    const timer = window.setInterval(() => { if (scan() || ++tries > 20) window.clearInterval(timer) }, 500)
    scan()
    return () => { window.clearInterval(timer); io.disconnect() }
  }, [])

  // Shared scroll lock + Esc while the menu is open
  useEffect(() => {
    if (!isOpen) return
    lockScroll('menu')
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { unlockScroll('menu'); window.removeEventListener('keydown', onKey) }
  }, [isOpen])

  const navTo = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setIsOpen(false)
    // Wait one frame so the menu's scroll lock is released before scrolling
    window.setTimeout(() => {
      scrollToId(id, -72)
      window.history.replaceState(null, '', `#${id}`)
    }, 60)
  }

  const toggleMenu = (e) => {
    e.currentTarget.blur()
    setIsOpen((v) => !v)
  }

  const pill = hovered ?? active

  return (
    <>
      <div className="scroll-progress-bar pointer-events-none" aria-hidden="true" />

      <header className="fixed top-0 left-0 right-0 z-[90]">
        <div
          className={`site-nav-inner transition-[background-color,border-color] duration-500 ${
            scrolled || isOpen ? 'bg-ink-950/95 border-b border-white/10' : 'bg-transparent border-b border-transparent'
          }`}
        >
          <div className="container-wide flex items-center justify-between gap-3 h-16 sm:h-[72px]">
            <ScrollLink to="hero" className="flex min-w-0 items-center gap-2.5 group" aria-label="Devin Gundaniya — back to top">
              <Logo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl object-cover ring-1 ring-white/15 transition-transform duration-500 group-hover:rotate-[-8deg]" />
              <span className="leading-none min-w-0">
                <span className="display-font block whitespace-nowrap text-sm sm:text-[15px] font-bold text-[#F6F4EE] tracking-tight">Devin Gundaniya</span>
                <span className="mono-font block whitespace-nowrap text-[9px] sm:text-[10px] tracking-[0.2em] text-brand-mist mt-1">AI · FULL-STACK</span>
              </span>
            </ScrollLink>

            <nav className="hidden xl:block" aria-label="Primary">
              <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1" onMouseLeave={() => setHovered(null)}>
                {primaryNav.map((c) => (
                  <li key={c.id} className="relative">
                    {pill === c.id && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-brand-mist/40"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                      />
                    )}
                    <a
                      href={`#${c.id}`}
                      onClick={(e) => navTo(e, c.id)}
                      onMouseEnter={() => setHovered(c.id)}
                      aria-current={active === c.id ? 'true' : undefined}
                      className={`relative z-10 flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-full whitespace-nowrap font-mono text-[11.5px] tracking-[0.14em] uppercase transition-colors ${
                        active === c.id ? 'text-brand-mist' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <span className="opacity-40 text-[10px]">{c.n}</span>{c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden xl:flex items-center gap-2 font-mono text-[11px] text-white/50 tracking-wider" aria-label={`Local time in India ${time}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                {time ? `${time} IST` : 'IST'}
              </span>
                <a href="#contact" onClick={(e) => navTo(e, 'contact')} className="hidden sm:inline-flex btn-ink !py-2.5 !px-5 text-[13px]" data-cursor-label="Say hi">
                  Let&apos;s Talk <FiArrowUpRight size={15} />
                </a>
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-controls="fullscreen-menu"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                className="h-11 w-11 lg:w-auto lg:px-4 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center gap-2.5 [touch-action:manipulation] hover:border-brand-mist/60 transition-colors"
              >
                <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-[0.18em]">{isOpen ? 'Close' : 'Menu'}</span>
                <span className="relative flex h-3.5 w-5 flex-col justify-between" aria-hidden="true">
                  <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
                  <span className={`block h-[1.5px] w-5 bg-current transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                  <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen chapter menu */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            id="fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[80] bg-ink-950 noise"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: ease.inOutQuart }}
          >
            <div className="absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
            <div className="relative h-full overflow-y-auto" data-lenis-prevent>
              <div className="min-h-full container-wide grid lg:grid-cols-[1fr_320px] gap-10 items-end pb-8 pt-24">
                <nav aria-label="Chapters">
                  <p className="folio text-white/40 mb-5">Index — select a chapter</p>
                  <ul>
                    {chapters.map((c, i) => (
                      <m.li
                        key={c.id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.18 + i * 0.045, duration: 0.6, ease: ease.outExpo }}
                        className="border-t border-white/10 last:border-b"
                      >
                        <a
                          href={`#${c.id}`}
                          onClick={(e) => navTo(e, c.id)}
                          className="group flex items-baseline gap-4 py-2 sm:py-2.5"
                        >
                          <span className="font-mono text-xs text-brand-mist w-6">{c.n}</span>
                          <span className={`display-font text-[clamp(1.8rem,6.5vw,4rem)] font-extrabold leading-none transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-brand-mist ${active === c.id ? 'text-brand-mist' : 'text-[#F6F4EE]'}`}>
                            {c.label}
                          </span>
                          <FiArrowUpRight className="ml-auto shrink-0 self-center text-white/30 group-hover:text-brand-mist group-hover:rotate-45 transition-all duration-500" size={26} />
                        </a>
                      </m.li>
                    ))}
                  </ul>
                </nav>
                <m.aside
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="font-mono text-xs text-white/55 space-y-4 lg:pb-2"
                >
                  <p className="text-white/35 uppercase tracking-[0.24em] text-[10px]">Reach me</p>
                  <a className="block text-white hover:text-brand-mist text-sm" href={`mailto:${contact.email}`}>{contact.email}</a>
                  <a className="block hover:text-white" href={contact.phoneHref}>{contact.phone}</a>
                  <div className="flex gap-4 pt-2">
                    {socials.filter((s) => s.label !== 'Email').map((s) => (
                      <a key={s.label} className="underline underline-offset-4 hover:text-white" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                    ))}
                    <a className="underline underline-offset-4 hover:text-white" href={contact.resume} target="_blank" rel="noreferrer">Résumé</a>
                  </div>
                  <p className="pt-4 text-white/35">{contact.location} · {time} IST</p>
                </m.aside>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
