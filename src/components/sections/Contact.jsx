import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUpRight, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'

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
    value: 'Devin Gundaniya',
    href: 'https://www.linkedin.com/in/devin-gundaniya/',
  },
]

const fieldClass =
  'contact-field w-full bg-transparent border-0 border-b border-black/15 px-0 py-3.5 text-base text-ink placeholder:text-muted/60 focus:outline-none focus:border-brand transition-colors duration-300'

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
    <section id="contact" className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute -top-32 right-0 w-[55%] h-[70%] opacity-70"
          style={{
            background:
              'radial-gradient(ellipse at 80% 20%, rgba(15,118,110,0.08), transparent 58%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[45%] h-[50%] opacity-60"
          style={{
            background:
              'radial-gradient(ellipse at 10% 90%, rgba(45,212,191,0.07), transparent 55%)',
          }}
        />
      </div>

      <div className="container-max relative z-10 section-padding">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 xl:gap-24 items-start">
          <div data-animate className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-brand mb-5">
              Contact
            </p>
            <h2 className="display-font text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-ink leading-[1.05] mb-6">
              Let&apos;s build
              <br />
              something
              <br />
              <span className="brand-text">remarkable.</span>
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed mb-10 max-w-md">
              Tell me about your SaaS idea, AI product, or evaluation challenge — I usually reply within a day.
            </p>

            <div className="space-y-1 mb-10">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 py-4 border-b border-black/8 hover:border-brand/40 transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-mist flex items-center justify-center text-brand flex-shrink-0 group-hover:bg-brand-soft transition-colors">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-0.5">
                      {label}
                    </span>
                    <span className="block font-semibold text-ink truncate group-hover:text-brand-deep transition-colors">
                      {value}
                    </span>
                  </span>
                  <FiArrowUpRight
                    size={18}
                    className="text-muted/50 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                  />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/918141945589?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{ background: '#25D366' }}
              >
                <FaWhatsapp size={18} />
                WhatsApp
              </a>
              <p className="text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available · replies in 24h
                </span>
              </p>
            </div>
          </div>

          <div data-animate className="w-full">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative rounded-[1.75rem] sm:rounded-[2rem] bg-mist/70 border border-black/5 p-6 sm:p-8 md:p-10"
              aria-label="Contact form"
            >
              <div className="mb-8">
                <h3 className="display-font text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  Send a message
                </h3>
                <p className="text-muted text-sm mt-2">A few details is all I need to get started.</p>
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

              <div className="space-y-7">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] uppercase tracking-[0.16em] text-muted font-semibold mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className={`${fieldClass} ${errors.name ? 'border-red-400' : ''}`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-2" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] uppercase tracking-[0.16em] text-muted font-semibold mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={`${fieldClass} ${errors.email ? 'border-red-400' : ''}`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-2" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] uppercase tracking-[0.16em] text-muted font-semibold mb-1">
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What are you building? Goals, timeline, links…"
                    rows={4}
                    autoComplete="off"
                    aria-invalid={!!errors.message}
                    className={`${fieldClass} resize-none min-h-[120px] ${errors.message ? 'border-red-400' : ''}`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-2" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div ref={statusRef} aria-live="polite" aria-atomic="true" className="sr-only">
                {statusMessage}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group mt-9 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full brand-bg font-semibold text-white shadow-brand hover:opacity-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  'Sending…'
                ) : (
                  <>
                    Send message
                    <FiArrowUpRight
                      size={18}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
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
