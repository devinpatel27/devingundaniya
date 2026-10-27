import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FiArrowDown, FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Magnetic from '../Magnetic'
import Marquee from '../Marquee'
import ScrollLink from '../ScrollLink'
import { getGsap, prefersReducedMotion } from '../../lib/gsap'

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
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }))
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!started) return
    const { gsap } = getGsap()
    if (prefersReducedMotion()) {
      gsap.set('.hero-line > span', { y: '0%' })
      gsap.set('.hero-fade', { autoAlpha: 1, y: 0 })
      return
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 })
      tl.to('.hero-line > span', { y: '0%', duration: 1.1, stagger: 0.12 })
        .fromTo('.hero-fade', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out' }, '-=0.6')
        .fromTo('.hero-portrait', { autoAlpha: 0, y: 40, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }, '-=0.7')

      statsRef.current.forEach((el, i) => {
        if (!el) return
        const o = { v: 0 }
        gsap.to(o, {
          v: stats[i].value, duration: 1.6, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          onUpdate: () => { el.textContent = `${Math.round(o.v)}${stats[i].suffix}` },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [started])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('hello@devingundaniya.com') } catch { /* noop */ }
    setCopied(true)
    toast.success('Email copied — hello@devingundaniya.com')
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="hero" ref={sectionRef} className="relative bg-ink-950 text-[#F6F4EE] overflow-hidden noise" aria-label="Introduction">
      <div className="absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[140px] bg-brand/25 pointer-events-none" aria-hidden="true" />

      <div className="container-wide relative z-10 pt-28 sm:pt-36 pb-10">
        {/* Top meta row */}
        <div className="hero-fade flex flex-wrap items-center gap-3 mb-8 sm:mb-10" style={{ opacity: 0 }}>
          <span className="badge-dark"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Available for full-time & freelance</span>
          <span className="hidden sm:inline-flex badge-dark !text-white/60">Ahmedabad, IN {time && `· ${time} IST`}</span>
          <span className="hidden md:inline-flex ml-auto font-mono text-[11px] tracking-[0.24em] text-white/40 uppercase">Folio — 2026 / Vol.01</span>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-12 items-center">
          <div className="min-w-0">
            <p className="hero-fade font-mono text-[12px] tracking-[0.28em] uppercase text-brand-mist mb-5" style={{ opacity: 0 }}>
              — Software × AI Evaluation Engineer
            </p>
            <h1 className="display-font font-extrabold leading-[0.95] tracking-tight text-[clamp(2.6rem,6vw,5.25rem)]">
              <span className="hero-line mask-line"><span>Devin</span></span>
              <span className="hero-line mask-line"><span className="text-white/90">Gundaniya<sup className="font-mono text-[0.22em] align-super text-brand-mist ml-3 tracking-normal">©26</sup></span></span>
              <span className="hero-line mask-line"><span className="serif-accent font-normal text-brand-mist text-[0.72em] tracking-normal">builds intelligent systems</span></span>
            </h1>
            <p className="sr-only">
              Devin is a Software Engineer and AI Evaluation Engineer based in Ahmedabad, India, specializing in
              full-stack development with React, Node.js and Python, and LLM benchmark engineering with TerminalBench and Docker.
            </p>

            <p className="hero-fade mt-7 max-w-xl text-white/65 text-[15px] sm:text-lg leading-relaxed" style={{ opacity: 0 }}>
              4+ years engineering scalable SaaS with <strong className="text-white">React, Node.js & Python</strong> — and
              designing deterministic <strong className="text-white">TerminalBench benchmarks</strong> that evaluate
              frontier AI coding agents in Linux & Docker.
            </p>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3" style={{ opacity: 0 }}>
              <Magnetic>
                <ScrollLink to="app-showcase"><span className="btn-ink text-sm">Explore the apps <FiArrowUpRight size={16} /></span></ScrollLink>
              </Magnetic>
              <Magnetic>
                <ScrollLink to="contact"><span className="btn-ghost-dark text-sm">Get in touch</span></ScrollLink>
              </Magnetic>
              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs text-white/70 border border-white/12 hover:border-brand-mist hover:text-brand-mist transition-colors" aria-label="Copy email">
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
                {copied ? 'Copied!' : 'hello@devingundaniya.com'}
              </button>
            </div>

            <div className="hero-fade mt-7 flex items-center gap-3" style={{ opacity: 0 }}>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">Connect</span>
              <span className="h-px w-10 bg-white/15" />
              {[
                { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
                { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/70 hover:text-ink-950 hover:bg-brand-mist hover:border-brand-mist transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Portrait + terminal — photo stays fully visible, readout sits below it */}
          <div className="hero-portrait relative w-full max-w-[440px] justify-self-center lg:justify-self-end" style={{ opacity: 0 }}>
            <div className="relative rounded-[1.6rem] overflow-hidden border border-white/12 bg-ink-900 shadow-ink">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-3 font-mono text-[11px] text-white/40 truncate">devin@terminal — eval harness</span>
              </div>
              <img src="/hero-devin.png" alt="Devin Gundaniya at his development workspace" className="block w-full aspect-[4/3] object-cover object-center" loading="eager" fetchPriority="high" />
              <div className="border-t border-white/10 px-4 py-3.5 font-mono text-[12px] leading-relaxed bg-ink-950">
                <p className="text-white/40 truncate">$ terminal-bench run --agent frontier</p>
                <p className="text-brand-mist">✓ 50+ tasks · hermetic docker · <span className="text-white/80">pass-rate <strong className="text-brand-mist">98.8%</strong></span></p>
              </div>
            </div>
            <div className="absolute -top-3 right-4 px-3.5 py-2 rounded-xl bg-brand-mist text-ink-950 font-mono text-[11px] font-bold rotate-3 shadow-ink">AI BENCHMARKS ● LIVE</div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className="hero-fade hero-stat" style={{ opacity: 0 }}>
              <div ref={(el) => { statsRef.current[i] = el }} className="display-font text-4xl sm:text-5xl font-extrabold tabular-nums">{s.value}{s.suffix}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-mist">{s.label}</div>
              <div className="text-[13px] text-white/45">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="hero-fade mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/40" style={{ opacity: 0 }}>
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
