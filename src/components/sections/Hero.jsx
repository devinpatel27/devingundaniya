import { useEffect, useRef } from 'react'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import ScrollLink from '../ScrollLink'
import { getGsap } from '../../lib/gsap'

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
]

const stats = [
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 30, suffix: '+', label: 'Projects Delivered' },
  { value: 20, suffix: '+', label: 'Happy Clients' },
  { value: 10, suffix: '+', label: 'AI Benchmarks' },
]

const rotatingRoles = [
  'Software Engineer',
  'AI Evaluation Engineer',
  'Full-Stack Developer',
  'SaaS Builder',
]

function splitChars(text, className = 'hero-char') {
  return text.split('').map((char, i) => (
    <span key={`${char}-${i}`} className={`${className} inline-block`} style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))
}

export default function Hero() {
  const sectionRef = useRef(null)
  const statsRef = useRef([])
  const roleRef = useRef(null)
  const cardRef = useRef(null)

  const handleCardMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    card.style.setProperty('--spot-x', `${x}%`)
    card.style.setProperty('--spot-y', `${y}%`)
    card.dataset.spot = 'on'
  }

  const handleCardLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.dataset.spot = 'off'
  }

  useEffect(() => {
    const { gsap } = getGsap()
    let roleInterval

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      gsap.set('.hero-char', { yPercent: 110, opacity: 0, rotateX: -40 })
      gsap.set('.hero-word', { y: 28, opacity: 0 })
      gsap.set(['.hero-badge', '.hero-role', '.hero-desc', '.hero-actions', '.hero-socials'], {
        y: 24,
        opacity: 0,
      })
      // Keep tagline container visible so word animation can show
      gsap.set('.hero-tagline', { opacity: 1, y: 0 })

      tl.to('.hero-badge', { y: 0, opacity: 1, duration: 0.55 })
        .to(
          '.hero-char',
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.035,
            ease: 'back.out(1.4)',
          },
          '-=0.15'
        )
        .to('.hero-role', { y: 0, opacity: 1, duration: 0.5 }, '-=0.25')
        .to('.hero-word', { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 }, '-=0.2')
        .to('.hero-desc', { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
        .to('.hero-actions', { y: 0, opacity: 1, duration: 0.45 }, '-=0.25')
        .to('.hero-socials', { y: 0, opacity: 1, duration: 0.4 }, '-=0.25')
        .from('.hero-visual', { y: 40, opacity: 0, duration: 0.85 }, '-=0.7')
        .from('.hero-stat', { y: 24, opacity: 0, duration: 0.5, stagger: 0.07 }, '-=0.35')
        .add(() => {
          // Safety: never leave hero text stuck invisible
          gsap.set(
            ['.hero-char', '.hero-word', '.hero-badge', '.hero-role', '.hero-tagline', '.hero-desc', '.hero-actions', '.hero-socials', '.hero-visual'],
            { clearProps: 'opacity,transform,rotateX,y,yPercent' }
          )
        })

      const roleEl = roleRef.current
      if (roleEl) {
        let index = 0
        const cycle = () => {
          const next = (index + 1) % rotatingRoles.length
          const tlRole = gsap.timeline({
            onComplete: () => {
              index = next
            },
          })
          tlRole
            .to(roleEl, { y: -14, opacity: 0, duration: 0.35, ease: 'power2.in' })
            .add(() => {
              roleEl.textContent = rotatingRoles[next]
            })
            .fromTo(
              roleEl,
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
            )
        }
        roleInterval = window.setInterval(cycle, 2600)
      }

      gsap.to('.hero-spray-a', {
        y: 40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-spray-b', {
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      statsRef.current.forEach((el, i) => {
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stats[i].value,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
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

  const taglineWords = [
    'Building',
    'scalable',
    'SaaS',
    'platforms',
    '&',
    'AI',
    'benchmark',
    'evaluation',
    'for',
    'frontier',
    'LLMs',
  ]

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-16"
    >
      <div className="grain-spray hero-spray-a -top-16 -left-20 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]" data-parallax="-8" />
      <div className="grain-spray hero-spray-b top-1/3 -right-24 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] opacity-40" data-parallax="10" />

      <div className="container-max section-padding relative z-10 w-full !pt-0 !pb-0">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="hero-copy">
            <p className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full brand-soft text-xs sm:text-sm font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for freelance & full-time roles
            </p>

            <h1
              className="hero-brand display-font text-[2.5rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-ink mb-4"
              style={{ perspective: '600px' }}
            >
              <span className="inline-flex flex-wrap items-baseline gap-x-2 sm:gap-x-3">
                <span className="inline-block overflow-hidden align-bottom">
                  {splitChars('Hi,')}
                </span>
                <span className="inline-block overflow-hidden align-bottom">
                  {splitChars("I'm")}
                </span>
                <span className="inline-block overflow-hidden align-bottom brand-text">
                  {splitChars('Devin', 'hero-char brand-text')}
                </span>
              </span>
            </h1>

            <div className="hero-role mb-4 h-6 overflow-hidden">
              <p
                ref={roleRef}
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-brand"
              >
                {rotatingRoles[0]}
              </p>
            </div>

            <p className="hero-tagline text-base sm:text-lg md:text-xl text-ink-soft font-medium mb-3 max-w-xl">
              {taglineWords.map((word) => (
                <span
                  key={word}
                  className={`hero-word inline-block mr-[0.3em] ${
                    ['AI', 'benchmark', 'evaluation'].includes(word) ? 'brand-text' : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </p>

            <p className="hero-desc text-sm sm:text-base text-muted max-w-xl mb-7 leading-relaxed">
              I ship production-grade apps with React, Node.js, and Python — and design software engineering
              benchmarks that evaluate AI coding agents across Docker, Linux, and Git workflows.
            </p>

            <div className="hero-actions flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7 w-full sm:w-auto">
              <ScrollLink to="contact" className="w-full sm:w-auto">
                <span className="btn-primary w-full sm:w-auto px-8 py-3.5">Let&apos;s Talk</span>
              </ScrollLink>
              <ScrollLink to="projects" className="w-full sm:w-auto">
                <span className="btn-secondary w-full sm:w-auto px-8 py-3.5">
                  View Projects <span aria-hidden="true">→</span>
                </span>
              </ScrollLink>
            </div>

            <div className="hero-socials flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-2xl bg-white border border-black/8 flex items-center justify-center text-ink-soft hover:text-brand-deep hover:border-brand/40 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual relative flex justify-center lg:justify-end mt-2 lg:mt-0">
            <div className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-none">
              <div className="grain-spray absolute -inset-4 sm:-inset-6 opacity-40" />

              <div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                data-spot="off"
                className="hero-portfolio-card relative rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden shadow-soft aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] xl:min-h-[560px] xl:aspect-auto"
                style={{ '--spot-x': '72%', '--spot-y': '18%' }}
              >
                <img
                  src="/hero-devin.png"
                  alt="Devin Gundaniya working at a multi-monitor developer setup"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%] sm:object-[center_15%] lg:object-[58%_20%]"
                  loading="eager"
                  decoding="async"
                />

                {/* Soft brand + readability gradients */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,33,28,0.15) 0%, rgba(16,33,28,0.35) 42%, rgba(16,33,28,0.88) 100%), linear-gradient(90deg, rgba(16,33,28,0.45) 0%, rgba(16,33,28,0.12) 38%, transparent 65%), linear-gradient(135deg, rgba(15,118,110,0.28) 0%, transparent 45%)',
                  }}
                  aria-hidden
                />
                <div className="hero-spot absolute inset-0 pointer-events-none mix-blend-soft-light" aria-hidden />
                <div className="hero-spot-rim absolute inset-0 pointer-events-none rounded-[inherit]" aria-hidden />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 md:p-9 text-white">
                  <div>
                    <p className="text-white/70 text-xs sm:text-sm uppercase tracking-[0.2em] mb-3">Portfolio 2026</p>
                    <h2 className="display-font text-2xl sm:text-3xl md:text-[2.15rem] font-bold leading-tight drop-shadow-sm">
                      Building systems
                      <br />
                      that scale — and
                      <br />
                      <span className="text-brand-mist">AI that ships.</span>
                    </h2>
                  </div>

                  <div className="space-y-3 mt-8">
                    <div className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-md">
                      <p className="inline-flex mb-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider brand-bg">
                        Focus
                      </p>
                      <p className="font-semibold text-sm sm:text-base text-white">SaaS platforms · LLM evaluation · MERN</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-md">
                      <p className="inline-flex mb-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white">
                        Based in
                      </p>
                      <p className="font-semibold text-sm sm:text-base text-white">India · Remote worldwide</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-12 sm:mt-16 md:mt-20">
          {stats.map((stat, i) => (
            <div key={stat.label} className="hero-stat surface-card px-4 py-5 sm:px-5 sm:py-6 text-center">
              <div
                ref={(el) => {
                  statsRef.current[i] = el
                }}
                className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-ink"
              >
                0{stat.suffix}
              </div>
              <div className="text-xs sm:text-sm text-muted mt-1.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-muted">
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <FiArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}
