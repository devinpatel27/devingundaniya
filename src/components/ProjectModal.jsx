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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-y-auto p-6 sm:p-8 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          aria-label="Close dialog"
        >
          <FiX size={20} />
        </button>

        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {project.badge && (
            <span className="badge-brand text-xs">
              <FiCpu size={12} /> {project.badge}
            </span>
          )}
          {project.category && (
            <span className="badge-slate text-xs">{project.category}</span>
          )}
          {project.confidential && (
            <span className="badge-slate text-xs text-amber-800 border-amber-200 bg-amber-50 font-semibold">
              <FiLock size={12} className="text-amber-700" /> Confidential Enterprise Project
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="display-font text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Architecture & Engineering Highlights */}
        <div className="space-y-6 my-6 p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand mb-3 flex items-center gap-2">
              <FiLayers size={14} /> Key Deliverables & System Architecture
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {project.features?.map((feat) => (
                <div key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <FiCheck size={16} className="text-brand flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {project.metrics && (
            <div className="pt-4 border-t border-slate-200">
              <span className="text-xs font-mono text-slate-900 font-bold">
                Impact Metric: <span className="text-brand">{project.metrics}</span>
              </span>
            </div>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase text-slate-500 tracking-wider mb-2.5 font-bold">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 border border-slate-200 text-slate-700 font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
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
              <span className="text-xs text-slate-500 italic">
                *Source code confidential under NDA
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
