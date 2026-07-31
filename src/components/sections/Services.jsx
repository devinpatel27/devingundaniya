import { FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const services = [
  {
    icon: FiGlobe,
    title: 'Static Website Development',
    description: 'Beautiful, lightning-fast static websites optimized for performance and SEO.',
    features: ['Pixel-perfect designs', 'Mobile-first responsive', 'SEO optimized', 'Ultra-fast loading'],
    tech: ['React.js', 'Next.js', 'Tailwind CSS'],
    tone: 'bg-brand text-white',
  },
  {
    icon: FiDatabase,
    title: 'CRM Development',
    description: 'Custom CRM systems tailored to streamline your business operations and customer management.',
    features: ['Customer management', 'Sales pipeline', 'Analytics dashboard', 'Role-based access'],
    tech: ['React.js', 'Node.js', 'MongoDB'],
    tone: 'bg-brand-mist text-ink',
  },
  {
    icon: FiLayers,
    title: 'SaaS Platform Development',
    description: 'End-to-end SaaS product development with subscriptions, multi-tenancy, and scaling built in.',
    features: ['Multi-tenant architecture', 'Stripe integration', 'Admin dashboard', 'Cloud deployment'],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    tone: 'bg-brand-soft text-ink',
  },
  {
    icon: FiCode,
    title: 'Full Stack Web Applications',
    description: 'Robust, scalable full-stack applications from concept to production-ready deployment.',
    features: ['REST/GraphQL APIs', 'Authentication & security', 'Real-time features', 'Performance optimization'],
    tech: ['MERN Stack', 'JWT', 'Socket.io'],
    tone: 'bg-white text-ink border border-black/8',
  },
  {
    icon: FiLink,
    title: 'API Development & Integration',
    description: 'Scalable REST APIs and seamless third-party integrations to connect your digital ecosystem.',
    features: ['RESTful API design', 'Third-party integration', 'API documentation', 'Rate limiting & caching'],
    tech: ['Node.js', 'Express.js', 'MongoDB'],
    tone: 'bg-mist text-ink',
  },
  {
    icon: FiCpu,
    title: 'AI-Powered Web Solutions',
    description: 'Cutting-edge AI integrations that make your product smarter, faster, and more user-friendly.',
    features: [
      'AI chatbot integration',
      'LLM benchmark design & evaluation',
      'AI content generation tools',
      'Workflow automation with AI',
    ],
    tech: ['OpenAI API', 'LangChain', 'Node.js', 'React.js'],
    tone: 'bg-ink text-white',
    featured: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-mist">
      <div className="grain-spray left-[-10%] top-20 w-80 h-80 opacity-35" />
      <div className="container-max relative z-10">
        <SectionHeader
          badge="What I Do"
          title="All kinds of "
          titleAccent="coding solutions."
          subtitle="From static websites to AI-powered platforms — solutions that drive growth and delight users."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {services.map((service) => {
            const Icon = service.icon
            const isDark = service.tone.includes('text-white')
            return (
              <article
                key={service.title}
                data-animate
                className={`rounded-[28px] p-7 flex flex-col h-full shadow-sm transition-transform duration-300 hover:-translate-y-1.5 ${service.tone}`}
              >
                {service.featured && (
                  <span
                    className={`self-start mb-4 px-3 py-1 rounded-full text-xs font-bold ${
                      isDark ? 'bg-white/15 text-white' : 'bg-brand text-white'
                    }`}
                  >
                    Featured
                  </span>
                )}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                    isDark ? 'bg-white/15' : 'bg-brand text-white'
                  }`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="display-font text-xl font-bold mb-3">{service.title}</h3>
                <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-white/75' : 'text-muted'}`}>
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${isDark ? 'text-white/90' : 'text-ink-soft'}`}
                    >
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDark ? 'bg-white' : 'bg-brand'}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className={`flex flex-wrap gap-2 pt-4 border-t ${isDark ? 'border-white/15' : 'border-black/5'}`}>
                  {service.tech.map((t) => (
                    <span
                      key={t}
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        isDark ? 'bg-white/10 text-white' : 'bg-white text-ink-soft border border-black/5'
                      }`}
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
