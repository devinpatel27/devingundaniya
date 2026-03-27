import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiGithub, FiHeart, FiLinkedin, FiMail } from 'react-icons/fi'
import { Link } from 'react-scroll'

const footerLinks = [
    { label: 'Home', to: 'hero' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'skills' },
    { label: 'Services', to: 'services' },
    { label: 'Projects', to: 'projects' },
    { label: 'Contact', to: 'contact' },
]

const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/devin-gundaniya', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:devinpatel2708@gmail.com', label: 'Email' },
    { icon: FaWhatsapp, href: 'https://wa.me/918141945589', label: 'WhatsApp' },
]

export default function Footer() {
    return (
        <footer className="bg-[#020617] border-t border-blue-500/10 relative overflow-hidden">
            {/* Top gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
                                DG
                            </div>
                            <span className="font-bold text-white text-lg">Devin Gundaniya</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            AI-Integrated Full Stack Developer building scalable web applications with modern technologies and Generative AI.
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-green-400 text-xs font-medium">Available for new projects</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        smooth
                                        duration={600}
                                        offset={-80}
                                        className="text-slate-400 hover:text-white text-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Connect</h4>
                        <div className="flex gap-3 mb-4">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    whileHover={{ scale: 1.15, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                        <a
                            href="mailto:devinpatel2708@gmail.com"
                            className="text-slate-400 hover:text-blue-400 text-sm transition-colors block"
                        >
                            devinpatel2708@gmail.com
                        </a>
                        <a
                            href="tel:+918141945589"
                            className="text-slate-400 hover:text-blue-400 text-sm transition-colors block mt-1"
                        >
                            +91 81419 45589
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-blue-500/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm text-center sm:text-left">
                        © {new Date().getFullYear()} Devin Gundaniya. All rights reserved.
                    </p>
                    <p className="text-slate-500 text-sm flex items-center gap-1.5">
                        Built with <FiHeart className="text-red-400 animate-pulse" size={14} /> using React & Tailwind
                    </p>
                </div>
            </div>
        </footer>
    )
}
