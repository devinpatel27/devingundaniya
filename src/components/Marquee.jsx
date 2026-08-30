export default function Marquee({ items, className = '' }) {
  const displayItems = [...items, ...items, ...items, ...items]

  return (
    <div className={`overflow-hidden whitespace-nowrap select-none py-3.5 border-y border-slate-200 bg-white ${className}`}>
      <div className="inline-flex animate-marquee gap-8 items-center">
        {displayItems.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-3 text-xs font-mono tracking-wider uppercase text-slate-700 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
