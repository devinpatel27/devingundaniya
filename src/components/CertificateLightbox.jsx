import { useEffect } from 'react'
import { FiAward, FiX } from 'react-icons/fi'

export default function CertificateLightbox({ cert, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = 'auto'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!cert) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-dark-950/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-dark-900 border border-white/15 rounded-3xl overflow-hidden shadow-2xl p-6 text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-dark-950/80 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close image"
        >
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="badge-emerald text-xs">
            <FiAward size={12} /> {cert.issuer} Verified Credential
          </span>
        </div>

        <h3 className="display-font text-xl sm:text-2xl font-bold text-white mb-4">
          {cert.title}
        </h3>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-dark-950 flex items-center justify-center max-h-[65vh]">
          <img
            src={cert.image}
            alt={cert.title}
            className="w-full h-auto max-h-[65vh] object-contain block"
          />
        </div>
      </div>
    </div>
  )
}
