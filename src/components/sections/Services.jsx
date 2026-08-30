import {
  FiCheck,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiLayers,
  FiLink,
} from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const services = [
  {
    icon: FiCpu,
    title: 'AI Evaluation & LLM Benchmarks',
    description:
      'Designing hermetic software engineering benchmarks, TerminalBench tasks, and deterministic evaluation testbeds for frontier AI coding agents.',
    features: [
      'TerminalBench task engineering',
      'Docker/Linux sandbox isolation',
      'Deterministic pytest assertion suites',
      'Coding agent failure mode analysis',
    ],
    tech: ['Python 3.11', 'Docker', 'Linux', 'Pytest', 'LLM Eval'],
    featured: true,
  },
  {
    icon: FiLayers,
    title: 'Full-Stack SaaS Platform Engineering',
    description:
      'End-to-end SaaS architecture with multi-tenant authentication, Stripe recurring billing, WebSocket live feeds, and AWS cloud storage.',
    features: [
      'Multi-tenant architecture',
      'Stripe subscription & checkout pipelines',
      'Live streaming & real-time chat',
      'Admin telemetry dashboards',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3'],
    featured: true,
  },
  {
    icon: FiGlobe,
    title: 'Modern Web Applications & Portals',
    description:
      'Ultra-fast, responsive web applications engineered with Next.js / React, Tailwind CSS, and smooth GSAP micro-interactions.',
    features: [
      'High-performance Lighthouse scores',
      'Mobile-first responsive UX',
      'SEO optimization & meta architecture',
      'Accessible & intuitive user interfaces',
    ],
    tech: ['Next.js', 'React.js', 'Tailwind CSS', 'GSAP'],
  },
  {
    icon: FiDatabase,
    title: 'AI-Powered CRM & Intelligence Platforms',
    description:
      'Custom CRM and workflow automation engines integrating OpenAI LLMs for lead scoring, automated email generation, and AI assistants.',
    features: [
      'Automated LLM lead scoring',
      'Contextual email generation',
      'Real-time customer service chatbot',
      'Role-based permissions & audit trails',
    ],
    tech: ['React.js', 'FastAPI', 'PostgreSQL', 'OpenAI API'],
  },
  {
    icon: FiCode,
    title: 'Scalable REST & Microservice APIs',
    description:
      'High-throughput backend APIs with robust authentication, Redis distributed caching, rate-limiting, and async worker queues.',
    features: [
      'Clean RESTful & WebSocket APIs',
      'JWT security & session management',
      'Redis distributed caching layer',
      'Thorough OpenAPI / Swagger docs',
    ],
    tech: ['Node.js', 'FastAPI', 'Express', 'Redis'],
  },
  {
    icon: FiLink,
    title: 'Enterprise ERP & Trade Portals',
    description:
      'Comprehensive enterprise management solutions for inventory tracking, international customs documentation, and logistics pipelines.',
    features: [
      'Inventory synchronization',
      'Customs & export document generation',
      'Financial ledger & invoices',
      'Multi-user operational workflows',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Laravel'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-dark-900/40">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Services & Solutions"
          title="Specialized "
          titleAccent="Engineering Services"
          subtitle="From evaluating frontier AI coding models to architecting production SaaS platforms and high-throughput APIs."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                data-animate
                className="glass-card p-7 flex flex-col justify-between group hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    {service.featured && (
                      <span className="badge-emerald text-[11px] !py-0.5">
                        High Demand
                      </span>
                    )}
                  </div>

                  <h3 className="display-font text-xl font-bold text-white mb-2.5 group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                        <FiCheck size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {service.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 border border-white/5 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
