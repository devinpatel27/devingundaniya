import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'
import { FiLinkedin, FiMail, FiMessageSquare, FiPhone, FiSend } from 'react-icons/fi'

const contactInfo = [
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
    value: 'Devin Gundaniya',
    href: 'https://www.linkedin.com/in/devin-gundaniya/',
  },
]

export default function Contact() {
  const statusRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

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
    if (form.botcheck) return

    const err = validate()
    if (Object.keys(err).length) {
      setErrors(err)
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      toast.error('Contact form is not configured. Please email hello@devingundaniya.com directly.', {
        duration: 6000,
      })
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
          message: form.message.trim(),
          subject: `Portfolio contact from ${form.name.trim()}`,
          from_name: 'Devin Gundaniya Portfolio',
          botcheck: form.botcheck,
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message')
      }

      const successMsg = "Message sent! I'll respond within 24 hours."
      setStatusMessage(successMsg)
      toast.success(successMsg, { duration: 4000 })
      setForm({ name: '', email: '', message: '', botcheck: '' })
      setErrors({})
    } catch (error) {
      console.error('Web3Forms Error:', error)
      const errorMsg = error.message || 'Failed to send message. Please try again or email directly.'
      setStatusMessage(errorMsg)
      toast.error(errorMsg, { duration: 5000 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-mist">
      <div className="grain-spray absolute -left-20 top-10 w-80 h-80 opacity-40" />
      <div className="grain-spray absolute -right-16 bottom-0 w-96 h-96 opacity-30" />

      <div className="container-max relative z-10">
        <div data-animate className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full brand-soft text-sm font-semibold mb-5">
            <span className="w-2 h-2 rounded-full brand-bg" />
            Get In Touch
          </div>
          <h2 className="display-font text-4xl md:text-5xl font-bold mb-4 tracking-tight text-ink">
            Let&apos;s work together
          </h2>
          <p className="text-muted text-base md:text-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s talk about full-stack development, AI integration, or evaluation
            engineering.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mt-4 max-w-6xl mx-auto">
          <div
            data-animate
            className="rounded-[2rem] bg-ink text-white p-7 sm:p-8 flex flex-col shadow-soft"
          >
            <h3 className="display-font text-2xl font-bold mb-3">Ready to start your project?</h3>
            <p className="text-white/70 leading-relaxed mb-8">
              Whether you need a production SaaS platform, AI-powered application, or help evaluating frontier LLMs —
              I&apos;m here to help.
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider font-medium">{label}</p>
                    <a href={href} className="font-semibold text-white hover:text-brand-mist transition-colors">
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/918141945589?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full font-bold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: '#25D366' }}
            >
              <FaWhatsapp size={22} color="#fff" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="mt-auto pt-8">
              <div className="rounded-2xl bg-white/8 border border-white/12 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <FiMessageSquare size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">Average response time</p>
                  <p className="text-xs text-white/60">Within 24 hours on business days</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-300 font-medium">Available</span>
                </div>
              </div>
            </div>
          </div>

          <form
            data-animate
            onSubmit={handleSubmit}
            noValidate
            className="bg-white text-ink rounded-[2rem] p-7 sm:p-8 space-y-5 shadow-soft border border-black/5"
            aria-label="Contact form"
          >
            <div className="text-center mb-2">
              <h3 className="display-font text-xl font-bold">Send Me a Message</h3>
              <p className="text-muted text-sm mt-1">I&apos;ll get back to you as soon as possible.</p>
            </div>

            <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="botcheck">Do not fill this out</label>
              <input
                type="text"
                id="botcheck"
                name="botcheck"
                value={form.botcheck}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-ink-soft mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                autoComplete="name"
                aria-invalid={!!errors.name}
                className={`w-full px-4 py-3 rounded-2xl bg-mist border text-ink placeholder:text-muted/70 transition-all ${
                  errors.name ? 'border-red-400' : 'border-black/8'
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-ink-soft mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={`w-full px-4 py-3 rounded-2xl bg-mist border text-ink placeholder:text-muted/70 transition-all ${
                  errors.email ? 'border-red-400' : 'border-black/8'
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-ink-soft mb-2">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                autoComplete="off"
                aria-invalid={!!errors.message}
                className={`w-full px-4 py-3 rounded-2xl bg-mist border text-ink placeholder:text-muted/70 transition-all resize-none ${
                  errors.message ? 'border-red-400' : 'border-black/8'
                }`}
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div ref={statusRef} aria-live="polite" aria-atomic="true" className="sr-only">
              {statusMessage}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                'Sending...'
              ) : (
                <>
                  <FiSend size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
