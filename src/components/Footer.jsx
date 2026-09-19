import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Logo from './Logo'
import Magnetic from './Magnetic'
import ScrollLink from './ScrollLink'
import { getLenis } from '../lib/smoothScroll'

const links = [
  { label: 'Manifesto', to: 'about' }, { label: 'Work', to: 'projects' }, { label: 'AI Lab', to: 'ai-eval' },
  { label: 'Stack', to: 'skills' }, { label: 'Journey', to: 'experience' }, { label: 'Method', to: 'process' },
  { label: 'Services', to: 'services' }, { label: 'Contact', to: 'contact' },
]

export default function Footer() {
  const top = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 1.4 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-ink-950 text-[#F6F4EE] relative overflow-hidden noise" aria-label="Footer">
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div className="container-wide relative z-10 pt-16 sm:pt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <p className="eyebrow text-brand-mist mb-4"><span className="eyebrow-line" /> Got a project in mind?</p>
            <a href="mailto:hello@devingundaniya.com" className="group display-font font-extrabold tracking-tight leading-[0.95] text-[clamp(2.4rem,7vw,5rem)] hover:text-brand-mist transition-colors">
              Let&apos;s talk <FiArrowUpRight className="inline-block -mt-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" size={48} />
            </a>
            <p className="mt-3 font-mono text-sm text-white/50">hello@devingundaniya.com · +91 81419 45589</p>
          </div>
          <Magnetic>
            <button type="button" onClick={top} className="w-16 h-16 rounded-full border border-brand-mist/40 text-brand-mist flex items-center justify-center hover:bg-brand-mist hover:text-ink-950 transition-all" aria-label="Back to top">
              <FiArrowUp size={22} />
            </button>
          </Magnetic>
        </div>

        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-10 py-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo className="w-10 h-10 rounded-xl ring-1 ring-white/15" />
              <div>
                <p className="display-font font-bold text-lg leading-none">Devin Gundaniya</p>
                <p className="font-mono text-[11px] text-brand-mist mt-1">SOFTWARE × AI EVAL ENGINEER</p>
              </div>
            </div>
            <p className="text-white/50 text-sm max-w-sm leading-relaxed">Full-stack SaaS with React, Node & Python — plus reproducible Linux / Docker harnesses that evaluate frontier AI coding agents.</p>
            <p className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/12 font-mono text-[11px] text-brand-mist"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Open for high-impact work</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/40 mb-4">Sitemap</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              {links.map((l) => (
                <li key={l.to}><ScrollLink to={l.to} className="text-white/60 hover:text-brand-mist transition-colors">{l.label}</ScrollLink></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/40 mb-4">Connect</p>
            <div className="flex gap-2.5 mb-5">
              {[
                { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
                { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
                { icon: FaWhatsapp, href: 'https://wa.me/918141945589', label: 'WhatsApp' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-xl border border-white/12 flex items-center justify-center text-white/60 hover:text-ink-950 hover:bg-brand-mist hover:border-brand-mist transition-all"><Icon size={16} /></a>
              ))}
            </div>
            <a href="/Devin_Gundaniya.pdf" target="_blank" rel="noreferrer" className="font-mono text-xs text-white/50 hover:text-brand-mist underline underline-offset-4">Download résumé (PDF) ↗</a>
          </div>
        </div>

        <div className="select-none pointer-events-none -mb-2 sm:-mb-5" aria-hidden="true">
          <p className="display-font font-extrabold text-center leading-none tracking-tight text-[clamp(3rem,12.5vw,11rem)] text-white/[0.07]">DEVIN©26</p>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-white/35">
          <p>© {new Date().getFullYear()} Devin Gundaniya — All rights reserved.</p>
          <p>React 18 · GSAP + Lenis · Tailwind — Set in Outfit & Instrument Serif</p>
        </div>
      </div>
    </footer>
  )
}
