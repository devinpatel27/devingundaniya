import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiCpu,
  FiGithub,
  FiGlobe,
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
  { value: 30, suffix: '+', label: 'Projects Shipped', desc: 'SaaS & Enterprise Apps' },
  { value: 12, suffix: '+', label: 'AI Benchmarks Built', desc: 'TerminalBench & Eval' },
  { value: 99, suffix: '%', label: 'Success Rate', desc: 'Deterministic Test Suites' },
]

const marqueeItems = [
  'Software Engineer',
  'AI Evaluation Specialist',
  'TerminalBench Tasks',
  'Full-Stack SaaS Architecture',
  'React.js & Next.js',
  'Python 3 & FastAPI',
  'Hermetic Docker Testbeds',
  'Node.js & MongoDB',
  'Deterministic Verification',
  'PostgreSQL & Redis',
]

export default function Hero() {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const photoCardRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState('')

  useLayoutEffect(() => {
    const { gsap } = getGsap()
    gsap.set('.hero-anim-item', { autoAlpha: 0, y: 30 })
    if (photoCardRef.current) gsap.set(photoCardRef.current, { autoAlpha: 0, scale: 0.95, y: 20 })
  }, [])

  useEffect(() => {
    // Update local time
    const updateTime = () => {
      const now = new Date()
      setLocalTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 30000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const { gsap } = getGsap()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (!reduceMotion) {
        tl.to('.hero-anim-item', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 })
          .to(photoCardRef.current, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.4')
      } else {
        gsap.set(['.hero-anim-item', photoCardRef.current], { clearProps: 'all', autoAlpha: 1 })
      }

      // Stats counter animation on scroll
      statsRef.current.forEach((el, i) => {
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stats[i].value,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${stats[i].suffix}`
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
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
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 sm:pt-36 pb-0 bg-subtle-pattern"
    >
      <div className="container-max relative z-10 w-full mb-12 sm:mb-16">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
          {/* Left Column: Bold Editorial Typography & Story */}
          <div className="space-y-6 sm:space-y-8">
            {/* Top Meta Pill: Live status & location */}
            <div className="hero-anim-item flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold shadow-subtle">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for 2026 Projects & Roles</span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-mono shadow-subtle">
                <FiGlobe size={13} className="text-brand" />
                <span>Ahmedabad, IN {localTime && `· ${localTime} IST`}</span>
              </div>
            </div>

            {/* Giant Expressive Headline */}
            <div className="hero-anim-item space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-brand font-bold">
                Software Engineer &amp; AI Evaluation Engineer
              </p>
              <h1 className="display-font text-5xl sm:text-7xl md:text-8xl lg:text-[5.75rem] font-extrabold text-slate-900 tracking-tighter leading-[0.94]">
                Devin <br />
                <span className="text-slate-400 font-light italic">Gundaniya</span>
              </h1>
            </div>

            {/* Subtitle Statement */}
            <p className="hero-anim-item text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl font-normal">
              I build production-grade SaaS platforms with <span className="text-slate-950 font-semibold underline decoration-brand decoration-2 underline-offset-4">React, Node.js, and Python</span> — and design airtight <span className="text-brand font-semibold">TerminalBench tasks &amp; Docker testbeds</span> to evaluate frontier AI coding agents.
            </p>

            {/* Primary Action Buttons (Clean & Non-redundant) */}
            <div className="hero-anim-item flex flex-wrap items-center gap-3.5 pt-2">
              <ScrollLink to="projects">
                <span className="btn-primary text-xs sm:text-sm !px-7 !py-3.5 shadow-brand cursor-pointer">
                  Explore Selected Work <FiArrowUpRight size={16} />
                </span>
              </ScrollLink>

              <ScrollLink to="contact">
                <span className="btn-secondary text-xs sm:text-sm !px-6 !py-3.5 cursor-pointer">
                  Get in Touch
                </span>
              </ScrollLink>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-mono font-medium text-slate-700 bg-white border border-slate-200 hover:border-brand hover:text-brand transition-all shadow-subtle"
                aria-label="Copy email address"
              >
                {copied ? <FiCheck size={14} className="text-brand font-bold" /> : <FiCopy size={14} />}
                <span>{copied ? 'Copied!' : 'hello@devingundaniya.com'}</span>
              </button>
            </div>

            {/* Clean Social Connect Strip */}
            <div className="hero-anim-item flex items-center gap-4 pt-2">
              <span className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">Connect:</span>
              <div className="flex items-center gap-2">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-brand hover:border-brand hover:bg-emerald-50/50 transition-all shadow-subtle"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Studio Editorial Portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              ref={photoCardRef}
              className="relative w-full max-w-[380px] sm:max-w-[420px] rounded-3xl p-3 bg-white border border-slate-200/90 shadow-elevated group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[4/5] flex items-end">
                <img
                  src="/hero-devin.png"
                  alt="Devin Gundaniya at his development workspace"
                  className="w-full h-full object-cover object-center block transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  loading="eager"
                  fetchPriority="high"
                />

                {/* Floating Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 border border-slate-200/80 backdrop-blur-md flex items-center justify-between shadow-lg">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-brand font-bold tracking-wider block">
                      AI &amp; Full-Stack Engineer
                    </span>
                    <span className="text-xs font-bold text-slate-900 block">
                      Devin Gundaniya
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-brand-soft text-brand text-[10px] font-mono font-bold border border-brand-border">
                    4+ Years Exp
                  </span>
                </div>
              </div>

              {/* Floating Top-Right Mini Chip */}
              <div className="absolute -top-3 -right-3 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-brand text-[11px] font-mono font-bold shadow-card flex items-center gap-1.5">
                <FiCpu size={14} />
                <span>AI Benchmarks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Telemetry Row (Replacing Chunky Boxy Cards) */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="space-y-1">
              <div
                ref={(el) => {
                  statsRef.current[i] = el
                }}
                className="display-font text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
              >
                0{stat.suffix}
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-900 font-bold">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Infinite Marquee Strip */}
      <Marquee items={marqueeItems} />
    </section>
  )
}
