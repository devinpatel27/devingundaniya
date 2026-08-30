import { FiCalendar, FiCheck, FiMapPin } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const experiences = [
  {
    company: 'Handshake AI',
    role: 'AI Evaluation Engineer',
    roleType: 'Frontier AI Evaluation',
    location: 'Remote · San Francisco, California, United States',
    period: 'Current / Specialized Role',
    featured: true,
    badge: 'Latest Specialization',
    bullets: [
      'Architected TerminalBench and complex software engineering benchmark tasks designed for frontier LLMs.',
      'Evaluated frontier AI coding agents across multi-step programming, repository repair, and debugging challenges.',
      'Constructed hermetic Linux, Docker, Git, and Python testbed environments with zero-flakiness deterministic verifiers.',
      'Analyzed AI agent failure modes (tool hallucinations, infinite loops, context degradation) to improve benchmark quality.',
      'Standardized scoring rubrics and AST diff verification criteria for reproducible evaluation.',
    ],
    tech: ['Python 3.11', 'Docker', 'Linux/Ubuntu', 'Git API', 'Bash', 'Pytest', 'LLM Evaluation', 'Prompt Engineering'],
  },
  {
    company: 'Desilo Technologies Pvt. Ltd.',
    role: 'Software Engineer',
    roleType: 'Junior Developer → Full Stack Developer',
    location: 'Ahmedabad, Gujarat, India',
    period: 'June 2022 – June 2026 (4 Years)',
    featured: false,
    badge: '4 Years Tenure',
    bullets: [
      'Promoted from Junior Software Developer to Full Stack Developer, leading core feature development across multiple client SaaS platforms.',
      'Engineered high-performance web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.',
      'Integrated real-time WebSockets, Stripe subscription billing, and AWS S3 media processing pipelines.',
      'Designed and consumed robust RESTful APIs with JWT authentication, Redis caching, and rate limiting.',
      'Collaborated closely with product managers and designers to deliver pixel-perfect, SEO-optimized web experiences.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Laravel', 'PHP', 'Redux', 'Tailwind CSS'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-dark-900/50">
      {/* Glow background */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Career Milestones"
          title="Professional "
          titleAccent="Experience & Journey"
          subtitle="4+ years bridging full-stack SaaS engineering with frontier LLM benchmark evaluation."
        />

        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical Glowing Timeline Line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-emerald-500 via-cyan-500 to-transparent" />

          {experiences.map((exp) => (
            <article
              key={exp.company}
              data-animate
              className={`glass-card p-6 sm:p-8 md:pl-20 relative group hover:border-emerald-500/50 transition-all duration-300 ${
                exp.featured ? 'border-emerald-500/30 shadow-glow' : ''
              }`}
            >
              {/* Timeline Node Indicator on Desktop */}
              <div className="hidden md:flex absolute left-6 top-8 w-5 h-5 rounded-full bg-dark-950 border-2 border-emerald-400 items-center justify-center group-hover:scale-125 transition-transform z-10">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>

              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4 pb-4 border-b border-white/5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="display-font text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {exp.company}
                    </h3>
                    {exp.badge && (
                      <span className="badge-emerald text-[11px] !py-0.5">
                        {exp.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-emerald-400 font-medium text-sm sm:text-base">
                    {exp.role} <span className="text-slate-500 font-normal">({exp.roleType})</span>
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    <FiCalendar size={12} className="text-emerald-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-[11px]">
                    <FiMapPin size={11} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 mb-6">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <FiCheck size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
