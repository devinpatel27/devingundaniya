import { useCallback, useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiCamera, FiPlay, FiShare2 } from 'react-icons/fi'
import toast from 'react-hot-toast'
import GamePlayer from '../GamePlayer'
import ChapterHead from '../ChapterHead'
import { featuredGame, findGame, games, playUrl } from '../../data/games'

const HASH_PREFIX = '#play-'

const gradient = (g, angle = 135) => `linear-gradient(${angle}deg, ${g.accent.from} 0%, ${g.accent.to} 100%)`

/** Poster with a gradient + big-title fallback underneath; a broken image simply hides itself. */
function Poster({ game, size = 'card' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="absolute inset-0 overflow-hidden [container-type:inline-size]" style={{ background: gradient(game) }} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.35),transparent_45%)]" />
      <div className="absolute inset-0 bg-blueprint opacity-60" />
      <span
        className={`absolute left-5 bottom-4 right-5 display-font font-extrabold uppercase leading-[0.85] tracking-tight text-white/90 mix-blend-overlay ${
          size === 'hero' ? 'text-[clamp(3.5rem,11vw,9rem)]' : 'text-[12cqw]'
        }`}
      >
        {game.title}
      </span>
      {!failed && (
        <img
          src={game.poster}
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-110"
        />
      )}
    </div>
  )
}

export default function GameArcade() {
  const [active, setActive] = useState(null)
  const [slide, setSlide] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const playerRef = useRef(null)
  const trackRef = useRef(null)
  const dragRef = useRef({ down: false, moved: false, startX: 0, startLeft: 0 })

  const openGame = useCallback((game, { fullscreen = true } = {}) => {
    if (!game) return
    setActive(game)
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${HASH_PREFIX}${game.slug}`)
    // Must run synchronously inside the click handler to count as a user gesture.
    if (fullscreen) playerRef.current?.enterFullscreen()
  }, [])

  const closeGame = useCallback(() => {
    setActive(null)
    if (window.location.hash.startsWith(HASH_PREFIX)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
  }, [])

  // Deep links: #play-<slug> opens that game (no full-screen without a gesture).
  useEffect(() => {
    const fromHash = () => {
      const { hash } = window.location
      if (!hash.startsWith(HASH_PREFIX)) return
      const game = findGame(decodeURIComponent(hash.slice(HASH_PREFIX.length)))
      if (game) openGame(game, { fullscreen: false })
    }
    // Defer one tick so App's smooth-scroll instance exists before the player pauses it.
    const t = window.setTimeout(fromHash, 0)
    window.addEventListener('hashchange', fromHash)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('hashchange', fromHash)
    }
  }, [openGame])

  // Other parts of the page (e.g. the hero robot) open a game with
  // window.dispatchEvent(new CustomEvent('arcade:play', { detail: 'bonk-arena' })).
  // The event is dispatched synchronously from their click, so full-screen still counts as a user gesture.
  useEffect(() => {
    const onPlay = (e) => openGame(findGame(e.detail) || featuredGame)
    window.addEventListener('arcade:play', onPlay)
    return () => window.removeEventListener('arcade:play', onPlay)
  }, [openGame])

  /* ---------- slider ---------- */
  const step = () => {
    const track = trackRef.current
    const card = track?.querySelector('[data-slide]')
    if (!track || !card) return 0
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    return card.getBoundingClientRect().width + gap
  }

  const goTo = (index) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(games.length - 1, index))
    track.scrollTo({ left: clamped * step(), behavior: 'smooth' })
  }

  // Prev/Next move one card from wherever the track actually is (the last cards may share a view).
  const nudge = (dir) => {
    const track = trackRef.current
    const s = step()
    if (!track || !s) return
    const current = Math.round(track.scrollLeft / s)
    track.scrollTo({ left: (current + dir) * s, behavior: 'smooth' })
  }

  const onScroll = () => {
    const track = trackRef.current
    const s = step()
    if (!track || !s) return
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
    setEdges({ start: track.scrollLeft <= 4, end: atEnd })
    setSlide(atEnd ? games.length - 1 : Math.round(track.scrollLeft / s))
  }

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'ArrowRight') { e.preventDefault(); nudge(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); nudge(-1) }
  }

  // Mouse drag-to-scroll (touch already scrolls natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const track = trackRef.current
    dragRef.current = { down: true, moved: false, startX: e.clientX, startLeft: track.scrollLeft }
  }
  const onPointerMove = (e) => {
    const d = dragRef.current
    if (!d.down) return
    const dx = e.clientX - d.startX
    const track = trackRef.current
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      track.style.scrollSnapType = 'none'
      track.style.scrollBehavior = 'auto'
      track.classList.add('is-dragging')
      track.setPointerCapture?.(e.pointerId)
    }
    if (d.moved) track.scrollLeft = d.startLeft - dx
  }
  const endDrag = () => {
    const d = dragRef.current
    if (!d.down) return
    d.down = false
    const track = trackRef.current
    if (!d.moved) return
    track.classList.remove('is-dragging')
    const s = step()
    const target = s ? Math.round(track.scrollLeft / s) : 0
    track.scrollTo({ left: target * s, behavior: 'smooth' })
    // Re-enable snapping once the smooth scroll has settled.
    window.setTimeout(() => {
      track.style.scrollSnapType = ''
      track.style.scrollBehavior = ''
    }, 450)
  }
  // Swallow the click that ends a drag so it doesn't press a Play button.
  const onClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      dragRef.current.moved = false
    }
  }

  const shareFeatured = async () => {
    const url = playUrl(featuredGame.slug)
    if (navigator.share) {
      try {
        await navigator.share({ title: featuredGame.title, text: featuredGame.pitch, url })
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Game link copied')
    } catch {
      toast.error('Could not copy the link')
    }
  }

  const f = featuredGame

  return (
    <section id="arcade" className="py-20 sm:py-28 relative bg-ink-950 text-[#F6F4EE] overflow-hidden noise" aria-label="Arcade — browser games">
      <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(closest-side, rgba(15,118,110,0.28), transparent)' }} aria-hidden="true" />
      <div className="absolute -bottom-40 -right-40 w-[620px] h-[620px] rounded-full pointer-events-none opacity-40" style={{ background: `radial-gradient(closest-side, ${f.accent.from}, transparent)` }} aria-hidden="true" />

      <div className="container-wide relative z-10">
        <ChapterHead
          id="arcade"
          dark
          title="Built for"
          accent="fun"
          note="Little browser games I designed and coded from scratch. No installs, no sign-ups — hit play and see how long you last."
        />

        {/* Featured hero card */}
        <article
          data-reveal
          className="group relative rounded-[1.8rem] overflow-hidden border border-white/10 min-h-[460px] sm:min-h-[520px] flex items-end shadow-ink"
        >
          <Poster game={f} size="hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent sm:bg-gradient-to-r sm:from-ink-950/95 sm:via-ink-950/55 sm:to-transparent" aria-hidden="true" />
          <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full text-ink-950" style={{ background: gradient(f, 90) }}>
                New · Featured
              </span>
              <span className="badge-dark !text-white/70">{f.genre}</span>
            </div>
            <h3 className="display-font font-extrabold leading-[0.9] tracking-tight text-[clamp(2.6rem,7vw,5.4rem)]">
              {f.title}
            </h3>
            <p className="mt-4 text-[15px] sm:text-lg leading-relaxed text-white/75 max-w-xl">{f.pitch}.</p>
            <p className="mt-3 font-mono text-[11.5px] tracking-wide text-white/45">{f.controls}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openGame(f)} data-cursor-label="Play"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_var(--glow)] [touch-action:manipulation]"
                style={{ background: gradient(f, 90), '--glow': f.accent.from }}
              >
                <FiCamera size={18} /> Play with your face
              </button>
              <button type="button" onClick={shareFeatured} className="btn-ghost-dark !py-3.5">
                <FiShare2 size={16} /> Challenge a friend
              </button>
            </div>
          </div>
        </article>

        {/* Slider */}
        <div className="mt-14 sm:mt-16" data-reveal>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="badge-dark mb-3">The cabinet · {games.length} games</p>
              <h3 className="display-font text-2xl sm:text-3xl font-extrabold">
                Pick a game, <span className="serif-accent font-normal text-brand-mist">lose an hour</span>
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => nudge(-1)}
                disabled={edges.start}
                aria-label="Previous game"
                aria-controls="arcade-track"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:border-brand-mist hover:text-brand-mist disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FiArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                disabled={edges.end}
                aria-label="Next game"
                aria-controls="arcade-track"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:border-brand-mist hover:text-brand-mist disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <FiArrowRight size={18} />
              </button>
            </div>
          </div>

          <ul
            id="arcade-track"
            ref={trackRef}
            tabIndex={0}
            role="list"
            aria-label="Games — use left and right arrow keys to browse"
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            className="arcade-track flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-3 pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 sm:scroll-px-0 scroll-px-5 rounded-2xl focus-visible:outline-offset-4"
          >
            {games.map((g, i) => (
              <li
                key={g.slug}
                data-slide
                className="group snap-start shrink-0 w-[82%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <article className="h-full flex flex-col rounded-[1.4rem] overflow-hidden border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:-translate-y-2 group-hover:border-white/25 group-hover:shadow-[0_24px_50px_-18px_var(--glow)]" style={{ '--glow': g.accent.from }}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Poster game={g} />
                    <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-ink-950/70 text-white/80 border border-white/10">
                      {String(i + 1).padStart(2, '0')} · {g.genre}
                    </span>
                    {g.featured && (
                      <span className="absolute top-3 right-3 font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-ink-950" style={{ background: g.accent.to }}>
                        New
                      </span>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <h4 className="display-font text-[22px] font-bold leading-tight">{g.title}</h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/60 flex-1">{g.pitch}.</p>
                    <p className="mt-3 font-mono text-[11px] text-white/40">{g.controls}</p>
                    <button
                      type="button"
                      onClick={() => openGame(g)} data-cursor-label="Play"
                      className="mt-5 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-bold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5 [touch-action:manipulation]"
                      style={{ background: g.accent.text }}
                      aria-label={`Play ${g.title}`}
                    >
                      <FiPlay size={15} /> Play
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-2 mt-2" role="tablist" aria-label="Choose game">
            {games.map((g, i) => (
              <button
                key={g.slug}
                type="button"
                role="tab"
                aria-selected={slide === i}
                aria-label={`Go to ${g.title}`}
                onClick={() => goTo(i)}
                className="p-2 -m-1 [touch-action:manipulation]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${slide === i ? 'w-7 bg-brand-mist' : 'w-1.5 bg-white/25 hover:bg-white/50'}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <GamePlayer ref={playerRef} game={active} onClose={closeGame} />
    </section>
  )
}
