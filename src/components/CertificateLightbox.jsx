import { createPortal } from 'react-dom'
import { m } from 'framer-motion'
import { FiAward, FiX } from 'react-icons/fi'
import { ease } from '../lib/motion/ease'
import { useDialog } from '../lib/useDialog'

/** Certificate viewer. Engine: Framer Motion (enter/exit via the parent's AnimatePresence). */
export default function CertificateLightbox({ cert, onClose }) {
  const ref = useDialog(!!cert, onClose, 'lightbox')
  if (!cert) return null

  return createPortal(
    <m.div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label="Close certificate" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm cursor-default" />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-title"
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.45, ease: ease.outExpo }}
        className="relative max-w-4xl w-full bg-paper-soft rounded-3xl overflow-hidden shadow-ink p-5 sm:p-6 text-slate-800"
      >
        <button type="button" onClick={onClose} data-autofocus className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink-950 text-[#F6F4EE] flex items-center justify-center hover:bg-brand transition-colors" aria-label="Close certificate">
          <FiX size={18} />
        </button>
        <span className="badge-brand text-xs"><FiAward size={13} /> {cert.issuer} Verified Credential</span>
        <h2 id="cert-title" className="display-font text-xl sm:text-2xl font-bold text-ink-950 mt-3 mb-4 pr-12">{cert.title}</h2>
        <div className="rounded-2xl overflow-hidden border border-ink-950/10 bg-white flex items-center justify-center max-h-[68vh]">
          <img src={cert.image} alt={`${cert.title} certificate`} className="w-full h-auto max-h-[68vh] object-contain block" />
        </div>
      </m.div>
    </m.div>,
    document.body
  )
}
