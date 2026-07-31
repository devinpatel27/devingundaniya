export default function SectionHeader({ badge, title, titleAccent, subtitle, align = 'center' }) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-left'} mb-4`} data-animate>
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 brand-soft">
          <span className="w-1.5 h-1.5 rounded-full brand-bg" />
          {badge}
        </div>
      )}
      <h2 className="display-font text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-ink mb-4 tracking-tight text-balance">
        {title}
        {titleAccent && <span className="brand-text">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p
          className={`text-muted text-base md:text-lg leading-relaxed ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
