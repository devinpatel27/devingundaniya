import { useEffect, useLayoutEffect, useRef } from 'react'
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

export default function Hero() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const photoRef = useRef(null)
  const statsRef = useRef([])
  const roleRef = useRef(null)

  // Hide copy immediately before paint so it never flashes
  useLayoutEffect(() => {
    const { gsap } = getGsap()
    gsap.set('.hero-copy-inner', { autoAlpha: 0, x: -56 })
    gsap.set('.hero-stat', { autoAlpha: 0, y: 24 })
  }, [])

  useEffect(() => {
    const { gsap } = getGsap()
    let roleInterval
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches

    const ctx = gsap.context(() => {
      const photo = photoRef.current
      const stage = stageRef.current
      if (!photo || !stage) return

      const startRoleCycle = () => {
        const roleEl = roleRef.current
        if (!roleEl || roleInterval) return
        let index = 0
        roleInterval = window.setInterval(() => {
          const next = (index + 1) % rotatingRoles.length
          const tlRole = gsap.timeline({
            onComplete: () => {
              index = next
            },
          })
          tlRole
            .to(roleEl, { y: -12, opacity: 0, duration: 0.3, ease: 'power2.in' })
            .add(() => {
              roleEl.textContent = rotatingRoles[next]
            })
            .fromTo(roleEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
        }, 2600)
      }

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

      const revealCopyAt = (tl, position) => {
        tl.to(
          '.hero-copy-inner',
          { autoAlpha: 1, x: 0, duration: 0.95, ease: 'power3.out' },
          position
        ).to(
          '.hero-stat',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power2.out',
            onComplete: startRoleCycle,
          },
          typeof position === 'string' ? undefined : position + 0.25
        )
        if (typeof position === 'string') {
          tl.to(
            '.hero-stat',
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              onComplete: startRoleCycle,
            },
            `${position}+=0.28`
          )
        }
      }

      if (reduceMotion) {
        gsap.set(['.hero-copy-inner', '.hero-stat', photo], { clearProps: 'all' })
        startRoleCycle()
        return
      }

      // Keep photo in the right column — offset it to stage center with transform only
      const stageRect = stage.getBoundingClientRect()
      const photoRect = photo.getBoundingClientRect()
      const offsetX = stageRect.left + stageRect.width / 2 - (photoRect.left + photoRect.width / 2)
      const offsetY = stageRect.top + stageRect.height / 2 - (photoRect.top + photoRect.height / 2)

      if (isDesktop) {
        gsap.set(photo, {
          x: offsetX,
          y: offsetY,
          scale: 0.94,
          autoAlpha: 0,
          force3D: true,
        })

        const intro = gsap.timeline({ defaults: { force3D: true } })

        intro.to(photo, {
          autoAlpha: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
        })

        intro.to({}, { duration: 1 })

        intro.to(
          photo,
          {
            x: 0,
            y: 0,
            duration: 1.25,
            ease: 'power3.inOut',
          },
          'slide'
        )

        intro.to(
          '.hero-copy-inner',
          { autoAlpha: 1, x: 0, duration: 1, ease: 'power3.out' },
          'slide+=0.1'
        )

        intro.to(
          '.hero-stat',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power2.out',
            onComplete: startRoleCycle,
          },
          'slide+=0.4'
        )
      } else {
        gsap.set(photo, { y: 28, scale: 0.97, autoAlpha: 0, force3D: true })
        const intro = gsap.timeline({ defaults: { force3D: true } })
        intro.to(photo, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' })
        intro.to('.hero-copy-inner', { autoAlpha: 1, x: 0, duration: 0.9, ease: 'power3.out' }, '-=0.2')
        intro.to(
          '.hero-stat',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power2.out',
            onComplete: startRoleCycle,
          },
          '-=0.35'
        )
      }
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
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-10"
    >
      <div className="container-max section-padding relative z-10 w-full !pt-0 !pb-0">
        <div
          ref={stageRef}
          className="hero-stage relative grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-10 xl:gap-12 items-center"
        >
          <div className="hero-copy order-2 lg:order-1 relative z-10">
            <div className="hero-copy-inner max-w-xl will-change-transform opacity-0">
              <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full brand-soft text-xs sm:text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for freelance & full-time roles
              </p>

              <h1 className="display-font text-[2.35rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold tracking-tight text-ink mb-3">
                Hi, I&apos;m <span className="brand-text">Devin</span>
              </h1>

              <div className="mb-3 h-6 overflow-hidden">
                <p
                  ref={roleRef}
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-brand"
                >
                  {rotatingRoles[0]}
                </p>
              </div>

              <p className="text-base sm:text-lg md:text-xl text-ink-soft font-medium mb-3">
                {taglineWords.map((word) => (
                  <span
                    key={word}
                    className={`inline-block mr-[0.3em] ${
                      ['AI', 'benchmark', 'evaluation'].includes(word) ? 'brand-text' : ''
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>

              <p className="text-sm sm:text-base text-muted mb-6 leading-relaxed">
                I ship production-grade apps with React, Node.js, and Python — and design software engineering
                benchmarks that evaluate AI coding agents across Docker, Linux, and Git workflows.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6 w-full sm:w-auto">
                <ScrollLink to="contact" className="w-full sm:w-auto">
                  <span className="btn-primary w-full sm:w-auto px-8 py-3.5">Let&apos;s Talk</span>
                </ScrollLink>
                <ScrollLink to="projects" className="w-full sm:w-auto">
                  <span className="btn-secondary w-full sm:w-auto px-8 py-3.5">
                    View Projects <span aria-hidden="true">→</span>
                  </span>
                </ScrollLink>
              </div>

              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 rounded-2xl bg-white border border-black/8 flex items-center justify-center text-ink-soft hover:text-brand-deep hover:border-brand/40 transition-all shadow-sm"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative z-20 flex justify-center lg:justify-end">
            <div
              ref={photoRef}
              className="hero-photo-card will-change-transform rounded-[1.35rem] sm:rounded-[1.6rem] overflow-hidden shadow-soft border border-black/5 bg-mist opacity-0"
              style={{ height: 'min(58vh, 520px)' }}
            >
              <img
                src="/hero-devin.png"
                alt="Devin Gundaniya at his developer workspace"
                className="h-full w-auto max-w-[min(88vw,380px)] sm:max-w-[420px] object-cover object-center block"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-12 md:mt-14">
          {stats.map((stat, i) => (
            <div key={stat.label} className="hero-stat surface-card px-4 py-4 sm:px-5 sm:py-5 text-center">
              <div
                ref={(el) => {
                  statsRef.current[i] = el
                }}
                className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-ink"
              >
                0{stat.suffix}
              </div>
              <div className="text-xs sm:text-sm text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-muted">
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <FiArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}
