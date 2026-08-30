export default function SectionHeader({ badge, title, titleAccent, subtitle, align = 'center' }) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-left'} mb-12 sm:mb-16`} data-animate>
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4 badge-emerald">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {badge}
        </div>
      )}
      <h2 className="display-font text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-slate-100 mb-4 tracking-tight leading-[1.12] text-balance">
        {title}
        {titleAccent && <span className="gradient-text-emerald"> {titleAccent}</span>}
      </h2>
      {subtitle && (
        <p
          className={`text-slate-400 text-base sm:text-lg leading-relaxed ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
