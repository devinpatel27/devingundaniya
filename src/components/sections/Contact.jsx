import { useState } from 'react'
import toast from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiCopy, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi'
import Magnetic from '../Magnetic'

const links = [
  { icon: FiMail, label: 'Email', value: 'hello@devingundaniya.com', href: 'mailto:hello@devingundaniya.com' },
  { icon: FiPhone, label: 'Phone', value: '+91 81419 45589', href: 'tel:+918141945589' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/devin-gundaniya', href: 'https://www.linkedin.com/in/devin-gundaniya/' },
]
const types = ['Full-Stack SaaS', 'AI Benchmark / LLM Eval', 'Web Application', 'Backend & APIs', 'Contract / Full-Time']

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
    try { await navigator.clipboard.writeText('hello@devingundaniya.com') } catch { /* noop */ }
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
    if (Object.keys(err).length) return setErrors(err)
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!key) {
      toast.error('Form key missing — opening mail client…')
      window.location.href = `mailto:hello@devingundaniya.com?subject=${encodeURIComponent(`Inquiry: ${type}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`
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
      toast.error(er.message || 'Failed — email me directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative bg-white border-t border-ink-950/10 overflow-hidden" aria-label="Contact">
      <div className="container-wide section-padding !pb-14">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-start">
          <div data-reveal>
            <p className="eyebrow text-brand-deep mb-5"><span className="eyebrow-line" /> Let&apos;s connect <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" /></p>
            <h2 className="display-font font-extrabold tracking-tight leading-[0.92] text-[clamp(2.8rem,7vw,5.5rem)]">
              Let&apos;s engineer<br />something<br /><span className="serif-accent font-normal text-brand">remarkable.</span>
            </h2>
            <p className="mt-6 text-slate-600 text-[15px] sm:text-lg max-w-lg leading-relaxed">A SaaS product, benchmarks for your AI models, or a role that needs both? My inbox replies within 24 hours.</p>

            <div className="mt-8 space-y-3">
              {links.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-ink-950/10 bg-paper-soft/60 p-4 hover:border-brand/50 hover:bg-white hover:-translate-y-0.5 transition-all duration-300">
                  <span className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-ink-950 text-brand-mist flex items-center justify-center"><Icon size={18} /></span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">{label}</span>
                      <span className="block font-bold text-[15px] group-hover:text-brand-deep transition-colors">{value}</span>
                    </span>
                  </span>
                  <FiArrowUpRight size={19} className="text-slate-300 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Magnetic>
                <a href="https://wa.me/918141945589?text=Hi%20Devin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-bold text-white hover:-translate-y-0.5 transition-transform" style={{ background: '#1FA855' }}>
                  <FaWhatsapp size={16} /> WhatsApp direct
                </a>
              </Magnetic>
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs border border-ink-950/12 hover:border-brand hover:text-brand-deep transition-colors">
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}{copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>
          </div>

          <div data-reveal>
            <form onSubmit={submit} noValidate aria-label="Contact form" className="rounded-[1.6rem] bg-ink-950 text-[#F6F4EE] p-6 sm:p-9 relative overflow-hidden noise shadow-ink">
              <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
              <div className="relative">
                <h3 className="display-font text-2xl font-extrabold">Send a direct message</h3>
                <p className="text-white/50 text-sm mt-1 mb-6">A few details — I reply within 24 hours.</p>
                <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
                  <input type="text" name="botcheck" value={form.botcheck} onChange={set} tabIndex={-1} autoComplete="off" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-2.5">Project interest</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {types.map((t) => (
                    <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t} className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all ${type === t ? 'bg-brand-mist text-ink-950 font-bold' : 'border border-white/12 text-white/60 hover:border-brand-mist/60 hover:text-white'}`}>{t}</button>
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="c-name" className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-1.5">Your name</label>
                    <input id="c-name" name="name" value={form.name} onChange={set} placeholder="Jane Cooper" autoComplete="name" className="w-full rounded-2xl bg-white/[0.06] border border-white/12 px-5 py-3.5 text-[15px] placeholder:text-white/30 focus:outline-none focus:border-brand-mist" />
                    {errors.name && <p className="text-red-300 text-xs mt-1.5">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-1.5">Email</label>
                    <input id="c-email" name="email" type="email" value={form.email} onChange={set} placeholder="you@company.com" autoComplete="email" className="w-full rounded-2xl bg-white/[0.06] border border-white/12 px-5 py-3.5 text-[15px] placeholder:text-white/30 focus:outline-none focus:border-brand-mist" />
                    {errors.email && <p className="text-red-300 text-xs mt-1.5">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-1.5">Project details</label>
                    <textarea id="c-msg" name="message" value={form.message} onChange={set} rows={4} placeholder="Goals, timeline, stack, or the role…" className="w-full rounded-2xl bg-white/[0.06] border border-white/12 px-5 py-3.5 text-[15px] placeholder:text-white/30 focus:outline-none focus:border-brand-mist resize-none min-h-[120px]" />
                    {errors.message && <p className="text-red-300 text-xs mt-1.5">{errors.message}</p>}
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-ink w-full mt-6 !py-4 font-bold disabled:opacity-60">
                  {loading ? 'Delivering…' : <><FiSend size={16} /> Send message to Devin</>}
                </button>
                <p className="mt-4 text-center font-mono text-[11px] text-white/35">Prefer email? hello@devingundaniya.com</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
