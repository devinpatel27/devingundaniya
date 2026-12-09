import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { m } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiHome, FiInstagram, FiLinkedin, FiShare2 } from 'react-icons/fi'
import { dock } from '../data/site'
import { onScrollProgress } from '../lib/scrollProgress'
import { scrollToTop } from '../lib/smoothScroll'

const items = [
  { id: 'home', label: 'Home', icon: FiHome },
  { id: 'instagram', label: 'Instagram', icon: FiInstagram, href: dock.instagram, dot: true },
  { id: 'share', label: 'Share', icon: FiShare2, primary: true },
  { id: 'whatsapp', label: 'WhatsApp', icon: FaWhatsapp, href: `https://wa.me/${dock.phone.replace('+', '')}?text=${encodeURIComponent('Hi Devin, I found your portfolio and would like to connect.')}`, color: '#1fa855' },
  { id: 'linkedin', label: 'LinkedIn', icon: FiLinkedin, href: dock.linkedin },
]

const buzz = () => { try { navigator.vibrate?.(8) } catch { /* not supported */ } }

/**
 * Mobile-only bottom bar (hidden from md up): Home, Instagram, Share, WhatsApp, LinkedIn.
 * Engine: Framer Motion for the sliding highlight and tap feedback. It slides away while you
 * scroll down and comes back when you scroll up. No backdrop blur (keeps scrolling smooth).
 */
export default function MobileDock() {
  const [active, setActive] = useState('home')
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => onScrollProgress(({ y }) => {
    const dy = y - lastY.current
    if (Math.abs(dy) > 6) { setHidden(dy > 0 && y > 200); lastY.current = y }
    if (y < 120) setActive((a) => (a === 'home' ? a : 'home'))
  }), [])

  const share = async () => {
    const data = { title: 'Devin Gundaniya — Software & AI Evaluation Engineer', text: 'Check out Devin’s portfolio (and play a game with your own face!)', url: dock.shareUrl }
    try {
      if (navigator.share) { await navigator.share(data); return }
      await navigator.clipboard.writeText(dock.shareUrl)
      toast.success('Link copied — share it anywhere!')
    } catch { /* user closed the share sheet */ }
  }

  const onTap = (item) => (e) => {
    buzz()
    setActive(item.id)
    if (item.id === 'home') { e.preventDefault(); scrollToTop() }
    if (item.id === 'share') { e.preventDefault(); share() }
  }

  return (
    <nav
      aria-label="Quick links"
      className={`md:hidden fixed left-1/2 z-[70] -translate-x-1/2 transition-transform duration-500 ease-out-expo ${hidden ? 'translate-y-[140%]' : 'translate-y-0'}`}
      style={{ bottom: 'max(14px, env(safe-area-inset-bottom))' }}
    >
      <ul className="flex items-center gap-1 rounded-full p-1.5 bg-[#F6F4EE] border border-white/60 shadow-[0_12px_40px_-8px_rgba(9,14,13,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]">
        {items.map((item) => {
          const Icon = item.icon
          const on = active === item.id
          const Tag = item.href ? 'a' : 'button'
          return (
            <li key={item.id} className="relative">
              {on && (
                <m.span
                  layoutId="dock-pill"
                  className="absolute inset-0 rounded-full bg-ink-950/10"
                  transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  aria-hidden="true"
                />
              )}
              <m.span whileTap={{ scale: 0.82 }} className="relative block">
                <Tag
                  {...(item.href ? { href: item.href, target: item.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : { type: 'button' })}
                  onClick={onTap(item)}
                  aria-label={item.label}
                  className={`relative flex items-center justify-center rounded-full w-[52px] h-11 ${item.primary ? 'text-[#F6F4EE]' : 'text-ink-950'}`}
                >
                  {item.primary && <span className="absolute inset-1 rounded-full bg-gradient-to-br from-brand to-brand-deep shadow-[0_6px_16px_-4px_rgba(15,118,110,0.7)]" aria-hidden="true" />}
                  <Icon size={21} strokeWidth={2.2} className="relative" style={item.color ? { color: item.color } : undefined} />
                  {item.dot && <span className="absolute top-2 right-3 w-2 h-2 rounded-full bg-signal ring-2 ring-[#F6F4EE] animate-pulse" aria-hidden="true" />}
                </Tag>
              </m.span>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
