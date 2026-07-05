import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi2'
import { Link } from 'react-scroll'

const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:devinpatel2708@gmail.com', label: 'Email' },
]

const stats = [
    { value: '4+', label: 'Years Experience' },
    { value: '30+', label: 'Projects Delivered' },
    { value: '20+', label: 'Happy Clients' },
    { value: '10+', label: 'AI Benchmarks Designed' },
]

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center hero-bg grid-pattern overflow-hidden">
            {/* Glowing orbs */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl orb-animate pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl orb-animate pointer-events-none" style={{ animationDelay: '3s' }} />
            <div className="absolute top-3/4 left-1/2 w-64 h-64 rounded-full bg-cyan-600/5 blur-3xl pointer-events-none" />

            <div className="container-max section-padding relative z-10 w-full">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium mb-8"
                    >
                        <HiSparkles className="text-yellow-400" />
                        Available for freelance & full-time roles
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight tracking-tight"
                    >
                        Hi, I'm{' '}
                        <span className="text-gradient">Devin</span>
                        <br />
                        {/* <span className="text-gradient">Gundaniya</span> */}
                    </motion.h1>

                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex items-center justify-center gap-2 mb-6"
                    >
                        <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-500" />
                        <p className="text-blue-400 font-semibold text-base sm:text-lg md:text-xl tracking-wide uppercase">
                            Software Engineer & AI Evaluation Engineer
                        </p>
                        <div className="h-px w-8 bg-gradient-to-l from-transparent to-purple-500" />
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-2xl md:text-3xl font-bold text-white/90 mb-4"
                    >
                        Building scalable SaaS platforms
                        <br />
                        & <span className="text-gradient">AI benchmark evaluation</span> for frontier LLMs
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        I build production-grade web applications with React, Node.js, and Python — and design
                        software engineering benchmarks to evaluate AI coding agents across Docker, Linux, and Git workflows.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                    >
                        <Link to="contact" smooth duration={600} offset={-80}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-primary text-base px-8 py-4 flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                <span>🚀</span> Hire Me
                            </motion.button>
                        </Link>
                        <Link to="projects" smooth duration={600} offset={-80}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-secondary text-base px-8 py-4 flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                View Projects <span>→</span>
                            </motion.button>
                        </Link>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex items-center justify-center gap-4 mb-16"
                    >
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                whileHover={{ scale: 1.15, y: -3 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 transition-all duration-300"
                            >
                                <Icon size={20} />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
                    >
                        {stats.map(({ value, label }, i) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8 + i * 0.1 }}
                                className="glass-card p-4 text-center"
                            >
                                <div className="text-2xl font-bold text-gradient">{value}</div>
                                <div className="text-xs text-slate-400 mt-1">{label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
            >
                <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <FiArrowDown size={16} />
                </motion.div>
            </motion.div>
        </section>
    )
}
