import SectionHeader from '../SectionHeader'

const certificates = [
  {
    id: 1,
    title: 'Artificial Intelligence (AI) + ChatGPT',
    issuer: 'Udemy',
    image: '/AI+GPT.jpg',
  },
  {
    id: 2,
    title: 'Web Design for Beginners',
    issuer: 'Udemy',
    image: '/web_design.jpg',
  },
  {
    id: 3,
    title: 'Practical Guide to Using AI 8 PDU',
    issuer: 'Udemy',
    image: '/PDU.jpg',
  },
  {
    id: 4,
    title: 'JavaScript Course: Zero to Expert',
    issuer: 'Udemy',
    image: '/javascript_zero_to_export.jpg',
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="section-padding relative overflow-hidden bg-mist">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Continuous Learning"
          title="My "
          titleAccent="Certifications"
          subtitle="Professional certifications showcasing commitment to continuous learning and skill development."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 max-w-6xl mx-auto">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              data-animate
              className="surface-card p-4 shadow-sm group hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-brand-soft">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-base font-bold text-ink mb-1 line-clamp-2">{cert.title}</h3>
              <p className="text-xs text-muted font-medium">{cert.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
