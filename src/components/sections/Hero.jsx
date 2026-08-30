import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiCpu,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi'
import Marquee from '../Marquee'
import ScrollLink from '../ScrollLink'
import { getGsap } from '../../lib/gsap'

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
]

const stats = [
  { value: 4, suffix: '+', label: 'Years Experience', desc: 'Full-Stack & AI Systems' },
  { value: 30, suffix: '+', label: 'Projects Delivered', desc: 'SaaS & Enterprise Apps' },
  { value: 12, suffix: '+', label: 'AI Benchmarks Built', desc: 'TerminalBench & Eval' },
  { value: 99, suffix: '%', label: 'Client Satisfaction', desc: 'Production Quality Code' },
]

const rotatingRoles = [
  'Software Engineer',
  'AI Evaluation Engineer',
  'Full-Stack Developer (MERN / Python)',
  'LLM Benchmark Architect',
]

const marqueeItems = [
  'Software Engineer',
  'AI Evaluation Engineer',
  'TerminalBench Tasks',
  'Full-Stack SaaS',
  'React.js & Next.js',
  'Python 3 & FastAPI',
  'Docker Sandboxes',
  'Node.js & MongoDB',
  'Deterministic Testing',
  'PostgreSQL & Redis',
]

export default function Hero() {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const roleRef = useRef(null)
  const photoCardRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useLayoutEffect(() => {
    const { gsap } = getGsap()
    gsap.set('.hero-fade', { autoAlpha: 0, y: 30 })
    gsap.set('.hero-stat-card', { autoAlpha: 0, y: 24 })
    if (photoCardRef.current) gsap.set(photoCardRef.current, { autoAlpha: 0, scale: 0.95 })
  }, [])

  useEffect(() => {
    const { gsap } = getGsap()
    let roleInterval
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const startRoleCycle = () => {
      const roleEl = roleRef.current
      if (!roleEl || roleInterval) return
      let index = 0
      roleInterval = window.setInterval(() => {
        const next = (index + 1) % rotatingRoles.length
        gsap
          .timeline({
            onComplete: () => {
              index = next
            },
          })
          .to(roleEl, { y: -12, opacity: 0, duration: 0.25, ease: 'power2.in' })
          .add(() => {
            roleEl.textContent = rotatingRoles[next]
          })
          .fromTo(roleEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' })
      }, 2800)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: startRoleCycle,
      })

      if (!reduceMotion) {
        tl.to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 })
          .to(photoCardRef.current, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, '-=0.4')
          .to('.hero-stat-card', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, '-=0.3')
      } else {
        gsap.set(['.hero-fade', '.hero-stat-card', photoCardRef.current], { clearProps: 'all', autoAlpha: 1 })
        startRoleCycle()
      }

      // Stats counter animation on scroll
      statsRef.current.forEach((el, i) => {
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stats[i].value,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${stats[i].suffix}`
          },
        })
      })
    }, sectionRef)

    return () => {
      if (roleInterval) window.clearInterval(roleInterval)
      ctx.revert()
    }
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@devingundaniya.com')
    setCopied(true)
    toast.success('Email copied to clipboard: hello@devingundaniya.com', {
      duration: 3000,
      style: {
        background: '#0c1216',
        color: '#34d399',
        border: '1px solid rgba(16, 185, 129, 0.3)',
      },
    })
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 sm:pt-32 pb-12 bg-grid-pattern"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max relative z-10 w-full mb-12">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="space-y-6">
            {/* Live Availability Status */}
            <div className="hero-fade inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel border border-emerald-500/30">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 tracking-wide">
                Available for Full-Time & Freelance Roles (2026)
              </span>
            </div>

            {/* Main Headline */}
            <div className="hero-fade space-y-2">
              <h1 className="display-font text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.06]">
                Devin Gundaniya
              </h1>
              <div className="h-8 overflow-hidden">
                <p
                  ref={roleRef}
                  className="font-mono text-sm sm:text-base font-semibold text-emerald-400 tracking-wider uppercase"
                >
                  {rotatingRoles[0]}
                </p>
              </div>
            </div>

            {/* Sub-headline description */}
            <p className="hero-fade text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Specialized in engineering full-stack production SaaS with <span className="text-white font-semibold">React, Node.js, and Python</span> — and authoring deterministic <span className="text-emerald-400 font-medium">TerminalBench & LLM benchmarks</span> to evaluate frontier AI coding agents across Linux & Docker environments.
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-fade flex flex-wrap items-center gap-3.5 pt-2">
              <ScrollLink to="projects">
                <span className="btn-primary text-sm !px-7 !py-3.5 shadow-glow cursor-pointer">
                  Explore Projects <FiExternalLink size={15} />
                </span>
              </ScrollLink>

              <ScrollLink to="contact">
                <span className="btn-secondary text-sm !px-7 !py-3.5 cursor-pointer">
                  Let&apos;s Talk <FiArrowUpRight size={15} />
                </span>
              </ScrollLink>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-mono font-medium text-slate-300 bg-white/5 border border-white/10 hover:border-emerald-500/40 hover:text-emerald-400 transition-all duration-200"
                aria-label="Copy email address"
              >
                {copied ? <FiCheck size={14} className="text-emerald-400" /> : <FiCopy size={14} />}
                <span>{copied ? 'Copied!' : 'hello@devingundaniya.com'}</span>
              </button>
            </div>

            {/* Social Links Bar */}
            <div className="hero-fade flex items-center gap-4 pt-2">
              <span className="text-xs font-mono uppercase text-slate-500 tracking-wider">Connect:</span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all shadow-sm"
                  >
                    <Icon size={17} />
                  </a>
                ))}
                <a
                  href="/Devin_Gundaniya.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all ml-1"
                >
                  <FiDownload size={14} /> Resume PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Devin's Photo with Editorial Framing */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              ref={photoCardRef}
              className="relative w-full max-w-[380px] sm:max-w-[420px] rounded-3xl p-3 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/15 shadow-2xl backdrop-blur-xl group"
            >
              {/* Glowing halo behind photo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/25 to-cyan-500/25 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />

              <div className="relative rounded-2xl overflow-hidden bg-dark-900 border border-white/10 aspect-[4/5] flex items-end">
                <img
                  src="/hero-devin.png"
                  alt="Devin Gundaniya - Software Engineer & AI Evaluation Engineer"
                  className="w-full h-full object-cover object-center block transform group-hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                  fetchPriority="high"
                />

                {/* Floating Overlay Badge on Photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-dark-950/85 border border-white/15 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold block">
                      AI & Full-Stack Engineer
                    </span>
                    <span className="text-xs font-bold text-white block">
                      Devin Gundaniya
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono border border-emerald-500/30">
                    4+ Years Exp
                  </span>
                </div>
              </div>

              {/* Floating Top-Right Mini Badge */}
              <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-xl bg-dark-900 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono font-semibold shadow-lg flex items-center gap-1.5">
                <FiCpu size={13} />
                <span>AI Benchmarks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 sm:mt-16">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="hero-stat-card glass-card p-5 sm:p-6 text-center group hover:border-emerald-500/40"
            >
              <div
                ref={(el) => {
                  statsRef.current[i] = el
                }}
                className="display-font text-3xl sm:text-4xl md:text-5xl font-extrabold gradient-text-emerald"
              >
                0{stat.suffix}
              </div>
              <div className="text-sm font-semibold text-slate-200 mt-1.5">{stat.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Infinite Marquee Strip */}
      <Marquee items={marqueeItems} />

      {/* Scroll Down Indicator */}
      <div className="flex justify-center mt-6 text-slate-500">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-400">
          <span>Scroll to explore</span>
          <FiArrowDown size={13} className="animate-bounce text-emerald-400" />
        </div>
      </div>
    </section>
  )
}
