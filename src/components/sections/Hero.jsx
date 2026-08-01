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

export default function Hero() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const statsRef = useRef([])
  const roleRef = useRef(null)
  const photoRef = useRef(null)
  const slotRef = useRef(null)

  useEffect(() => {
    const { gsap } = getGsap()
    let roleInterval
    let resizeHandler
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const photo = photoRef.current
      const slot = slotRef.current
      const stage = stageRef.current
      if (!photo || !slot || !stage) return

      const settlePhoto = () => {
        slot.appendChild(photo)
        gsap.set(photo, {
          clearProps: 'all',
          position: 'relative',
          left: 'auto',
          top: 'auto',
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          rotate: 0,
          autoAlpha: 1,
        })
        photo.classList.add('hero-photo-settled')
      }

      const startRoleCycle = () => {
        const roleEl = roleRef.current
        if (!roleEl) return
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

      if (reduceMotion) {
        settlePhoto()
        gsap.set('.hero-copy-inner', { clearProps: 'all' })
        gsap.set('.hero-stat', { clearProps: 'all' })
        startRoleCycle()
        return
      }

      gsap.set('.hero-copy-inner', { autoAlpha: 0, x: -80 })
      gsap.set('.hero-stat', { autoAlpha: 0, y: 28 })
      gsap.set(photo, {
        position: 'absolute',
        left: '50%',
        top: '50%',
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        scale: 0.9,
        autoAlpha: 0,
        rotate: -1.25,
      })

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

      intro.to(photo, {
        autoAlpha: 1,
        scale: 1,
        rotate: 0,
        duration: 1.05,
        ease: 'power3.out',
      })

      // Pause ~1s with photo centered
      intro.to({}, { duration: 1 })

      intro.add(() => {
        const stageRect = stage.getBoundingClientRect()
        const slotRect = slot.getBoundingClientRect()
        const photoRect = photo.getBoundingClientRect()

        // Current center relative to stage
        const currentCenterX = photoRect.left + photoRect.width / 2 - stageRect.left
        const currentCenterY = photoRect.top + photoRect.height / 2 - stageRect.top
        // Target center relative to stage
        const targetCenterX = slotRect.left + slotRect.width / 2 - stageRect.left
        const targetCenterY = slotRect.top + slotRect.height / 2 - stageRect.top

        const dx = targetCenterX - currentCenterX
        const dy = targetCenterY - currentCenterY

        gsap.to(photo, {
          x: dx,
          y: dy,
          duration: 1.2,
          ease: 'power3.inOut',
          onComplete: settlePhoto,
        })
      })

      intro.to(
        '.hero-copy-inner',
        {
          autoAlpha: 1,
          x: 0,
          duration: 1.05,
          ease: 'power3.out',
        },
        '-=1.05'
      )

      intro.to(
        '.hero-stat',
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          onComplete: startRoleCycle,
        },
        '-=0.4'
      )

      resizeHandler = () => {
        if (photo.classList.contains('hero-photo-settled')) return
        gsap.set(photo, {
          left: '50%',
          top: '50%',
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
        })
      }
      window.addEventListener('resize', resizeHandler)
    }, sectionRef)

    return () => {
      if (roleInterval) window.clearInterval(roleInterval)
      if (resizeHandler) window.removeEventListener('resize', resizeHandler)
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
      <div className="container-max section-padding relative z-10 w-full !pt-0 !pb-0">
        <div
          ref={stageRef}
          className="hero-stage relative grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center min-h-[min(70vh,640px)]"
        >
          <div className="hero-copy order-2 lg:order-1">
            <div className="hero-copy-inner max-w-xl">
              <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full brand-soft text-xs sm:text-sm font-semibold mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for freelance & full-time roles
              </p>

              <h1 className="display-font text-[2.5rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.1rem] font-bold tracking-tight text-ink mb-4">
                Hi, I&apos;m <span className="brand-text">Devin</span>
              </h1>

              <div className="mb-4 h-6 overflow-hidden">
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

              <p className="text-sm sm:text-base text-muted mb-7 leading-relaxed">
                I ship production-grade apps with React, Node.js, and Python — and design software engineering
                benchmarks that evaluate AI coding agents across Docker, Linux, and Git workflows.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7 w-full sm:w-auto">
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

          <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end min-h-[min(68vh,560px)]">
            <div
              ref={slotRef}
              className="hero-photo-slot relative flex items-center justify-center lg:justify-end w-full"
              style={{ height: 'min(68vh, 560px)' }}
            />
          </div>

          {/* Starts centered in stage, then slides into slot */}
          <div
            ref={photoRef}
            className="hero-photo-card absolute z-20 will-change-transform rounded-[1.5rem] sm:rounded-[1.75rem] overflow-hidden shadow-soft border border-black/5 bg-mist"
            style={{ height: 'min(68vh, 560px)' }}
          >
            <img
              src="/hero-devin.png"
              alt="Devin Gundaniya at his developer workspace"
              className="h-full w-auto max-w-[min(86vw,400px)] sm:max-w-[440px] object-cover object-center block"
              loading="eager"
              decoding="async"
            />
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

      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-muted">
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <FiArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}
