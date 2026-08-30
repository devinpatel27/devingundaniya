import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiArrowDown,
  FiCheck,
  FiCode,
  FiCopy,
  FiCpu,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPlay,
} from 'react-icons/fi'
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

const terminalScenarios = [
  {
    id: 'terminal-bench',
    label: 'TerminalBench.eval()',
    icon: FiCpu,
    command: 'python -m benchmark.eval --agent=frontier-llm --env=docker-linux',
    output: [
      { text: '[INIT] Initializing isolated Docker container (Ubuntu 22.04 LTS)...', type: 'info' },
      { text: '[MOUNT] Mounting target repository codebase with synthetic bug injection', type: 'info' },
      { text: '[AGENT] Coding Agent spawned · Analyzing AST and git diff history...', type: 'agent' },
      { text: '[EXEC] Running test suites: pytest -q --timeout=30', type: 'code' },
      { text: '✓ test_auth_middleware.py::test_jwt_revocation PASSED [34ms]', type: 'pass' },
      { text: '✓ test_redis_cache.py::test_distributed_lock PASSED [18ms]', type: 'pass' },
      { text: '✓ test_api_stream.py::test_llm_token_chunking PASSED [52ms]', type: 'pass' },
      { text: '[EVAL SCORE] 100% Deterministic Pass · Task Solved in 1.4s · Score: 98.8%', type: 'success' },
    ],
  },
  {
    id: 'saas-arch',
    label: 'Production SaaS',
    icon: FiCode,
    command: 'curl -s https://api.devingundaniya.dev/v1/system/health',
    output: [
      { text: 'HTTP/2 200 OK · Content-Type: application/json', type: 'info' },
      { text: '{', type: 'code' },
      { text: '  "status": "operational",', type: 'pass' },
      { text: '  "frontend": "React 18 + Tailwind CSS + GSAP Engine",', type: 'code' },
      { text: '  "backend": "Node.js (Nest/Express) & FastAPI Microservices",', type: 'code' },
      { text: '  "database": "MongoDB Atlas + PostgreSQL + Redis Cache",', type: 'code' },
      { text: '  "cloud_uptime": "99.98% High Availability"', type: 'success' },
      { text: '}', type: 'code' },
    ],
  },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const roleRef = useRef(null)
  const [activeTab, setActiveTab] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [copied, setCopied] = useState(false)

  useLayoutEffect(() => {
    const { gsap } = getGsap()
    gsap.set('.hero-fade', { autoAlpha: 0, y: 30 })
    gsap.set('.hero-stat-card', { autoAlpha: 0, y: 24 })
    gsap.set('.hero-terminal', { autoAlpha: 0, scale: 0.96 })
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
      // Intro timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: startRoleCycle,
      })

      if (!reduceMotion) {
        tl.to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 })
          .to('.hero-terminal', { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.4')
          .to('.hero-stat-card', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, '-=0.3')
      } else {
        gsap.set(['.hero-fade', '.hero-terminal', '.hero-stat-card'], { clearProps: 'all', autoAlpha: 1 })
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

  const triggerRun = () => {
    setIsRunning(true)
    setTimeout(() => setIsRunning(false), 800)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 sm:pt-32 pb-16 bg-grid-pattern"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[380px] h-[280px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-14 items-center">
          {/* Left Column: Bio & Headline */}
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
              <h1 className="display-font text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-100 tracking-tight leading-[1.08]">
                Hi, I&apos;m{' '}
                <span className="gradient-text-emerald">Devin</span>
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
              Software Engineer & AI Evaluation Engineer with <strong className="text-white font-semibold">4+ years</strong> of experience building scalable SaaS applications with <span className="text-emerald-400 font-medium">React, Node.js, and Python</span> — and authoring deterministic <span className="text-cyan-400 font-medium">LLM benchmarks</span> for frontier AI coding agents across Linux & Docker environments.
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-fade flex flex-wrap items-center gap-3.5 pt-2">
              <ScrollLink to="projects">
                <span className="btn-primary text-sm !px-7 !py-3.5 shadow-glow cursor-pointer">
                  Explore Work <FiExternalLink size={15} />
                </span>
              </ScrollLink>

              <ScrollLink to="contact">
                <span className="btn-secondary text-sm !px-7 !py-3.5 cursor-pointer">
                  Get in Touch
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

          {/* Right Column: Interactive AI Evaluation Terminal / Console */}
          <div className="hero-terminal relative">
            {/* Background halo */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-xl" />

            <div className="relative rounded-2xl bg-dark-900/90 border border-white/15 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-dark-950/80 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="text-xs font-mono text-slate-400 ml-2 font-medium">
                    devin-gundaniya ~ /workspace/eval
                  </span>
                </div>

                {/* Scenario Toggle Tabs */}
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                  {terminalScenarios.map((sc, idx) => {
                    const Icon = sc.icon
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                          activeTab === idx
                            ? 'bg-emerald-500 text-dark-950 font-bold'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Icon size={12} />
                        {sc.id === 'terminal-bench' ? 'AI Eval' : 'SaaS API'}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs space-y-3 min-h-[300px] overflow-x-auto select-none">
                {/* Simulated Command Line */}
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="text-emerald-400 font-bold">$</span>
                    <span className="text-slate-200">{terminalScenarios[activeTab].command}</span>
                  </div>
                  <button
                    type="button"
                    onClick={triggerRun}
                    title="Re-run simulation"
                    className="p-1 rounded text-slate-400 hover:text-emerald-400 hover:bg-white/10 transition-colors"
                  >
                    <FiPlay size={13} className={isRunning ? 'animate-spin' : ''} />
                  </button>
                </div>

                {/* Output Lines */}
                <div className={`space-y-1.5 transition-opacity duration-300 ${isRunning ? 'opacity-40' : 'opacity-100'}`}>
                  {terminalScenarios[activeTab].output.map((line, idx) => {
                    let color = 'text-slate-300'
                    if (line.type === 'info') color = 'text-cyan-400'
                    if (line.type === 'agent') color = 'text-amber-300'
                    if (line.type === 'pass') color = 'text-emerald-400'
                    if (line.type === 'success') color = 'text-emerald-300 font-bold bg-emerald-950/40 px-2 py-1 rounded border border-emerald-500/30 inline-block w-full'
                    if (line.type === 'code') color = 'text-slate-400'

                    return (
                      <div key={idx} className={`${color} leading-relaxed flex items-start gap-2`}>
                        <span className="text-slate-600 text-[10px] select-none">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="flex-1">{line.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Terminal Bottom Footer Status */}
              <div className="px-4 py-2.5 bg-dark-950/90 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Interactive Engine · Ready</span>
                </div>
                <div className="text-slate-500 hidden sm:block">
                  Python 3.11 · Docker · React 18 · Node.js
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 sm:mt-20">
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

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-slate-500">
        <span className="text-[10px] font-mono font-semibold tracking-[0.25em] uppercase text-slate-400">
          Scroll to explore
        </span>
        <FiArrowDown size={14} className="animate-bounce text-emerald-400" />
      </div>
    </section>
  )
}
