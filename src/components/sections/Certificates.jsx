import { useState } from 'react'
import { FiAward, FiMaximize2 } from 'react-icons/fi'
import CertificateLightbox from '../CertificateLightbox'
import SectionHeader from '../SectionHeader'

const certificates = [
  {
    id: 1,
    title: 'Artificial Intelligence (AI) + ChatGPT',
    issuer: 'Udemy',
    image: '/AI+GPT.jpg',
    topics: 'Prompting, Generative AI, Large Language Models',
  },
  {
    id: 2,
    title: 'Web Design for Beginners',
    issuer: 'Udemy',
    image: '/web_design.jpg',
    topics: 'UI/UX Fundamentals, Responsive Design, CSS Architecture',
  },
  {
    id: 3,
    title: 'Practical Guide to Using AI 8 PDU',
    issuer: 'Udemy',
    image: '/PDU.jpg',
    topics: 'Practical AI Workflows, Product Efficiency, Automation',
  },
  {
    id: 4,
    title: 'JavaScript Course: Zero to Expert',
    issuer: 'Udemy',
    image: '/javascript_zero_to_export.jpg',
    topics: 'ES6+, Async JS, OOP, Event Loop & Performance',
  },
]

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section id="certificates" className="section-padding relative overflow-hidden bg-white border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Verified Credentials"
          title="Professional "
          titleAccent="Certifications"
          subtitle="Continuous learning and technical development across AI, Full-Stack Architecture, and Modern Web Engineering."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 max-w-6xl mx-auto">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              data-animate
              className="surface-card p-4 flex flex-col justify-between group cursor-pointer hover:border-brand/40"
              onClick={() => setSelectedCert(cert)}
            >
              <div>
                {/* Certificate Image Frame with Natural Light Framing */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-50 border border-slate-200">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="p-2.5 rounded-full bg-white text-brand font-bold shadow-md">
                      <FiMaximize2 size={16} />
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand mb-1.5">
                  <FiAward size={14} />
                  <span>{cert.issuer} Certified</span>
                </div>

                <h3 className="display-font text-base font-bold text-slate-900 mb-2 line-clamp-2">
                  {cert.title}
                </h3>
              </div>

              <p className="text-slate-500 text-xs mt-2 pt-3 border-t border-slate-100 line-clamp-2">
                {cert.topics}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <CertificateLightbox
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  )
}
