export default function Marquee({ items, className = '' }) {
  const displayItems = [...items, ...items, ...items, ...items]

  return (
    <div className={`overflow-hidden whitespace-nowrap select-none py-4 border-y border-white/10 bg-dark-900/60 backdrop-blur-md ${className}`}>
      <div className="inline-flex animate-marquee gap-8 items-center">
        {displayItems.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wider uppercase text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
