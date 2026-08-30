import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiSend,
} from 'react-icons/fi'

const contactLinks = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'hello@devingundaniya.com',
    href: 'mailto:hello@devingundaniya.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 81419 45589',
    href: 'tel:+918141945589',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/devin-gundaniya',
    href: 'https://www.linkedin.com/in/devin-gundaniya/',
  },
]

const projectTypes = [
  'Full-Stack SaaS',
  'AI Benchmark / LLM Eval',
  'Web Application',
  'Backend & APIs',
  'Contract / Full-Time Role',
]

export default function Contact() {
  const statusRef = useRef(null)
  const [selectedType, setSelectedType] = useState('Full-Stack SaaS')
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name'
    if (!form.email.trim()) err.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Invalid email address'
    if (!form.message.trim()) err.message = 'Please provide brief project details'
    else if (form.message.trim().length < 8) err.message = 'Message must be at least 8 characters'
    return err
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@devingundaniya.com')
    setCopiedEmail(true)
    toast.success('Email copied: hello@devingundaniya.com', {
      duration: 3000,
      style: {
        background: '#0c1216',
        color: '#34d399',
        border: '1px solid rgba(16, 185, 129, 0.3)',
      },
    })
    setTimeout(() => setCopiedEmail(false), 3000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.botcheck) return

    const err = validate()
    if (Object.keys(err).length) {
      setErrors(err)
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      toast.error('Contact form endpoint key not configured. Opening your mail client...', {
        duration: 4000,
      })
      window.location.href = `mailto:hello@devingundaniya.com?subject=Project Inquiry (${selectedType})&body=Hi Devin,%0D%0A%0D%0A${encodeURIComponent(
        form.message
      )}%0D%0A%0D%0AFrom: ${encodeURIComponent(form.name)} (${encodeURIComponent(form.email)})`
      return
    }

    try {
      setLoading(true)
      setStatusMessage('Sending your message...')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          project_type: selectedType,
          message: form.message.trim(),
          subject: `Portfolio Inquiry: ${selectedType} from ${form.name.trim()}`,
          from_name: 'Devin Gundaniya Portfolio',
          botcheck: form.botcheck,
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message')
      }

      const successMsg = "Message delivered! I'll reply within 24 hours."
      setStatusMessage(successMsg)
      toast.success(successMsg, { duration: 4000 })
      setForm({ name: '', email: '', message: '', botcheck: '' })
      setErrors({})
    } catch (error) {
      console.error('Web3Forms Error:', error)
      const errorMsg = error.message || 'Failed to send message. Please try emailing directly.'
      setStatusMessage(errorMsg)
      toast.error(errorMsg, { duration: 5000 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-dark-950">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Left Column: Direct Links & Value Proposition */}
          <div data-animate className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-emerald">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Let&apos;s Connect
            </div>

            <h2 className="display-font text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Let&apos;s engineer <br />
              something <span className="gradient-text-emerald">extraordinary.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-lg">
              Have a SaaS product in mind, need software engineering benchmarks for your AI models, or looking for a talented engineer? Let&apos;s talk.
            </p>

            {/* Direct Connect Links */}
            <div className="space-y-3 pt-2">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-card p-4 flex items-center justify-between group hover:border-emerald-500/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="block text-[11px] font-mono uppercase text-slate-400">
                        {label}
                      </span>
                      <span className="block font-medium text-sm sm:text-base text-slate-100 group-hover:text-emerald-400 transition-colors">
                        {value}
                      </span>
                    </div>
                  </div>
                  <FiArrowUpRight
                    size={18}
                    className="text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </a>
              ))}
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/918141945589?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
              >
                <FaWhatsapp size={16} /> WhatsApp Direct
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono font-medium text-slate-300 bg-white/5 border border-white/10 hover:border-emerald-500/40 hover:text-emerald-400 transition-all"
              >
                {copiedEmail ? <FiCheck size={14} className="text-emerald-400" /> : <FiCopy size={14} />}
                <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div data-animate>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card p-6 sm:p-8 md:p-10 border border-white/10 relative"
              aria-label="Contact form"
            >
              <div className="mb-6">
                <h3 className="display-font text-2xl font-bold text-white mb-1.5">
                  Send a Direct Message
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Fill in a few details and I will reply within 24 hours.
                </p>
              </div>

              {/* Botcheck Honeypot */}
              <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
                <input
                  type="text"
                  name="botcheck"
                  value={form.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Project Type Selector */}
              <div className="mb-6">
                <label className="block text-xs font-mono uppercase text-slate-400 mb-2.5">
                  Project Interest
                </label>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                        selectedType === type
                          ? 'bg-emerald-500 text-dark-950 font-bold shadow-glow'
                          : 'bg-white/5 text-slate-300 border border-white/5 hover:bg-white/10'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className={`contact-input ${errors.name ? '!border-red-400' : ''}`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`contact-input ${errors.email ? '!border-red-400' : ''}`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Project / Message Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your goals, requirements, timeline, or question..."
                    rows={4}
                    aria-invalid={Boolean(errors.message)}
                    className={`contact-input resize-none min-h-[120px] ${errors.message ? '!border-red-400' : ''}`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                </div>
              </div>

              <div ref={statusRef} aria-live="polite" className="sr-only">
                {statusMessage}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full mt-6 !py-4 justify-center shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  'Delivering Message...'
                ) : (
                  <>
                    <FiSend size={16} /> Send Message to Devin
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
