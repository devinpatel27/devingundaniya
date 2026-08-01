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
        .from('.hero-media', { opacity: 0, scale: 1.04, duration: 1.1, ease: 'power2.out' }, 0)
        .from('.hero-stat', { y: 24, opacity: 0, duration: 0.5, stagger: 0.07 }, '-=0.35')
        .add(() => {
          gsap.set(
            [
              '.hero-char',
              '.hero-word',
              '.hero-badge',
              '.hero-role',
              '.hero-tagline',
              '.hero-desc',
              '.hero-actions',
              '.hero-socials',
              '.hero-media',
            ],
            { clearProps: 'opacity,transform,rotateX,y,yPercent,scale' }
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

      gsap.to('.hero-media-img', {
        yPercent: 6,
        ease: 'none',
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
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-20 sm:pt-24 pb-10 sm:pb-14"
    >
      {/* Right-side photo background */}
      <div className="hero-media pointer-events-none absolute inset-x-0 top-0 h-[42vh] sm:h-[46vh] lg:inset-y-0 lg:left-[36%] lg:right-0 lg:h-auto xl:left-[38%]">
        <img
          src="/hero-devin.png"
          alt=""
          aria-hidden="true"
          className="hero-media-img absolute inset-0 h-[115%] w-full object-cover object-[center_12%] sm:object-[center_10%] lg:object-[62%_18%]"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* White → image fades */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(244,246,245,0.2) 0%,
              rgba(244,246,245,0.55) 38%,
              rgba(244,246,245,0.92) 68%,
              #f4f6f5 86%,
              #f4f6f5 100%
            )
          `,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background: `
            linear-gradient(
              90deg,
              #f4f6f5 0%,
              #f4f6f5 32%,
              rgba(244,246,245,0.96) 44%,
              rgba(244,246,245,0.7) 56%,
              rgba(244,246,245,0.28) 70%,
              rgba(244,246,245,0.06) 84%,
              transparent 100%
            )
          `,
        }}
        aria-hidden
      />

      <div className="container-max section-padding relative z-10 w-full !pt-0 !pb-0">
        <div className="max-w-xl lg:max-w-[34rem] xl:max-w-[38rem] pt-[38vh] sm:pt-[40vh] lg:pt-0">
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
                <span className="inline-block overflow-hidden align-bottom">{splitChars('Hi,')}</span>
                <span className="inline-block overflow-hidden align-bottom">{splitChars("I'm")}</span>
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

            <p className="hero-tagline text-base sm:text-lg md:text-xl text-ink-soft font-medium mb-3">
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

            <p className="hero-desc text-sm sm:text-base text-muted mb-7 leading-relaxed">
              I ship production-grade apps with React, Node.js, and Python — and design software engineering
              benchmarks that evaluate AI coding agents across Docker, Linux, and Git workflows.
            </p>

            <div className="hero-actions flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7 w-full sm:w-auto">
              <ScrollLink to="contact" className="w-full sm:w-auto">
                <span className="btn-primary w-full sm:w-auto px-8 py-3.5">Let&apos;s Talk</span>
              </ScrollLink>
              <ScrollLink to="projects" className="w-full sm:w-auto">
                <span className="btn-secondary w-full sm:w-auto px-8 py-3.5 bg-white/80 backdrop-blur-sm">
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
                  className="w-11 h-11 rounded-2xl bg-white/90 border border-black/8 flex items-center justify-center text-ink-soft hover:text-brand-deep hover:border-brand/40 transition-all shadow-sm"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-12 sm:mt-16 md:mt-20">
          {stats.map((stat, i) => (
            <div key={stat.label} className="hero-stat surface-card px-4 py-5 sm:px-5 sm:py-6 text-center bg-white/90 backdrop-blur-sm">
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

      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-muted">
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <FiArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}
