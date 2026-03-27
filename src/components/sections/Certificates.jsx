import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionHeader from '../SectionHeader'

const certificates = [
    {
        id: 1,
        title: 'Artificial Intelligence (AI) + ChatGPT',
        issuer: 'Udemy',
        image: '/AI+GPT.jpg',
        gradient: 'from-blue-500/20 to-purple-500/10',
        border: 'border-blue-500/20',
        accent: '#3b82f6',
    },
    {
        id: 2,
        title: 'Web Design for Beginners',
        issuer: 'Udemy',
        image: '/web_design.jpg',
        gradient: 'from-pink-500/20 to-rose-500/10',
        border: 'border-pink-500/20',
        accent: '#ec4899',
    },
    {
        id: 3,
        title: 'Practical Guide to Using AI 8 PDU',
        issuer: 'Udemy',
        image: '/PDU.jpg',
        gradient: 'from-emerald-500/20 to-teal-500/10',
        border: 'border-emerald-500/20',
        accent: '#10b981',
    },
    {
        id: 4,
        title: 'JavaScript Course: Zero to Expert',
        issuer: 'Udemy',
        image: '/javascript_zero_to_export.jpg',
        gradient: 'from-amber-500/20 to-yellow-500/10',
        border: 'border-amber-500/20',
        accent: '#f59e0b',
    },
]

function CertificateCard({ cert, i }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`glass-card p-4 rounded-xl border ${cert.border} group hover:-translate-y-2 transition-all duration-300`}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 10px 40px ${cert.accent}20`
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = ''
            }}
        >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-4 bg-slate-800/50">
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} z-10 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div>
                <h3 className="text-base font-bold text-white mb-1 group-hover:text-gradient transition-all line-clamp-2">{cert.title}</h3>
                <p className="text-xs text-slate-400 font-medium">{cert.issuer}</p>
            </div>
        </motion.div>
    )
}

export default function Certificates() {
    return (
        <section id="certificates" className="section-padding relative overflow-hidden bg-[#020617]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="Continuous Learning"
                    title="My "
                    titleAccent="Certifications"
                    subtitle="Professional certifications showcasing my commitment to continuous learning and skill development."
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-6xl mx-auto">
                    {certificates.map((cert, i) => (
                        <CertificateCard key={cert.id} cert={cert} i={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
