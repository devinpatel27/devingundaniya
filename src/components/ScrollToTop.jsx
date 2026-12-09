import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { onScrollProgress } from '../lib/scrollProgress'
import { scrollToTop } from '../lib/smoothScroll'

const R = 18
const C = 2 * Math.PI * R

/** Back-to-top button. The progress ring is driven by the --scroll-progress CSS variable (no re-renders). */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => onScrollProgress(({ y }) => setVisible(y > 400)), [])

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-ink-950 border border-white/15 hidden md:flex items-center justify-center text-[#F6F4EE] hover:text-brand-mist shadow-ink transition-[opacity,transform,color] duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <circle
          cx="22"
          cy="22"
          r={R}
          fill="none"
          stroke="#5eead4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={C}
          style={{ strokeDashoffset: `calc(${C}px - ${C}px * var(--scroll-progress, 0))` }}
        />
      </svg>
      <FiArrowUp size={18} className="relative z-10" />
    </button>
  )
}
