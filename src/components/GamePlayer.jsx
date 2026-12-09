import { createPortal } from 'react-dom'
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { FiCheck, FiExternalLink, FiShare2, FiX } from 'react-icons/fi'
import { playUrl } from '../data/games'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'

const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null

/**
 * Full-screen game overlay. The container is always mounted (just hidden) so the
 * parent can call `ref.current.enterFullscreen()` synchronously inside its Play
 * click handler — browsers only allow requestFullscreen during a user gesture.
 * Where full-screen is unavailable (iOS Safari) the overlay is a fixed 100vw × 100dvh layer.
 */
const GamePlayer = forwardRef(function GamePlayer({ game, onClose }, ref) {
  const containerRef = useRef(null)
  const iframeRef = useRef(null)
  const closeRef = useRef(null)
  const wentFullscreenRef = useRef(false)
  const returnFocusRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const open = Boolean(game)

  useImperativeHandle(ref, () => ({
    enterFullscreen() {
      const el = containerRef.current
      if (!el) return
      const request = el.requestFullscreen || el.webkitRequestFullscreen
      if (!request) return
      try {
        const result = request.call(el, { navigationUI: 'hide' })
        if (result && typeof result.catch === 'function') result.catch(() => {})
      } catch {
        /* refused — the fixed overlay is the fallback */
      }
    },
  }))

  const close = useCallback(() => {
    if (fullscreenElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen
      try {
        const result = exit?.call(document)
        if (result && typeof result.catch === 'function') result.catch(() => {})
      } catch {
        /* noop */
      }
    }
    wentFullscreenRef.current = false
    onClose()
  }, [onClose])

  // Scroll lock, Lenis pause, body flag, Esc to close, focus restore.
  useEffect(() => {
    if (!open) return
    returnFocusRef.current = document.activeElement
    document.body.classList.add('game-open')
    lockScroll('game')
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape' && !fullscreenElement()) close()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('game-open')
      unlockScroll('game')
      const back = returnFocusRef.current
      if (back && typeof back.focus === 'function') back.focus({ preventScroll: true })
    }
  }, [open, close])

  // Leaving browser full-screen (Esc, gesture, F11) closes the overlay too.
  useEffect(() => {
    if (!open) return
    const onChange = () => {
      if (fullscreenElement() === containerRef.current) wentFullscreenRef.current = true
      else if (wentFullscreenRef.current) close()
    }
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('webkitfullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('webkitfullscreenchange', onChange)
    }
  }, [open, close])

  useEffect(() => setCopied(false), [game])

  const handleLoad = () => {
    const frame = iframeRef.current
    if (!frame) return
    frame.focus()
    try {
      const win = frame.contentWindow
      win?.focus()
      // Same-origin games swallow keyboard events, so listen for Esc inside the frame as well.
      win?.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !fullscreenElement()) close()
      })
    } catch {
      /* cross-origin — nothing to wire */
    }
  }

  const share = async () => {
    if (!game) return
    const url = playUrl(game.slug)
    if (navigator.share) {
      try {
        await navigator.share({ title: `${game.title} — play in your browser`, text: game.pitch, url })
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success('Game link copied')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      toast.error('Could not copy the link')
    }
  }

  const barBtn =
    'inline-flex items-center gap-2 h-9 px-3 sm:px-4 rounded-full border border-white/15 bg-white/5 text-[13px] font-semibold text-[#F6F4EE] hover:border-white/40 hover:bg-white/10 transition-colors [touch-action:manipulation]'

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={game ? `${game.title} game` : undefined}
      className={`game-player fixed inset-0 z-[320] w-screen h-[100dvh] flex flex-col bg-ink-950 transition-opacity duration-300 ${
        open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
    >
      {game && (
        <>
          <div
            className="flex items-center gap-2 sm:gap-3 px-3 sm:px-5 h-14 shrink-0 border-b border-white/10 bg-ink-950/95"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: game.accent.text, boxShadow: `0 0 12px ${game.accent.text}` }}
              aria-hidden="true"
            />
            <h2 className="display-font text-[15px] sm:text-lg font-bold text-[#F6F4EE] truncate">{game.title}</h2>
            <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 truncate">
              {game.genre}
            </span>
            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <button type="button" onClick={share} className={barBtn} aria-label={`Share ${game.title}`}>
                {copied ? <FiCheck size={15} /> : <FiShare2 size={15} />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
              </button>
              <a href={game.src} target="_blank" rel="noreferrer" className={barBtn} aria-label={`Open ${game.title} in a new tab`}>
                <FiExternalLink size={15} />
                <span className="hidden sm:inline">New tab</span>
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className={`${barBtn} !px-2.5 sm:!px-4`}
                aria-label="Close game"
              >
                <FiX size={17} />
                <span className="hidden sm:inline">Close</span>
                <kbd className="hidden lg:inline font-mono text-[10px] text-white/40 border border-white/15 rounded px-1">Esc</kbd>
              </button>
            </div>
          </div>
          <iframe
            key={game.slug}
            ref={iframeRef}
            src={game.src}
            title={game.title}
            onLoad={handleLoad}
            allow="camera; fullscreen; autoplay; web-share"
            allowFullScreen
            className="block w-full flex-1 min-h-0 border-0 bg-black"
          />
        </>
      )}
    </div>,
    document.body
  )
})

export default GamePlayer
