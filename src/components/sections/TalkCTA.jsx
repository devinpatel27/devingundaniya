import ScrollLink from '../ScrollLink'

export default function TalkCTA() {
  return (
    <section className="relative py-20 sm:py-24 md:py-32 overflow-hidden bg-white">
      <svg
        className="absolute left-[8%] top-1/2 -translate-y-1/2 w-24 h-24 doodle hidden md:block"
        viewBox="0 0 96 96"
        aria-hidden="true"
      >
        <path d="M10 48c20-28 56-28 76 0" />
        <path d="M22 60c14-16 38-16 52 0" />
      </svg>
      <svg
        className="absolute right-[10%] top-1/2 -translate-y-1/2 w-20 h-20 doodle hidden md:block"
        viewBox="0 0 80 80"
        aria-hidden="true"
      >
        <path d="M40 8l3 12h12l-10 7 4 12-9-7-9 7 4-12-10-7h12z" />
      </svg>

      <div className="container-max px-4 text-center relative z-10" data-animate-scale>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted mb-4">Next step</p>
        <h2 className="display-font text-3xl sm:text-4xl md:text-6xl font-extrabold text-ink tracking-tight mb-10 text-balance">
          Anything in mind?
          <br />
          <span className="brand-text">Let&apos;s talk.</span>
        </h2>

        <ScrollLink to="contact">
          <span className="group relative inline-flex w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full bg-ink text-white display-font font-extrabold text-lg sm:text-xl md:text-2xl shadow-soft hover:bg-brand transition-colors duration-300 items-center justify-center">
            Let&apos;s Talk
            <span className="absolute inset-0 rounded-full border border-black/10 scale-110 opacity-40 group-hover:scale-125 transition-transform" />
          </span>
        </ScrollLink>
      </div>
    </section>
  )
}
