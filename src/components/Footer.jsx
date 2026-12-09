import { useRef } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'
import Logo from './Logo'
import ScrollLink from './ScrollLink'
import { chapters, contact, socials } from '../data/site'
import { useGsap } from '../lib/motion/hooks'
import { scrollToTop } from '../lib/smoothScroll'
import SplitText from '../lib/motion/SplitText'

/** Footer. Engine: GSAP — the giant watermark rises letter by letter as the footer scrolls in. */
export default function Footer() {
  const ref = useRef(null)
  useGsap(ref, ({ gsap }) => {
    gsap.from(ref.current.querySelectorAll('.wm .split-char'), {
      yPercent: 100, ease: 'expo.out', stagger: 0.04, duration: 1.2,
      scrollTrigger: { trigger: ref.current.querySelector('.wm'), start: 'top 95%' },
    })
  }, [])

  return (
    <footer ref={ref} className="bg-ink-950 text-[#F6F4EE] relative overflow-hidden noise border-t border-white/10 pb-24 md:pb-0" aria-label="Footer">
      <div className="absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
      <div className="container-wide relative z-10 pt-14 sm:pt-16">
        <div className="grid md:grid-cols-[1.3fr_1fr_1fr_auto] gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo className="w-10 h-10 rounded-xl ring-1 ring-white/15" />
              <div>
                <p className="display-font font-bold text-lg leading-none">Devin Gundaniya</p>
                <p className="font-mono text-[11px] text-brand-mist mt-1">SOFTWARE × AI EVAL ENGINEER</p>
              </div>
            </div>
            <p className="text-white/50 text-sm max-w-sm leading-relaxed">Full-stack SaaS with React, Node &amp; Python — plus reproducible Linux / Docker harnesses that evaluate frontier AI coding agents.</p>
            <p className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/12 font-mono text-[11px] text-brand-mist"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Open for high-impact work</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/40 mb-4">Chapters</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              {chapters.map((c) => (
                <li key={c.id}><ScrollLink to={c.id} className="text-white/60 hover:text-brand-mist transition-colors"><span className="font-mono text-[10px] text-white/30 mr-1.5">{c.n}</span>{c.label}</ScrollLink></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/40 mb-4">Connect</p>
            <div className="flex gap-2.5 mb-5">
              {[...socials, { icon: FaWhatsapp, href: contact.whatsapp, label: 'WhatsApp' }].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-xl border border-white/12 flex items-center justify-center text-white/60 hover:text-ink-950 hover:bg-brand-mist hover:border-brand-mist transition-colors"><Icon size={16} /></a>
              ))}
            </div>
            <p className="font-mono text-sm text-white/50">{contact.email}<br />{contact.phone}</p>
            <a href={contact.resume} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-xs text-white/50 hover:text-brand-mist underline underline-offset-4">Download résumé (PDF) ↗</a>
          </div>
          <div>
              <button type="button" onClick={scrollToTop} className="w-16 h-16 rounded-full border border-brand-mist/40 text-brand-mist flex items-center justify-center hover:bg-brand-mist hover:text-ink-950 transition-colors" aria-label="Back to top" data-cursor-label="Top">
                <FiArrowUp size={22} />
              </button>
          </div>
        </div>

        <div className="wm select-none pointer-events-none mt-12 -mb-2 sm:-mb-5" aria-hidden="true">
          <SplitText text="DEVIN©26" by="chars" className="block display-font font-extrabold text-center leading-none tracking-tight text-[clamp(3rem,15vw,14rem)] text-white/[0.07]" />
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-white/35">
          <p>© {new Date().getFullYear()} Devin Gundaniya — All rights reserved.</p>
          <p>React 18 · GSAP + Framer Motion + Lenis · Tailwind — Set in Outfit &amp; Instrument Serif</p>
        </div>
      </div>
    </footer>
  )
}
