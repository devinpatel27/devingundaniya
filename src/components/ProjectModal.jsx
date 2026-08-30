import { useEffect } from 'react'
import {
  FiCheck,
  FiCpu,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLock,
  FiX,
} from 'react-icons/fi'

export default function ProjectModal({ project, onClose }) {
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

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-dark-950/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-dark-900 border border-white/15 rounded-3xl shadow-2xl overflow-y-auto p-6 sm:p-8 text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close dialog"
        >
          <FiX size={20} />
        </button>

        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {project.badge && (
            <span className="badge-emerald text-xs">
              <FiCpu size={12} /> {project.badge}
            </span>
          )}
          {project.category && (
            <span className="badge-slate text-xs">{project.category}</span>
          )}
          {project.confidential && (
            <span className="badge-slate text-xs text-amber-400 border-amber-400/30 bg-amber-400/10">
              <FiLock size={12} /> Confidential Enterprise Project
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Architecture & Engineering Highlights */}
        <div className="space-y-6 my-6 p-5 rounded-2xl bg-dark-950/60 border border-white/5">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <FiLayers size={14} /> Key Deliverables & System Architecture
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {project.features?.map((feat) => (
                <div key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <FiCheck size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {project.metrics && (
            <div className="pt-4 border-t border-white/5">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Impact Metric: {project.metrics}
              </span>
            </div>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2.5">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs !py-2.5 !px-5"
              >
                <FiExternalLink size={14} /> Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs !py-2.5 !px-5"
              >
                <FiGithub size={14} /> GitHub Repository
              </a>
            )}
            {project.confidential && (
              <span className="text-xs text-slate-400 italic">
                *Source code confidential under NDA
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
