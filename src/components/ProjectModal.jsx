import { createPortal } from 'react-dom'
import { m } from 'framer-motion'
import { FiCheck, FiExternalLink, FiGithub, FiLayers, FiLock, FiX } from 'react-icons/fi'
import { categoryName } from '../data/projects'
import { ease } from '../lib/motion/ease'
import { useDialog } from '../lib/useDialog'

/**
 * Case-study dialog. Engine: Framer Motion (enter/exit via the parent's AnimatePresence).
 * Rendered in a portal so transformed/pinned ancestors can't trap its fixed position.
 */
export default function ProjectModal({ project, onClose }) {
  const ref = useDialog(!!project, onClose, 'project-modal')
  if (!project) return null

  return createPortal(
    <m.div
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button type="button" aria-label="Close dialog" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm cursor-default" />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: ease.outExpo }}
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[1.8rem] sm:rounded-[1.8rem] bg-paper-soft text-slate-800 shadow-ink"
      >
        {project.image && (
          <div className="relative aspect-[16/7] overflow-hidden rounded-t-[1.8rem] bg-ink-950">
            <img src={project.image} alt={`${project.title} interface`} className="w-full h-full object-cover object-top" />
          </div>
        )}
        <div className="p-6 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-ink-950 text-[#F6F4EE] flex items-center justify-center hover:bg-brand transition-colors"
            aria-label="Close dialog"
          >
            <FiX size={18} />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-brand text-xs">{categoryName(project.category)}</span>
            <span className="badge-slate text-xs">{project.categoryLabel}</span>
            {project.confidential && (
              <span className="badge-slate text-xs !text-amber-800 !border-amber-200 !bg-amber-50 font-semibold"><FiLock size={12} /> Confidential — NDA</span>
            )}
          </div>

          <h2 id="project-modal-title" className="display-font text-display-md font-extrabold text-ink-950 pr-10">{project.title}</h2>
          <p className="mt-4 text-slate-600 text-[15px] sm:text-base leading-relaxed">{project.description}</p>

          <div className="mt-7 grid sm:grid-cols-[1fr_auto] gap-6 p-5 sm:p-6 rounded-2xl bg-white border border-ink-950/10">
            <div>
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-brand mb-3 flex items-center gap-2"><FiLayers size={14} /> Deliverables &amp; architecture</h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features?.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-[13.5px] text-slate-700"><FiCheck size={16} className="text-brand flex-shrink-0 mt-0.5" />{feat}</li>
                ))}
              </ul>
            </div>
            {project.metrics && (
              <div className="sm:w-48 rounded-xl bg-ink-950 text-[#F6F4EE] p-4 self-start">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-mist">Key outcome</p>
                <p className="display-font text-lg font-bold leading-snug mt-2">{project.metrics}</p>
              </div>
            )}
          </div>

          <h3 className="mt-7 text-[11px] font-mono uppercase text-slate-500 tracking-[0.18em] mb-2.5 font-bold">Technologies &amp; tools</h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="px-3 py-1 rounded-lg text-xs font-mono bg-white border border-ink-950/10 text-slate-700">{t}</span>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-ink-950/10 flex flex-wrap items-center gap-3">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs !py-2.5 !px-5"><FiExternalLink size={14} /> Visit live site</a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs !py-2.5 !px-5"><FiGithub size={14} /> GitHub profile</a>
            )}
            {project.confidential && <span className="text-xs text-slate-500 italic">Source code confidential under NDA</span>}
          </div>
        </div>
      </m.div>
    </m.div>,
    document.body
  )
}
