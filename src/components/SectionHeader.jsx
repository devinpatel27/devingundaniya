export default function SectionHeader({ badge, title, titleAccent, subtitle, align = 'center' }) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-left'} mb-12 sm:mb-16`} data-animate>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 badge-brand">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          {badge}
        </div>
      )}
      <h2 className="display-font text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-[1.12] text-balance">
        {title}
        {titleAccent && <span className="brand-text"> {titleAccent}</span>}
      </h2>
      {subtitle && (
        <p
          className={`text-slate-500 text-sm sm:text-base md:text-lg leading-relaxed ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
