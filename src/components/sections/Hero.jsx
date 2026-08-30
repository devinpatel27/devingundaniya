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
  'Full-Stack SaaS Architecture',
  'React.js & Next.js',
  'Python 3 & FastAPI',
  'Docker Testbed Sandboxes',
  'Node.js & MongoDB',
  'Deterministic Verification',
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
    gsap.set('.hero-fade', { autoAlpha: 0, y: 24 })
    gsap.set('.hero-stat-card', { autoAlpha: 0, y: 20 })
    if (photoCardRef.current) gsap.set(photoCardRef.current, { autoAlpha: 0, scale: 0.96 })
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
          .to(roleEl, { y: -10, opacity: 0, duration: 0.22, ease: 'power2.in' })
          .add(() => {
            roleEl.textContent = rotatingRoles[next]
          })
          .fromTo(roleEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' })
      }, 2800)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: startRoleCycle,
      })

      if (!reduceMotion) {
        tl.to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 })
          .to(photoCardRef.current, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, '-=0.3')
          .to('.hero-stat-card', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05 }, '-=0.2')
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
          duration: 1.4,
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
        background: '#ffffff',
        color: '#0f766e',
        border: '1px solid #ccfbf1',
        boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
      },
    })
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 sm:pt-32 pb-10 bg-subtle-pattern"
    >
      <div className="container-max relative z-10 w-full mb-12">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="space-y-6">
            {/* Live Availability Status */}
            <div className="hero-fade inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-border text-brand text-xs font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Full-Time & Freelance Roles (2026)</span>
            </div>

            {/* Main Headline */}
            <div className="hero-fade space-y-2">
              <h1 className="display-font text-4xl sm:text-6xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.06]">
                Devin Gundaniya
              </h1>
              <div className="h-8 overflow-hidden">
                <p
                  ref={roleRef}
                  className="font-mono text-sm sm:text-base font-semibold text-brand tracking-wide uppercase"
                >
                  {rotatingRoles[0]}
                </p>
              </div>
            </div>

            {/* Sub-headline description */}
            <p className="hero-fade text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Software Engineer & AI Evaluation Engineer with <strong className="text-slate-900 font-semibold">4+ years</strong> of experience building scalable production SaaS with <span className="text-brand font-semibold">React, Node.js, and Python</span> — and authoring deterministic <span className="text-slate-900 font-medium">TerminalBench & LLM benchmarks</span> to evaluate frontier AI coding agents across Linux & Docker environments.
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-fade flex flex-wrap items-center gap-3.5 pt-2">
              <ScrollLink to="projects">
                <span className="btn-primary text-xs sm:text-sm !px-6 !py-3 cursor-pointer">
                  Explore Projects <FiExternalLink size={15} />
                </span>
              </ScrollLink>

              <ScrollLink to="contact">
                <span className="btn-secondary text-xs sm:text-sm !px-6 !py-3 cursor-pointer">
                  Let&apos;s Talk <FiArrowUpRight size={15} />
                </span>
              </ScrollLink>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-mono font-medium text-slate-700 bg-white border border-slate-200 hover:border-brand hover:text-brand transition-all shadow-sm"
                aria-label="Copy email address"
              >
                {copied ? <FiCheck size={14} className="text-brand font-bold" /> : <FiCopy size={14} />}
                <span>{copied ? 'Copied!' : 'hello@devingundaniya.com'}</span>
              </button>
            </div>

            {/* Social Links Bar */}
            <div className="hero-fade flex items-center gap-4 pt-2">
              <span className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">Connect:</span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-brand hover:border-brand transition-all shadow-sm"
                  >
                    <Icon size={17} />
                  </a>
                ))}
                <a
                  href="/Devin_Gundaniya.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-brand hover:border-brand transition-all ml-1 shadow-sm"
                >
                  <FiDownload size={14} /> Resume PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Devin's Photo with Clean Editorial Framing */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              ref={photoCardRef}
              className="relative w-full max-w-[360px] sm:max-w-[400px] rounded-3xl p-3 bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[4/5] flex items-end">
                <img
                  src="/hero-devin.png"
                  alt="Devin Gundaniya - Software Engineer & AI Evaluation Engineer"
                  className="w-full h-full object-cover object-center block transform group-hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                  fetchPriority="high"
                />

                {/* Floating Overlay Badge on Photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 border border-slate-200/80 backdrop-blur-md flex items-center justify-between shadow-md">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-brand font-bold block">
                      AI & Full-Stack Engineer
                    </span>
                    <span className="text-xs font-bold text-slate-900 block">
                      Devin Gundaniya
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-mono font-semibold border border-brand-border">
                    4+ Years Exp
                  </span>
                </div>
              </div>

              {/* Floating Top-Right Mini Badge */}
              <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-brand text-[11px] font-mono font-semibold shadow-md flex items-center gap-1.5">
                <FiCpu size={13} />
                <span>AI Benchmarks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-14">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="hero-stat-card surface-card p-5 sm:p-6 text-center"
            >
              <div
                ref={(el) => {
                  statsRef.current[i] = el
                }}
                className="display-font text-3xl sm:text-4xl md:text-5xl font-bold text-brand"
              >
                0{stat.suffix}
              </div>
              <div className="text-sm font-semibold text-slate-900 mt-1.5">{stat.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Infinite Marquee Strip */}
      <Marquee items={marqueeItems} />

      {/* Scroll Down Indicator */}
      <div className="flex justify-center mt-6 text-slate-400">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-500">
          <span>Scroll to explore</span>
          <FiArrowDown size={13} className="animate-bounce text-brand" />
        </div>
      </div>
    </section>
  )
}
