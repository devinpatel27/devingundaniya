import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { Link } from 'react-scroll'

const navLinks = [
    { label: 'Home', to: 'hero' },
    { label: 'About', to: 'about' },
    { label: 'Experience', to: 'experience' },
    { label: 'Skills', to: 'skills' },
    { label: 'Services', to: 'services' },
    { label: 'Projects', to: 'projects' },
    { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-[#020617]/90 backdrop-blur-xl border-b border-blue-500/10 shadow-lg shadow-black/20'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="hero" smooth duration={600} className="cursor-pointer">
                        <motion.div
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-blue-500/30">
                                DG
                            </div>
                            <span className="font-bold text-white text-lg hidden sm:block">
                                Devin<span className="text-gradient"> Gundaniya</span>
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                smooth
                                duration={600}
                                offset={-80}
                                spy={true}
                                onSetActive={() => setActiveSection(link.to)}
                                className="cursor-pointer px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white transition-all duration-200 relative group focus-visible:ring-2 focus-visible:ring-blue-500/50"
                            >
                                <span className="relative z-10">{link.label}</span>
                                <span className={`absolute inset-0 rounded-lg bg-blue-500/10 transition-opacity duration-200 ${activeSection === link.to ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                    }`} />
                                {activeSection === link.to && (
                                    <motion.span
                                        layoutId="activeNav"
                                        className="absolute inset-0 rounded-lg bg-blue-500/10"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* CTA + Hamburger */}
                    <div className="flex items-center gap-3">
                        <Link to="contact" smooth duration={600} offset={-80} className="hidden lg:block">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-primary text-sm px-5 py-2.5"
                            >
                                Hire Me
                            </motion.button>
                        </Link>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500/50"
                        >
                            {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="lg:hidden overflow-hidden bg-[#0f172a]/95 backdrop-blur-xl border-t border-blue-500/10"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.to}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Link
                                        to={link.to}
                                        smooth
                                        duration={600}
                                        offset={-80}
                                        onClick={() => setIsOpen(false)}
                                        className="block px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-blue-500/10 transition-all duration-200 font-medium cursor-pointer"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <div className="pt-2">
                                <Link to="contact" smooth duration={600} offset={-80} onClick={() => setIsOpen(false)}>
                                    <button className="btn-primary w-full text-sm py-3">Hire Me</button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
