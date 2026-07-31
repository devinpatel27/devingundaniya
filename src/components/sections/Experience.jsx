import { FiBriefcase, FiMapPin } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const experiences = [
  {
    company: 'Handshake AI',
    role: 'AI Evaluation Engineer',
    location: 'Remote · San Francisco, California, United States',
    period: null,
    featured: true,
    bullets: [
      'Designed TerminalBench & software engineering benchmark tasks for frontier LLMs',
      'Evaluated AI coding agents across complex programming and debugging scenarios',
      'Built repository debugging & repair tasks with deterministic verification criteria',
      'Developed reproducible Linux, Docker, Git, and Python evaluation workflows',
      'Performed benchmark validation & AI failure analysis to improve task quality',
    ],
    tech: ['Python', 'Linux', 'Docker', 'Git', 'Bash', 'LLM Evaluation', 'Prompt Engineering'],
  },
  {
    company: 'Desilo Technologies Pvt. Ltd.',
    role: 'Software Engineer',
    roleDetail: 'Junior Software Developer → Full Stack Developer',
    location: 'Ahmadabad, India',
    period: 'June 2022 – June 2026',
    featured: false,
    bullets: [
      'Started as Junior Software Developer building responsive UIs with React.js, Redux, HTML, CSS, and JavaScript',
      'Progressed to Full Stack Developer delivering scalable apps with React.js, Node.js, Express.js, and MongoDB',
      'Built dynamic user interfaces integrating ContentAPI for efficient content management',
      'Designed and consumed REST APIs for seamless front-end and back-end communication',
      'Developed full-stack MERN applications with additional Laravel and PHP experience',
      'Collaborated with cross-functional teams to deliver efficient, scalable software solutions',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Laravel', 'Redux'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-mist">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Work Experience"
          title="Professional "
          titleAccent="Journey"
          subtitle="From full-stack SaaS development to designing software engineering benchmarks for frontier AI coding agents."
        />

        <div className="max-w-3xl mx-auto mt-12 space-y-6">
          {experiences.map((exp) => (
            <article
              key={exp.company}
              data-animate
              className={`surface-card p-6 sm:p-8 shadow-sm ${
                exp.featured ? 'ring-2 ring-brand/25' : ''
              }`}
            >
              {exp.featured && (
                <span className="inline-flex mb-4 px-3 py-1 rounded-full text-xs font-bold brand-bg">
                  Latest Role
                </span>
              )}

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FiBriefcase className="text-brand flex-shrink-0" size={18} />
                    <h3 className="display-font text-xl font-bold text-ink">{exp.company}</h3>
                  </div>
                  <p className="text-brand font-semibold">{exp.role}</p>
                  {exp.roleDetail && <p className="text-muted text-sm mt-0.5">{exp.roleDetail}</p>}
                </div>
                {exp.period && (
                  <span className="text-sm font-medium text-muted bg-mist px-3 py-1 rounded-full whitespace-nowrap self-start">
                    {exp.period}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-muted text-sm mb-5">
                <FiMapPin size={14} className="flex-shrink-0" />
                <span>{exp.location}</span>
              </div>

              <ul className="space-y-2.5 mb-6">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-soft leading-relaxed">
                    <span className="text-brand mt-0.5 flex-shrink-0 font-bold">✓</span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex px-3 py-1 rounded-full text-xs font-medium brand-soft"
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
