import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import SectionHeader from '../SectionHeader'

const services = [
    {
        icon: FiGlobe,
        title: 'Static Website Development',
        description: 'Beautiful, lightning-fast static websites optimized for performance and SEO.',
        features: ['Pixel-perfect designs', 'Mobile-first responsive', 'SEO optimized', 'Ultra-fast loading'],
        tech: ['React.js', 'Next.js', 'Tailwind CSS'],
        color: 'from-blue-500 to-blue-600',
        glow: 'rgba(59, 130, 246, 0.2)',
    },
    {
        icon: FiDatabase,
        title: 'CRM Development',
        description: 'Custom CRM systems tailored to streamline your business operations and customer management.',
        features: ['Customer management', 'Sales pipeline', 'Analytics dashboard', 'Role-based access'],
        tech: ['React.js', 'Node.js', 'MongoDB'],
        color: 'from-cyan-500 to-teal-600',
        glow: 'rgba(6, 182, 212, 0.2)',
    },
    {
        icon: FiLayers,
        title: 'SaaS Platform Development',
        description: 'End-to-end SaaS product development with subscriptions, multi-tenancy, and scaling built in.',
        features: ['Multi-tenant architecture', 'Stripe integration', 'Admin dashboard', 'Cloud deployment'],
        tech: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
        color: 'from-purple-500 to-violet-600',
        glow: 'rgba(168, 85, 247, 0.2)',
    },
    {
        icon: FiCode,
        title: 'Full Stack Web Applications',
        description: 'Robust, scalable full-stack applications from concept to production-ready deployment.',
        features: ['REST/GraphQL APIs', 'Authentication & security', 'Real-time features', 'Performance optimization'],
        tech: ['MERN Stack', 'JWT', 'Socket.io'],
        color: 'from-pink-500 to-rose-600',
        glow: 'rgba(236, 72, 153, 0.2)',
    },
    {
        icon: FiLink,
        title: 'API Development & Integration',
        description: 'Scalable REST APIs and seamless third-party integrations to connect your digital ecosystem.',
        features: ['RESTful API design', 'Third-party integration', 'API documentation', 'Rate limiting & caching'],
        tech: ['Node.js', 'Express.js', 'MongoDB'],
        color: 'from-amber-500 to-orange-600',
        glow: 'rgba(245, 158, 11, 0.2)',
    },
    {
        icon: FiCpu,
        title: 'AI-Powered Web Solutions',
        description: 'Cutting-edge AI integrations that make your product smarter, faster, and more user-friendly.',
        features: [
            'AI chatbot integration (support & automation)',
            'LLM benchmark design & AI evaluation workflows',
            'AI content generation tools',
            'Workflow automation with AI',
        ],
        tech: ['OpenAI API', 'LangChain', 'Node.js', 'React.js'],
        color: 'from-violet-500 to-purple-600',
        glow: 'rgba(139, 92, 246, 0.3)',
        featured: true,
    },
]

function ServiceCard({ service, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })
    const Icon = service.icon

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`glass-card card-shine flex flex-col h-full overflow-hidden transition-all duration-300 hover:-translate-y-2 relative ${service.featured ? 'ring-1 ring-purple-500/30' : ''
                }`}
            style={{
                '--hover-shadow': service.glow,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 20px 60px ${service.glow}`
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = ''
            }}
        >
            {service.featured && (
                <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                        <HiSparkles size={10} />
                        NEW AI
                    </span>
                </div>
            )}

            <div className="p-6 flex flex-col h-full">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg flex-shrink-0`}>
                    <Icon className="text-white" size={26} />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                    {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mt-1.5 flex-shrink-0`} />
                            {feat}
                        </li>
                    ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                    {service.tech.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default function Services() {
    return (
        <section id="services" className="section-padding bg-[#020617] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

            {/* Background glows */}
            <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl pointer-events-none" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="What I Do"
                    title="Services I "
                    titleAccent="Offer"
                    subtitle="From static websites to AI-powered platforms — I deliver solutions that drive growth and delight users."
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {services.map((service, i) => (
                        <ServiceCard key={service.title} service={service} i={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
