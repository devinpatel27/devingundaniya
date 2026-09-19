export default function SectionHeader({
  eyebrow,
  title,
  accent,
  serifAccent,
  subtitle,
  align = 'center',
  dark = false,
  index,
}) {
  return (
    <div
      className={`${align === 'center' ? 'text-center items-center' : 'text-left items-start'} flex flex-col mb-12 sm:mb-16`}
      data-reveal
    >
      <div className={`eyebrow mb-5 ${dark ? 'text-brand-mist' : 'text-brand-deep'}`}>
        {index && <span className="opacity-60">{index}</span>}
        <span className="eyebrow-line" aria-hidden="true" />
        <span>{eyebrow}</span>
        <span className="eyebrow-line" aria-hidden="true" />
      </div>
      <h2
        className={`display-font font-extrabold tracking-tight leading-[0.95] text-balance text-[clamp(2.2rem,5.5vw,4.2rem)] ${
          dark ? 'text-[#F6F4EE]' : 'text-ink-950'
        }`}
      >
        {title}{' '}
        {serifAccent ? (
          <span className={`serif-accent font-normal ${dark ? 'text-brand-mist' : 'text-brand'}`}>{serifAccent}</span>
        ) : accent ? (
          <span className={dark ? 'text-brand-mist' : 'text-brand'}>{accent}</span>
        ) : null}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-[15px] sm:text-lg leading-relaxed max-w-2xl ${
            dark ? 'text-white/60' : 'text-slate-600'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
