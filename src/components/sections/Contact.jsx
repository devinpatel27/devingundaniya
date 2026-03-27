import emailjs from '@emailjs/browser'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'
import { FiLinkedin, FiMail, FiMessageSquare, FiPhone, FiSend } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const contactInfo = [
    {
        icon: FiMail,
        label: 'Email',
        value: 'devinpatel2708@gmail.com',
        href: 'mailto:devinpatel2708@gmail.com',
        color: 'from-blue-500 to-blue-600',
    },
    {
        icon: FiPhone,
        label: 'Phone',
        value: '+91 81419 45589',
        href: 'tel:+918141945589',
        color: 'from-green-500 to-emerald-600',
    },
    {
        icon: FiLinkedin,
        label: 'LinkedIn',
        value: 'Devin Gundaniya',
        href: 'https://www.linkedin.com/in/devin-gundaniya/',
        color: 'from-blue-600 to-indigo-600',
    },
]

export default function Contact() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-50px' })

    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const validate = () => {
        const err = {}
        if (!form.name.trim()) err.name = 'Name is required'
        if (!form.email.trim()) err.email = 'Email is required'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Invalid email address'
        if (!form.message.trim()) err.message = 'Message is required'
        else if (form.message.trim().length < 10) err.message = 'Message must be at least 10 characters'
        return err
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((f) => ({ ...f, [name]: value }))
        if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const err = validate()
        if (Object.keys(err).length) {
            setErrors(err)
            return
        }
        try {
            // Replace these with your actual EmailJS credentials
            const serviceId = 'YOUR_SERVICE_ID'
            const templateId = 'YOUR_TEMPLATE_ID'
            const publicKey = 'YOUR_PUBLIC_KEY'

            if (serviceId === 'YOUR_SERVICE_ID') {
                throw new Error("EmailJS not configured. Please add your keys in Contact.jsx")
            }

            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: form.name,
                    to_name: 'Devin',
                    from_email: form.email,
                    to_email: 'devinpatel2708@gmail.com',
                    message: form.message,
                },
                publicKey
            )

            toast.success('Message sent! I\'ll respond within 24 hours. 🎉', { duration: 4000 })
            setForm({ name: '', email: '', message: '' })
        } catch (error) {
            console.error('EmailJS Error:', error)
            toast.error(error.message || 'Failed to send message. Please try again.', { duration: 5000 })
        } finally {
            setLoading(false)
        }
    }

    return (
        <section id="contact" className="section-padding bg-[#020617] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
            <div className="absolute bottom-1/3 right-0 w-96 h-96 rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl pointer-events-none" />

            <div className="container-max relative z-10">
                <SectionHeader
                    badge="Get In Touch"
                    title="Let's Work "
                    titleAccent="Together"
                    subtitle="Have a project in mind? Let's talk about how I can help you build something amazing."
                />

                <div ref={ref} className="grid lg:grid-cols-2 gap-12 mt-12 max-w-6xl mx-auto">
                    {/* Left: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-3">Ready to start your project?</h3>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Whether you need a full-stack web application, a SaaS platform, or want to integrate AI into your existing product —
                            I'm here to help. Let's turn your vision into reality.
                        </p>

                        {/* Contact Items */}
                        <div className="space-y-4 mb-8">
                            {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                                <motion.div
                                    key={label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                                        <Icon className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">{label}</p>
                                        {href ? (
                                            <a href={href} className="text-white font-semibold hover:text-blue-400 transition-colors">{value}</a>
                                        ) : (
                                            <p className="text-white font-semibold">{value}</p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* WhatsApp CTA */}
                        <motion.a
                            href="https://wa.me/918141945589?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                        >
                            <FaWhatsapp size={22} />
                            Chat on WhatsApp
                        </motion.a>

                        {/* Response time */}
                        <div className="mt-8 glass-card p-4 flex items-center gap-3">
                            <FiMessageSquare className="text-blue-400 flex-shrink-0" size={20} />
                            <div>
                                <p className="text-sm font-semibold text-white">Average response time</p>
                                <p className="text-xs text-slate-400">Within 24 hours on business days</p>
                            </div>
                            <div className="ml-auto flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-xs text-green-400 font-medium">Available</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="glass-card p-8 space-y-5"
                        >
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-white">Send Me a Message</h3>
                                <p className="text-slate-400 text-sm mt-1">I'll get back to you as soon as possible.</p>
                            </div>

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Your Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all duration-200 ${errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'
                                        }`}
                                />
                                {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all duration-200 ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'
                                        }`}
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Message *</label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your project..."
                                    rows={5}
                                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all duration-200 resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'
                                        }`}
                                />
                                {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={!loading ? { scale: 1.02 } : {}}
                                whileTap={!loading ? { scale: 0.98 } : {}}
                                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                        />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <FiSend size={18} />
                                        Send Message
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
