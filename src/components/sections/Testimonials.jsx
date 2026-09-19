import { FiStar } from 'react-icons/fi'
import Marquee from '../Marquee'
import SectionHeader from '../SectionHeader'

const testimonials = [
  { name: 'Alexandre M.', role: 'SaaS Product Lead', company: 'Cabotto', quote: 'Devin is a powerhouse full-stack engineer. He delivered realtime streaming and Stripe billing ahead of schedule with rock-solid WebSocket reliability.', tags: ['React', 'Node.js', 'Stripe'] },
  { name: 'Priya S.', role: 'AI Benchmark Lead', company: 'AI Eval Team', quote: 'Designing deterministic testbeds for LLM agents is notoriously hard — Devin’s Linux and Docker tasks are reproducible, airtight and zero-flake.', tags: ['Python', 'Docker', 'TerminalBench'] },
  { name: 'Kunal P.', role: 'Operations Director', company: 'Mona Agri Impex', quote: 'Our trade and inventory portal transformed daily operations. Devin understood complex customs workflows and built a lightning-fast app.', tags: ['MERN', 'Custom ERP'] },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-paper-soft border-t border-ink-950/10 overflow-hidden" aria-label="Testimonials">
      <div className="container-max">
        <SectionHeader index="09" eyebrow="Collaborator feedback" title="Founders & leads" serifAccent="on the record" subtitle="On reliability, evaluation precision and shipping speed." />
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {testimonials.map((t) => (
            <figure key={t.name} data-reveal className="rounded-[1.4rem] bg-ink-950 text-[#F6F4EE] p-7 flex flex-col justify-between min-h-[300px] relative overflow-hidden noise hover:-translate-y-1.5 transition-transform duration-300">
              <div>
                <div className="flex gap-1 text-amber-300 mb-4" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => <FiStar key={i} size={15} className="fill-amber-300" />)}
                </div>
                <blockquote className="text-[15px] leading-relaxed text-white/80">“{t.quote}”</blockquote>
              </div>
              <figcaption className="mt-6 pt-5 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.tags.map((tag) => <span key={tag} className="font-mono text-[10px] px-2 py-0.5 rounded-md border border-white/12 text-white/55">{tag}</span>)}
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-brand-mist text-ink-950 flex items-center justify-center font-extrabold" aria-hidden="true">{t.name.charAt(0)}</span>
                  <span>
                    <span className="block font-bold text-[14px]">{t.name}</span>
                    <span className="block text-xs text-white/50">{t.role} · <span className="text-brand-mist">{t.company}</span></span>
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-14">
        <Marquee slow items={['Available for Q3 2026', 'SaaS Platforms', 'LLM Benchmarking', 'Design Engineering', 'Remote Worldwide', 'Let’s build together']} />
      </div>
    </section>
  )
}
