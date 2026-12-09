import { LazyMotion, MotionConfig } from 'framer-motion'

// Framer Motion features are code-split: the small `m` components ship with the page,
// the animation engine loads on demand.
const loadFeatures = () => import('./framerFeatures.js').then((mod) => mod.default)

/**
 * Engine rule: Framer Motion drives component-level interaction (hover, tabs, modals,
 * layout, small viewport entrances). GSAP drives everything tied to scroll position.
 * Never animate the same element with both.
 */
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
