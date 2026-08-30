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
    badge: 'Latest Role',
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
    <section id="experience" className="section-padding relative overflow-hidden bg-slate-50 border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Career Milestones"
          title="Professional "
          titleAccent="Experience & Journey"
          subtitle="4+ years bridging full-stack SaaS engineering with frontier LLM benchmark evaluation."
        />

        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical Timeline Line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-[2px] bg-slate-200" />

          {experiences.map((exp) => (
            <article
              key={exp.company}
              data-animate
              className="surface-card p-6 sm:p-8 md:pl-20 relative group hover:border-brand/40"
            >
              {/* Timeline Node Indicator on Desktop */}
              <div className="hidden md:flex absolute left-6 top-8 w-5 h-5 rounded-full bg-white border-2 border-brand items-center justify-center z-10 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand" />
              </div>

              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="display-font text-2xl font-bold text-slate-900">
                      {exp.company}
                    </h3>
                    {exp.badge && (
                      <span className="badge-brand text-[11px] !py-0.5">
                        {exp.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-brand font-semibold text-sm sm:text-base">
                    {exp.role} <span className="text-slate-500 font-normal">({exp.roleType})</span>
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                    <FiCalendar size={12} className="text-brand" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-[11px]">
                    <FiMapPin size={11} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 mb-6">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <FiCheck size={16} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-50 border border-slate-200 text-slate-700 font-medium"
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
