import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp, FiGithub, FiHeart, FiLinkedin, FiMail } from 'react-icons/fi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'
import { getLenis } from '../lib/smoothScroll'

const footerLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'AI Evaluation', to: 'ai-eval' },
  { label: 'About', to: 'about' },
  { label: 'Projects', to: 'projects' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Process', to: 'process' },
  { label: 'Contact', to: 'contact' },
]

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
  { icon: FaWhatsapp, href: 'https://wa.me/918141945589', label: 'WhatsApp' },
]

export default function Footer() {
  const scrollToTop = () => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-dark-950 text-slate-300 relative overflow-hidden border-t border-white/10 pt-16 pb-12">
      {/* Subtle ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10" />
              <div>
                <span className="display-font font-bold text-white text-xl block">
                  Devin Gundaniya
                </span>
                <span className="text-xs font-mono text-emerald-400">
                  Software Engineer & AI Evaluation Engineer
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Specialized in building full-stack SaaS applications with React, Node.js, and Python — and designing reproducible Linux/Docker benchmark testbeds that evaluate frontier AI coding agents.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for high-impact projects & full-time roles
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Social & Connect */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Connect Directly
            </h4>
            <div className="flex gap-2.5 mb-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <a
              href="mailto:hello@devingundaniya.com"
              className="text-slate-400 hover:text-emerald-400 text-xs font-mono block transition-colors mb-1"
            >
              hello@devingundaniya.com
            </a>
            <a
              href="tel:+918141945589"
              className="text-slate-400 hover:text-emerald-400 text-xs font-mono block transition-colors"
            >
              +91 81419 45589
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p>© {new Date().getFullYear()} Devin Gundaniya. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              Built with <FiHeart className="text-emerald-400" size={13} /> React 18 · GSAP · Tailwind CSS
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              Top <FiArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
