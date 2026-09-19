import {
  FiBriefcase,
  FiCode,
  FiCpu,
  FiDownload,
  FiMail,
  FiShield,
  FiZap,
} from 'react-icons/fi'
import ScrollLink from '../ScrollLink'
import SectionHeader from '../SectionHeader'

const highlights = [
  {
    icon: FiBriefcase,
    title: '4+ Years Industry Experience',
    description: 'Delivering production SaaS, REST/GraphQL APIs, and enterprise cloud applications.',
  },
  {
    icon: FiCpu,
    title: 'AI Evaluation Engineering',
    description: 'Authoring TerminalBench tasks & evaluating frontier LLMs in Docker/Linux sandboxes.',
  },
  {
    icon: FiCode,
    title: 'MERN & Python Expertise',
    description: 'React, Next.js, Node.js, Express, FastAPI, MongoDB, PostgreSQL, and Redis.',
  },
  {
    icon: FiZap,
    title: 'Performance & Scale',
    description: 'Sub-second API latencies, high-concurrency WebSockets, and clean architectural design.',
  },
]

const coreTech = [
  'React.js',
  'Next.js',
  'Node.js',
  'Python 3',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'Docker',
  'Linux',
  'LLM Benchmarks',
  'OpenAI API',
  'TypeScript',
  'Tailwind CSS',
  'Socket.io',
  'Redis',
  'Git / CI/CD',
]

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-dark-900/40">
      {/* Background ambient orbs */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="About Devin"
          title="Engineering "
          titleAccent="Intelligent Software"
          subtitle="A passionate Full-Stack Engineer and AI Evaluation Specialist building resilient software and testing the boundaries of LLM capabilities."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative */}
          <div data-animate className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-emerald">
              <FiShield size={13} /> Production-Grade Excellence
            </div>

            <h3 className="display-font text-3xl sm:text-4xl font-bold text-white leading-tight">
              Bridging modern <span className="gradient-text-emerald">Full-Stack Development</span> with frontier{' '}
              <span className="gradient-text-cyan">AI Evaluation</span>
            </h3>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                With over <strong className="text-white font-semibold">4+ years</strong> of hands-on software development experience, I build scalable SaaS architectures, real-time streaming platforms, and enterprise data portals utilizing <strong className="text-emerald-400 font-medium">React.js, Node.js, Python, MongoDB, and PostgreSQL</strong>.
              </p>
              <p>
                In the AI domain, I specialize in <strong className="text-cyan-400 font-medium">AI Evaluation Engineering</strong> — architecting realistic software engineering benchmarks, hermetic Docker/Linux sandboxes, and automated verification suites that evaluate frontier LLMs on coding, debugging, and repository repair tasks.
              </p>
              <p>
                Whether building user-centric full-stack web apps or engineering bulletproof testbeds for AI coding agents, I focus on clean code, zero-flakiness deterministic testing, and high reliability.
              </p>
            </div>

            {/* Core Tech Stack Cloud */}
            <div className="pt-2">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Core Technologies & Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {coreTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-slate-200 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <a
                href="/Devin_Gundaniya.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs !py-3 !px-6"
              >
                <FiDownload size={14} /> Download Resume PDF
              </a>
              <ScrollLink to="contact">
                <span className="btn-secondary text-xs !py-3 !px-6 cursor-pointer">
                  <FiMail size={14} /> Contact Devin
                </span>
              </ScrollLink>
            </div>
          </div>

          {/* Right Column: 4 Key Pillars Cards */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  data-animate
                  className="glass-card p-6 flex flex-col justify-between group hover:border-emerald-500/40"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    <h4 className="display-font font-bold text-white text-lg mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
