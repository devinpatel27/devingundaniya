import { FiBriefcase, FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const highlights = [
  {
    icon: FiBriefcase,
    label: '4+ Years Experience',
    description: 'Full-stack development across diverse industries',
  },
  {
    icon: FiCode,
    label: 'MERN Stack Expert',
    description: 'React.js, Next.js, Node.js, MongoDB & more',
  },
  {
    icon: FiCpu,
    label: 'AI Evaluation Engineering',
    description: 'TerminalBench, coding agent eval & repository repair tasks',
  },
  {
    icon: FiTrendingUp,
    label: 'Scalable & Fast',
    description: 'Performance-first, SEO-friendly applications',
  },
]

const technologies = [
  'React.js',
  'Next.js',
  'Node.js',
  'Python',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'Docker',
  'Linux',
  'OpenAI API',
  'TypeScript',
  'Tailwind CSS',
]

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-white">
      <div className="grain-spray -right-24 top-10 w-72 h-72 opacity-30" />
      <div className="container-max relative z-10">
        <SectionHeader
          badge="About Me"
          title="Software Engineer,"
          titleAccent=" AI Evaluation Engineer"
          subtitle="4+ years specializing in Full Stack Development and AI Evaluation Engineering — building scalable SaaS platforms and validating frontier LLMs."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mt-14">
          <div data-animate>
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full brand-soft text-sm font-semibold mb-6">
              AI-Powered Development
            </p>

            <h3 className="display-font text-3xl md:text-4xl font-extrabold text-ink mb-6 leading-snug tracking-tight">
              I craft digital experiences that are{' '}
              <span className="brand-text">fast, intelligent</span> and{' '}
              <span className="brand-text">scalable</span>
            </h3>

            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                With <strong className="text-ink">4+ years</strong> of experience, I specialize in{' '}
                <strong className="brand-text">Full Stack Development</strong> and{' '}
                <strong className="brand-text">AI Evaluation Engineering</strong> — building scalable web
                applications, SaaS platforms, and AI-powered solutions with React.js, Node.js, Python, and MongoDB.
              </p>
              <p>
                I recently expanded into designing and validating{' '}
                <strong className="text-ink">software engineering benchmarks</strong> for frontier LLMs —
                creating reproducible Linux/Docker environments and evaluating AI-generated code across complex
                debugging and repository repair tasks.
              </p>
              <p>
                Passionate about <strong className="text-ink">software quality</strong>, developer tooling, and
                practical applications of Generative AI — delivering production-ready solutions that drive real
                results.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted mb-3">
                Technologies I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex px-3.5 py-1.5 rounded-full text-sm font-medium bg-mist text-ink-soft border border-black/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="/Devin_Gundaniya.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-6 py-3"
              >
                Download Resume
              </a>
              <a href="mailto:hello@devingundaniya.com" className="btn-secondary text-sm px-6 py-3">
                Get in Touch
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  data-animate
                  className="surface-card p-6 shadow-sm hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="icon-tile mb-4">
                    <Icon size={22} />
                  </div>
                  <h4 className="font-bold text-ink text-lg mb-2">{item.label}</h4>
                  <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
