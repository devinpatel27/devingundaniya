import { FaWhatsapp } from 'react-icons/fa'
import { FiGithub, FiHeart, FiLinkedin, FiMail } from 'react-icons/fi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'

const footerLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Experience', to: 'experience' },
  { label: 'Skills', to: 'skills' },
  { label: 'Services', to: 'services' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/devinpatel27', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/devin-gundaniya', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:hello@devingundaniya.com', label: 'Email' },
  { icon: FaWhatsapp, href: 'https://wa.me/918141945589', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Logo className="w-10 h-10" />
              <span className="display-font font-bold text-lg">Devin Gundaniya</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Software Engineer & AI Evaluation Engineer building scalable web applications with React, Node.js,
              Python, and LLM benchmark engineering.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    className="text-white/55 hover:text-white text-sm transition-colors cursor-pointer"
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Connect</h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-brand transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <a href="mailto:hello@devingundaniya.com" className="text-white/55 hover:text-white text-sm block">
              hello@devingundaniya.com
            </a>
            <a href="tel:+918141945589" className="text-white/55 hover:text-white text-sm block mt-1">
              +91 81419 45589
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© {new Date().getFullYear()} Devin Gundaniya. All rights reserved.</p>
          <p className="text-white/40 text-sm flex items-center gap-1.5">
            Built with <FiHeart className="text-red-400" size={14} /> using React, GSAP & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
