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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
          aria-label="Close image"
        >
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="badge-brand text-xs">
            <FiAward size={13} /> {cert.issuer} Verified Credential
          </span>
        </div>

        <h3 className="display-font text-xl sm:text-2xl font-bold text-slate-900 mb-4">
          {cert.title}
        </h3>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center max-h-[65vh]">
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
