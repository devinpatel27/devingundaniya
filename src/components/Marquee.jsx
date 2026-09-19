export default function Marquee({ items, className = '', dark = false, slow = false }) {
  const displayItems = [...items, ...items]

  return (
    <div
      className={`overflow-hidden whitespace-nowrap select-none marquee-fade ${
        dark ? 'bg-transparent border-y border-white/10' : 'bg-white border-y border-ink-950/10'
      } py-4 ${className}`}
      aria-hidden="true"
    >
      <div className={`inline-flex items-center gap-10 pr-10 ${slow ? 'animate-marquee-slow' : 'animate-marquee'}`}>
        {displayItems.map((item, idx) => (
          <div
            key={idx}
            className={`inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase font-medium ${
              dark ? 'text-white/60' : 'text-slate-700'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-brand-mist' : 'bg-brand'}`} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
