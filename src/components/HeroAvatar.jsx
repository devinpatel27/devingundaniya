import { useEffect, useState } from 'react'
import './HeroAvatar.css'

const LINES = [
  'Hey, I’m Devin! 👋',
  'Wanna play a game?',
  'Click me — I’ll put your face in it!',
  'Bet you can’t beat my score.',
]

/**
 * Devin's cartoon avatar in the hero. Clicking it launches Bonk Arena full-screen through the
 * Arcade's `arcade:play` event. All motion is pure CSS (float, hello-wiggle, hover lift, click hop):
 * no mouse tracking and no animation loop in JavaScript.
 */
export default function HeroAvatar({ game = 'bonk-arena', className = '' }) {
  const [line, setLine] = useState(0)
  const [awake, setAwake] = useState(false)
  const [hop, setHop] = useState(false)

  // Pop the speech bubble in after the hero intro, then rotate through the lines.
  useEffect(() => {
    const wake = window.setTimeout(() => setAwake(true), 1200)
    const cycle = window.setInterval(() => setLine((i) => (i + 1) % LINES.length), 3400)
    return () => { window.clearTimeout(wake); window.clearInterval(cycle) }
  }, [])

  const play = () => {
    setHop(true)
    window.setTimeout(() => setHop(false), 700)
    // Dispatch synchronously so the Arcade can still go full-screen on this click.
    window.dispatchEvent(new CustomEvent('arcade:play', { detail: game }))
  }

  return (
    <div className={`hero-avatar ${awake ? 'is-awake' : ''} ${hop ? 'is-hop' : ''} ${className}`}>
      <div className="hero-avatar-bubble" aria-hidden="true">
        <span key={line} className="hero-avatar-line">{LINES[line]}</span>
        <span className="hero-avatar-cta">Click to play ▸</span>
      </div>

      <button type="button" className="hero-avatar-btn" onClick={play} aria-label="Play Bonk Arena — a game where you play as your own face">
        <span className="hero-avatar-shadow" aria-hidden="true" />
        <span className="hero-avatar-float">
          <img
            src="/avatar/devin.webp"
            alt="Cartoon of Devin waving hello"
            width="300"
            height="690"
            decoding="async"
            draggable="false"
            className="hero-avatar-img"
          />
        </span>
        <span className="hero-avatar-chip" aria-hidden="true">▶ PLAY</span>
      </button>
    </div>
  )
}
