import { FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const services = [
  {
    icon: FiGlobe,
    title: 'Static Website Development',
    description: 'Beautiful, lightning-fast static websites optimized for performance and SEO.',
    features: ['Pixel-perfect designs', 'Mobile-first responsive', 'SEO optimized', 'Ultra-fast loading'],
    tech: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    icon: FiDatabase,
    title: 'CRM Development',
    description: 'Custom CRM systems tailored to streamline your business operations and customer management.',
    features: ['Customer management', 'Sales pipeline', 'Analytics dashboard', 'Role-based access'],
    tech: ['React.js', 'Node.js', 'MongoDB'],
  },
  {
    icon: FiLayers,
    title: 'SaaS Platform Development',
    description: 'End-to-end SaaS product development with subscriptions, multi-tenancy, and scaling built in.',
    features: ['Multi-tenant architecture', 'Stripe integration', 'Admin dashboard', 'Cloud deployment'],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
  },
  {
    icon: FiCode,
    title: 'Full Stack Web Applications',
    description: 'Robust, scalable full-stack applications from concept to production-ready deployment.',
    features: ['REST/GraphQL APIs', 'Authentication & security', 'Real-time features', 'Performance optimization'],
    tech: ['MERN Stack', 'JWT', 'Socket.io'],
  },
  {
    icon: FiLink,
    title: 'API Development & Integration',
    description: 'Scalable REST APIs and seamless third-party integrations to connect your digital ecosystem.',
    features: ['RESTful API design', 'Third-party integration', 'API documentation', 'Rate limiting & caching'],
    tech: ['Node.js', 'Express.js', 'MongoDB'],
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
    featured: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-mist">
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
            return (
              <article
                key={service.title}
                data-animate
                className="surface-card p-7 flex flex-col h-full shadow-sm transition-transform duration-300 hover:-translate-y-1.5"
              >
                {service.featured && (
                  <span className="self-start mb-4 px-3 py-1 rounded-full text-xs font-bold brand-bg">
                    Featured
                  </span>
                )}
                <div className="icon-tile mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="display-font text-xl font-bold text-ink mb-3">{service.title}</h3>
                <p className="text-sm leading-relaxed mb-5 text-muted">{service.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 brand-bg" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5">
                  {service.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-mist text-ink-soft border border-black/5"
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
