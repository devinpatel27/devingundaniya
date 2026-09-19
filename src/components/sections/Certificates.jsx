import { useState } from 'react'
import { FiAward, FiMaximize2 } from 'react-icons/fi'
import CertificateLightbox from '../CertificateLightbox'
import SectionHeader from '../SectionHeader'

const certs = [
  { id: 1, title: 'Artificial Intelligence (AI) + ChatGPT', issuer: 'Udemy', image: '/AI+GPT.jpg', topics: 'Prompting, Generative AI, LLMs' },
  { id: 2, title: 'Web Design for Beginners', issuer: 'Udemy', image: '/web_design.jpg', topics: 'UI/UX, Responsive Design, CSS' },
  { id: 3, title: 'Practical Guide to Using AI · 8 PDU', issuer: 'Udemy', image: '/PDU.jpg', topics: 'AI Workflows, Efficiency, Automation' },
  { id: 4, title: 'JavaScript: Zero to Expert', issuer: 'Udemy', image: '/javascript_zero_to_export.jpg', topics: 'ES6+, Async, OOP, Event Loop' },
]

export default function Certificates() {
  const [sel, setSel] = useState(null)
  return (
    <section id="certificates" className="section-padding bg-white border-t border-ink-950/10" aria-label="Certifications">
      <div className="container-max">
        <SectionHeader index="08" eyebrow="Verified credentials" title="Learning," serifAccent="certified" subtitle="Continuous development across AI, full-stack architecture and modern web engineering." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {certs.map((c, i) => (
            <button key={c.id} type="button" onClick={() => setSel(c)} data-reveal className="group text-left rounded-[1.3rem] border border-ink-950/10 bg-paper-soft/50 p-3 sm:p-4 hover:border-brand/40 hover:-translate-y-1.5 hover:shadow-card-hover transition-all duration-300" aria-label={`View ${c.title} certificate`}>
              <span className="block relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-ink-950/10 mb-3">
                <img src={c.image} alt={c.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/25 transition-colors duration-300 flex items-center justify-center">
                  <span className="w-10 h-10 rounded-full bg-white text-brand-deep flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300"><FiMaximize2 size={16} /></span>
                </span>
                <span className="absolute top-2 left-2 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-ink-950/85 text-brand-mist">0{i + 1}</span>
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-bold text-brand-deep mb-1"><FiAward size={13} />{c.issuer} Certified</span>
              <span className="display-font block text-[14px] sm:text-[15px] font-bold leading-snug line-clamp-2">{c.title}</span>
              <span className="block text-[11.5px] text-slate-500 mt-1.5 pt-2 border-t border-ink-950/10 line-clamp-1">{c.topics}</span>
            </button>
          ))}
        </div>
      </div>
      {sel && <CertificateLightbox cert={sel} onClose={() => setSel(null)} />}
    </section>
  )
}
