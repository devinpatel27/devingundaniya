import { useRef } from 'react'
import { FiCheck, FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink, FiShield, FiZap } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import { useGsap } from '../../lib/motion/hooks'

const services = [
  { icon: FiCpu, title: 'AI Evaluation & LLM Benchmarks', desc: 'Hermetic SWE benchmarks and TerminalBench tasks for frontier coding agents.', feats: ['TerminalBench engineering', 'Docker sandbox isolation', 'Deterministic pytest suites', 'Failure-mode analysis'], tech: ['Python 3.11', 'Docker', 'Pytest'], badge: 'High demand' },
  { icon: FiLayers, title: 'Full-Stack SaaS Engineering', desc: 'Multi-tenant SaaS with billing, live feeds and cloud storage — end to end.', feats: ['Multi-tenant auth', 'Stripe pipelines', 'Realtime chat & streaming', 'Admin dashboards'], tech: ['React', 'Node.js', 'Stripe'], badge: 'High demand' },
  { icon: FiGlobe, title: 'Modern Web Apps & Portals', desc: 'Ultra-fast Next.js / React apps with considered motion and SEO.', feats: ['Lighthouse 95+', 'Mobile-first UX', 'SEO architecture', 'Accessible UI'], tech: ['Next.js', 'Tailwind', 'GSAP'] },
  { icon: FiDatabase, title: 'AI-Powered CRM Platforms', desc: 'CRM & workflow engines with LLMs for scoring, drafting and support.', feats: ['LLM lead scoring', 'Email generation', 'Support chatbot', 'RBAC & audits'], tech: ['React', 'FastAPI', 'OpenAI'] },
  { icon: FiCode, title: 'Scalable REST & Microservices', desc: 'High-throughput APIs with caching, queues and clean docs.', feats: ['REST + WebSockets', 'JWT security', 'Redis caching', 'OpenAPI docs'], tech: ['Node.js', 'FastAPI', 'Redis'] },
  { icon: FiLink, title: 'Enterprise ERP & Trade', desc: 'Inventory, customs and logistics management for global trade.', feats: ['Inventory sync', 'Export docs', 'Ledgers & invoices', 'Multi-user flows'], tech: ['React', 'Node.js', 'MongoDB'] },
]

const steps = [
  { n: '01', icon: FiLayers, title: 'Blueprint', sub: 'Architecture before code', points: ['Schema & indexing', 'API contracts', 'Auth & state modeling'] },
  { n: '02', icon: FiCode, title: 'Build', sub: 'Rapid full-stack engineering', points: ['Reusable components', 'Async endpoints', 'Realtime layer'] },
  { n: '03', icon: FiShield, title: 'Verify', sub: 'Zero tolerance for flake', points: ['Docker testbeds', 'Integration tests', 'Failure analysis'] },
  { n: '04', icon: FiZap, title: 'Ship', sub: 'CI/CD to production', points: ['Containerization', 'Actions pipelines', 'Uptime telemetry'] },
]

/**
 * § 02 Expertise (merged Services + Method). Engine: GSAP.
 * Desktop: capability panels scroll horizontally inside a pinned frame; method line draws with scroll.
 * Mobile: native swipeable strip, no pin.
 */
export default function Expertise() {
  const ref = useRef(null)

  useGsap(ref, ({ gsap, mm }) => {
    mm.add('(min-width: 1024px)', () => {
      const track = ref.current.querySelector('.xp-track')
      const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
      const st = {
        trigger: '.xp-pin',
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      }
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: st })
      gsap.fromTo('.xp-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...st, pin: false } })
    })

    // Method line draws as you scroll past it (all sizes)
    gsap.fromTo('.method-line', { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: '.method', start: 'top 75%', end: 'bottom 70%', scrub: true },
    })
    gsap.from('.method-step', { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.method', start: 'top 78%' } })
  }, [])

  return (
    <section id="expertise" ref={ref} className="relative bg-ink-950 text-[#F6F4EE] overflow-clip noise" aria-label="Expertise">
      <div className="absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />

      <div className="container-wide relative z-10 pt-20 sm:pt-28">
        <ChapterHead
          id="expertise"
          dark
          title="What I can"
          accent="build for you"
          note="From evaluating frontier models to architecting production SaaS — pick a lane or combine them."
        />
      </div>

      {/* Pinned horizontal capability gallery */}
      <div className="xp-pin relative z-10 lg:h-screen lg:flex lg:flex-col lg:justify-center">
        <div className="container-wide w-full">
          <div className="flex items-center justify-between gap-4 mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
            <span>Capabilities · {String(services.length).padStart(2, '0')}</span>
            <span className="hidden lg:block">Scroll to pan →</span>
            <span className="lg:hidden">Swipe →</span>
          </div>
          <div className="overflow-x-auto lg:overflow-visible motion-reduce:lg:overflow-x-auto scrollbar-none snap-x snap-mandatory lg:snap-none -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            <ol className="xp-track flex gap-4 sm:gap-5 w-max list-none will-change-transform">
              {services.map((s, i) => {
                const Icon = s.icon
                return (
                  <li
                    key={s.title}
                    className="group snap-start w-[82vw] sm:w-[400px] lg:w-[440px] shrink-0 rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-7 sm:p-8 flex flex-col min-h-[440px] transition-colors duration-500 hover:border-brand-mist/40 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="display-font text-[5.5rem] leading-none font-extrabold text-white/[0.07] group-hover:text-brand-mist/20 transition-colors duration-500">{String(i + 1).padStart(2, '0')}</span>
                      <span className="w-12 h-12 rounded-2xl bg-brand-mist/10 text-brand-mist flex items-center justify-center ring-1 ring-brand-mist/25 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon size={21} /></span>
                    </div>
                    <h3 className="display-font text-display-sm font-bold mt-4">{s.title}</h3>
                    <p className="mt-3 text-[14px] text-white/55 leading-relaxed">{s.desc}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.feats.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-[13.5px] text-white/75"><FiCheck size={15} className="text-brand-mist shrink-0" />{f}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6 flex flex-wrap items-center gap-1.5">
                      {s.tech.map((t) => <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60">{t}</span>)}
                      {s.badge && <span className="ml-auto font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-signal/15 text-signal border border-signal/30">{s.badge}</span>}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
          <div className="hidden lg:block mt-8 h-px w-full bg-white/10 overflow-hidden" aria-hidden="true">
            <div className="xp-progress h-full w-full origin-left bg-brand-mist" />
          </div>
        </div>
      </div>

      {/* Method */}
      <div className="method container-wide relative z-10 pt-16 lg:pt-10 pb-20 sm:pb-28">
        <p className="folio text-white/40 mb-8">Method — build, test, ship, repeat</p>
        <div className="relative">
          <svg className="hidden lg:block absolute left-0 right-0 top-6 w-full h-4 overflow-visible" viewBox="0 0 1000 16" preserveAspectRatio="none" aria-hidden="true">
            <path className="method-line" d="M 20 8 L 980 8" stroke="#5eead4" strokeWidth="1.5" fill="none" pathLength="1" strokeDasharray="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 list-none">
            {steps.map((s) => {
              const Icon = s.icon
              return (
                <li key={s.n} className="method-step relative">
                  <span className="relative z-10 flex w-12 h-12 items-center justify-center rounded-full bg-ink-950 border border-brand-mist/50 text-brand-mist"><Icon size={18} /></span>
                  <p className="mt-5 font-mono text-[11px] text-brand-mist tracking-[0.2em]">{s.n}</p>
                  <h3 className="display-font text-2xl font-bold mt-1">{s.title}</h3>
                  <p className="text-[13px] text-white/45 mt-1">{s.sub}</p>
                  <ul className="mt-4 space-y-1.5">
                    {s.points.map((p) => <li key={p} className="text-[13.5px] text-white/70 flex gap-2"><span className="text-brand-mist">—</span>{p}</li>)}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
