import { useState } from 'react'
import toast from 'react-hot-toast'
import { m } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiCopy, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi'
import ChapterHead from '../ChapterHead'
import { contact } from '../../data/site'

const links = [
  { icon: FiMail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: FiPhone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/devin-gundaniya', href: 'https://www.linkedin.com/in/devin-gundaniya/' },
]
const types = ['Full-Stack SaaS', 'AI Benchmark / LLM Eval', 'Web Application', 'Backend & APIs', 'Contract / Full-Time']

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-1.5">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="text-red-300 text-xs mt-1.5">{error}</p>}
    </div>
  )
}

const inputCls = (bad) =>
  `w-full rounded-2xl bg-white/[0.06] border px-5 py-3.5 text-[15px] placeholder:text-white/30 focus:outline-none transition-colors ${bad ? 'border-red-300/70 focus:border-red-300' : 'border-white/12 focus:border-brand-mist'}`

/**
 * § 09 Contact. Engine: Framer Motion for the project-type pill indicator. Form posts to Web3Forms, or falls back
 * to the visitor's mail app when no access key is configured.
 */
export default function Contact() {
  const [type, setType] = useState('Full-Stack SaaS')
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e2) => ({ ...e2, [name]: '' }))
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email) } catch { /* noop */ }
    setCopied(true)
    toast.success('Email copied')
    setTimeout(() => setCopied(false), 2500)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (form.botcheck) return
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email'
    if (form.message.trim().length < 8) err.message = 'Tell me a little more (8+ chars)'
    if (Object.keys(err).length) {
      setErrors(err)
      document.getElementById(`c-${Object.keys(err)[0] === 'message' ? 'msg' : Object.keys(err)[0]}`)?.focus()
      return
    }
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!key) {
      toast('Opening your email app…', { icon: '✉️' })
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Inquiry: ${type}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`
      return
    }
    try {
      setLoading(true)
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, name: form.name.trim(), email: form.email.trim(), project_type: type, message: form.message.trim(), subject: `Portfolio: ${type} — ${form.name.trim()}`, from_name: 'Devin Portfolio' }),
      })
      const d = await r.json()
      if (!r.ok || !d.success) throw new Error(d.message || 'Send failed')
      toast.success('Delivered — I reply within 24h.')
      setForm({ name: '', email: '', message: '', botcheck: '' })
    } catch (er) {
      toast.error(er.message || `Failed — email me directly at ${contact.email}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative bg-ink-950 text-[#F6F4EE] overflow-hidden noise" aria-label="Contact">
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div className="absolute -top-60 right-[-10%] w-[800px] h-[800px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(15,118,110,0.3), transparent)' }} aria-hidden="true" />

      <div className="container-wide relative z-10 pt-20 sm:pt-28 pb-16">
        <ChapterHead id="contact" dark title="Let’s engineer something" accent="remarkable." note="A SaaS product, benchmarks for your AI models, or a role that needs both? My inbox replies within 24 hours." />

        {/* Big magnetic email */}
        <div className="mb-14 sm:mb-20">
          <a
            href={`mailto:${contact.email}`}
            data-cursor-label="Write"
            className="group inline-block display-font font-extrabold tracking-tight text-[clamp(1.9rem,6.4vw,6rem)] leading-none text-[#F6F4EE] hover:text-brand-mist transition-colors duration-500 break-all sm:break-normal"
          >
            {contact.email}
            <span className="block h-[3px] mt-3 bg-current origin-left scale-x-[0.15] group-hover:scale-x-100 transition-transform duration-700 ease-out-expo" aria-hidden="true" />
          </a>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-16 items-start">
          <div>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {links.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center justify-between gap-4 py-5">
                    <span className="flex items-center gap-4 min-w-0">
                      <span className="w-11 h-11 shrink-0 rounded-xl border border-white/12 text-brand-mist flex items-center justify-center group-hover:bg-brand-mist group-hover:text-ink-950 transition-colors duration-300"><Icon size={18} /></span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</span>
                        <span className="block font-bold text-[15px] sm:text-lg truncate transition-transform duration-500 ease-out-expo group-hover:translate-x-2">{value}</span>
                      </span>
                    </span>
                    <FiArrowUpRight size={20} className="shrink-0 text-white/30 group-hover:text-brand-mist group-hover:rotate-45 transition-all duration-500" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`${contact.whatsapp}?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-bold text-ink-950 bg-[#25D366] hover:-translate-y-0.5 transition-transform">
                <FaWhatsapp size={16} /> WhatsApp direct
              </a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs border border-white/15 text-white/75 hover:border-brand-mist hover:text-brand-mist transition-colors">
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}{copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">{contact.location} · Remote-friendly · Replies within 24h</p>
          </div>

          <form onSubmit={submit} noValidate aria-label="Contact form" className="rounded-[1.6rem] bg-white/[0.04] border border-white/10 p-6 sm:p-9">
            <h3 className="display-font text-2xl font-extrabold">Send a direct message</h3>
            <p className="text-white/50 text-sm mt-1 mb-6">A few details — I reply within 24 hours.</p>
            <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
              <input type="text" name="botcheck" value={form.botcheck} onChange={set} tabIndex={-1} autoComplete="off" />
            </div>
            <p id="c-type-label" className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-2.5">Project interest</p>
            <div className="flex flex-wrap gap-2 mb-6" role="group" aria-labelledby="c-type-label">
              {types.map((t) => (
                <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t} className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors ${type === t ? 'text-ink-950 font-bold' : 'border border-white/12 text-white/60 hover:border-brand-mist/60 hover:text-white'}`}>
                  {type === t && <m.span layoutId="contact-type" className="absolute inset-0 rounded-full bg-brand-mist" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
            <div className="space-y-4">
              <Field id="c-name" label="Your name" error={errors.name}>
                <input id="c-name" name="name" value={form.name} onChange={set} placeholder="Jane Cooper" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-error' : undefined} className={inputCls(errors.name)} />
              </Field>
              <Field id="c-email" label="Email" error={errors.email}>
                <input id="c-email" name="email" type="email" value={form.email} onChange={set} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-error' : undefined} className={inputCls(errors.email)} />
              </Field>
              <Field id="c-msg" label="Project details" error={errors.message}>
                <textarea id="c-msg" name="message" value={form.message} onChange={set} rows={4} placeholder="Goals, timeline, stack, or the role…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-msg-error' : undefined} className={`${inputCls(errors.message)} resize-none`} />
              </Field>
            </div>
            <button type="submit" disabled={loading} className="btn-ink w-full mt-6 !py-4 font-bold disabled:opacity-60" data-cursor-label="Send">
              {loading ? 'Delivering…' : <><FiSend size={16} /> Send message to Devin</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
