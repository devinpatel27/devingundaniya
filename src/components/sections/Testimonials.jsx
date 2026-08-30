import { FiStar } from 'react-icons/fi'
import SectionHeader from '../SectionHeader'

const testimonials = [
  {
    name: 'Alexandre M.',
    role: 'SaaS Product Lead',
    company: 'Cabotto Platform',
    quote:
      'Devin is a powerhouse full-stack engineer. He delivered our real-time streaming and Stripe billing architecture ahead of schedule with rock-solid WebSocket reliability.',
    tags: ['React.js', 'Node.js', 'Stripe API'],
    rating: 5,
  },
  {
    name: 'Priya S.',
    role: 'AI Benchmark Research Lead',
    company: 'AI Evaluation Team',
    quote:
      'Designing deterministic testbeds for LLM coding agents is notoriously hard, but Devin’s Linux and Docker benchmark tasks are reproducible, airtight, and zero-flakiness.',
    tags: ['Python', 'Docker', 'TerminalBench'],
    rating: 5,
  },
  {
    name: 'Kunal P.',
    role: 'Operations Director',
    company: 'Mona Agri Impex',
    quote:
      'Our international trade and inventory portal transformed our day-to-day operations. Devin understood our complex customs workflows and built an intuitive, lightning-fast app.',
    tags: ['Full Stack MERN', 'Custom ERP'],
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden bg-dark-900/60 border-t border-white/5">
      {/* Background ambient orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Client Endorsements"
          title="What Collaborators "
          titleAccent="Say"
          subtitle="Feedback from product managers, research leads, and founders on code reliability, AI evaluation precision, and speed."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((t) => (
            <div
              key={t.name}
              data-animate
              className="glass-card p-6 sm:p-7 flex flex-col justify-between group hover:border-emerald-500/40"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} size={15} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-white/5">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-400">
                      {t.role} · <span className="text-emerald-400">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
