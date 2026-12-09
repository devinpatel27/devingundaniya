import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FiArrowDown, FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi'
import HeroAvatar from '../HeroAvatar'
import Marquee from '../Marquee'
import ScrollLink from '../ScrollLink'
import { contact, socials } from '../../data/site'
import { useGsap } from '../../lib/motion/hooks'
import SplitText from '../../lib/motion/SplitText'

const stats = [
  { value: 4, suffix: '+', label: 'Years', desc: 'Full-stack & AI systems' },
  { value: 30, suffix: '+', label: 'Projects', desc: 'SaaS & enterprise shipped' },
  { value: 12, suffix: '+', label: 'Benchmarks', desc: 'TerminalBench & eval' },
  { value: 99, suffix: '%', label: 'Satisfaction', desc: 'Production-grade delivery' },
]

const marqueeItems = [
  'Software Engineer', 'AI Evaluation Specialist', 'TerminalBench Tasks', 'Full-Stack SaaS Architecture',
  'React.js & Next.js', 'Python 3 & FastAPI', 'Hermetic Docker Testbeds', 'Node.js & MongoDB',
  'Deterministic Verification', 'PostgreSQL & Redis',
]

export default function Hero({ started }) {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const [copied, setCopied] = useState(false)

  // Counters start at 0 before first paint (no flash of the final value), then count on scroll.
  useGsap(sectionRef, ({ gsap }) => {
    statsRef.current.forEach((el, i) => {
      if (!el) return
      const o = { v: 0 }
      el.textContent = `0${stats[i].suffix}`
      gsap.to(o, {
        v: stats[i].value,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        onUpdate: () => { el.textContent = `${Math.round(o.v)}${stats[i].suffix}` },
      })
    })
  }, [])

  // Intro timeline (after the loader) and scroll-out parallax. Engine: GSAP. No mouse-following effects.
  useGsap(sectionRef, ({ gsap, mm }) => {
    if (!started) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('.hero-folio', { autoAlpha: 0, y: 12, duration: 0.8 })
      .from('.hero-name .split-char', { yPercent: 115, rotate: 6, duration: 1.1, stagger: 0.035 }, '-=0.6')
      .from('.hero-tagline .split-inner', { yPercent: 110, duration: 0.9, stagger: 0.06 }, '-=0.8')
      .fromTo('.hero-underline path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, '-=0.4')
      .from('.hero-fade', { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.07 }, '-=1')
      .from('.hero-portrait', { clipPath: 'inset(100% 0 0 0 round 1.6rem)', duration: 1.2, ease: 'expo.inOut' }, 0.2)

    mm.add('(min-width: 1024px)', () => {
      // Scroll-out: name drifts up and fades, portrait lags behind
      gsap.to('.hero-name', { yPercent: -18, autoAlpha: 0.25, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-portrait-wrap', { y: 90, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, [started])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(contact.email) } catch { /* noop */ }
    setCopied(true)
    toast.success(`Email copied — ${contact.email}`)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="hero" ref={sectionRef} className="relative bg-ink-950 text-[#F6F4EE] overflow-hidden noise" aria-label="Introduction">
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div
        className="hero-orb pointer-events-none absolute left-[55%] top-[10%] h-[620px] w-[620px] rounded-full opacity-70"
        style={{ background: 'radial-gradient(closest-side, rgba(20,184,166,0.32), rgba(15,118,110,0.12) 55%, transparent)' }}
        aria-hidden="true"
      />

      <div className="container-wide relative z-10 pt-28 sm:pt-32 pb-10">
        {/* Running head */}
        <div className="hero-folio flex flex-wrap items-center gap-3 mb-8 sm:mb-12">
          <span className="badge-dark"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Available for full-time &amp; freelance</span>
          <span className="hidden sm:inline-flex badge-dark !text-white/60">{contact.location} · Remote-friendly</span>
          <span className="hidden md:inline-flex ml-auto folio text-white/40">00 — Folio 2026 / Vol.01</span>
        </div>

        <p className="hero-fade font-mono text-[12px] tracking-[0.28em] uppercase text-brand-mist mb-4">Software × AI Evaluation Engineer</p>
        <h1 className="display-font font-extrabold" aria-label="Devin Gundaniya builds intelligent systems">
          <span className="hero-name block text-display-xl" aria-hidden="true">
            <SplitText text="Devin" by="chars" className="block" />
            <SplitText text="Gundaniya" by="chars" className="block tracking-[0.02em] text-transparent [-webkit-text-stroke:1.2px_rgba(246,244,238,0.85)] sm:[-webkit-text-stroke:1.5px_rgba(246,244,238,0.85)]" />
          </span>
          <span className="hero-tagline mt-3 block serif-accent font-normal text-brand-mist text-[clamp(1.8rem,4.2vw,3.6rem)] leading-[1.05]" aria-hidden="true">
            <SplitText text="builds" />{' '}
            <span className="relative inline-block">
              <SplitText text="intelligent" />
              <svg className="hero-underline absolute -bottom-2 left-0 w-full h-4 overflow-visible" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 11 C 40 3, 90 3, 120 8 S 180 14, 198 5" fill="none" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
              </svg>
            </span>{' '}
            <SplitText text="systems" />
          </span>
        </h1>

        <div className="mt-10 lg:mt-12 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_400px] gap-12 lg:gap-16 items-start">
          <div className="min-w-0">
            <p className="hero-fade max-w-xl text-white/65 text-[15px] sm:text-lg leading-relaxed">
              4+ years engineering scalable SaaS with <strong className="text-white">React, Node.js &amp; Python</strong> — and
              designing deterministic <strong className="text-white">TerminalBench benchmarks</strong> that evaluate
              frontier AI coding agents in Linux &amp; Docker.
            </p>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">

                <ScrollLink to="work" className="btn-ink text-sm" data-cursor-label="Explore">Explore the work <FiArrowUpRight size={16} /></ScrollLink>


                <ScrollLink to="contact" className="btn-ghost-dark text-sm">Get in touch</ScrollLink>

              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs text-white/70 border border-white/12 hover:border-brand-mist hover:text-brand-mist transition-colors" aria-label={`Copy email address ${contact.email}`}>
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
                {copied ? 'Copied!' : contact.email}
              </button>
            </div>

            <div className="hero-fade mt-7 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">Connect</span>
              <span className="h-px w-10 bg-white/15" />
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/70 hover:text-ink-950 hover:bg-brand-mist hover:border-brand-mist transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Portrait + terminal readout, with Bonky the robot */}
          <div className="hero-portrait-wrap relative w-full max-w-[400px] justify-self-center lg:justify-self-end">
            <div className="relative">
              <div className="hero-portrait relative rounded-[1.6rem] overflow-hidden border border-white/12 bg-ink-900 shadow-ink">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-3 font-mono text-[11px] text-white/40 truncate">devin@terminal — eval harness</span>
                </div>
                <img src="/hero-devin.jpg" width="818" height="1024" alt="Devin Gundaniya at his development workspace" className="block w-full aspect-[4/3] object-cover object-[center_35%]" loading="eager" decoding="async" />
                <div className="border-t border-white/10 pr-4 pl-28 xl:pl-16 py-3.5 font-mono text-[12px] leading-relaxed bg-ink-950">
                  <p className="text-white/40 truncate">$ terminal-bench run --agent frontier</p>
                  <p className="text-brand-mist">✓ 50+ tasks · hermetic docker · <span className="text-white/80">pass-rate <strong className="text-brand-mist">98.8%</strong></span></p>
                </div>
              </div>
            </div>
            <div className="absolute z-20 -left-2 sm:-left-12 xl:-left-24 -bottom-14 sm:-bottom-10">
              <HeroAvatar />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 sm:mt-20 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className="hero-fade hero-stat">
              <div ref={(el) => { statsRef.current[i] = el }} className="display-font text-4xl sm:text-5xl font-extrabold tabular-nums">{s.value}{s.suffix}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-mist">{s.label}</div>
              <div className="text-[13px] text-white/45">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="hero-fade mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/40">
          <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center animate-bounce"><FiArrowDown size={14} /></span>
          Scroll — the story unfolds
        </div>
      </div>

      <div className="relative z-10 mt-4">
        <Marquee items={marqueeItems} dark />
      </div>
    </section>
  )
}
