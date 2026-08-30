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
    <section id="testimonials" className="section-padding relative overflow-hidden bg-slate-50 border-t border-slate-200/80">
      <div className="container-max relative z-10">
        <SectionHeader
          badge="Collaborator Feedback"
          title="What Founders & "
          titleAccent="Leaders Say"
          subtitle="Feedback from product managers, research leads, and founders on code reliability, AI evaluation precision, and speed."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((t) => (
            <div
              key={t.name}
              data-animate
              className="surface-card p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm leading-relaxed mb-6 italic font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-slate-100">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200 font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-soft border border-brand-border flex items-center justify-center text-brand font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-500">
                      {t.role} · <span className="text-brand font-semibold">{t.company}</span>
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
