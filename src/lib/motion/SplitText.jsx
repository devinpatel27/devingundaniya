import { createElement, Fragment } from 'react'

/**
 * Splits text into masked words (and optionally characters) for GSAP reveals.
 * Screen readers get the plain text via aria-label; the split spans are aria-hidden.
 *
 *   <SplitText text="Devin" by="chars" className="..." />
 *   → .split > .split-word(mask) > .split-char  (animate `.split-char` or `.split-word > span`)
 */
export default function SplitText({ text, by = 'words', as = 'span', className = '', wordClassName = '', charClassName = '' }) {
  const words = String(text).split(' ')
  return createElement(
    as,
    { className: `split ${className}`, 'aria-label': text },
    words.map((word, wi) => (
      <Fragment key={wi}>
        <span className={`split-word ${wordClassName}`} aria-hidden="true">
          {by === 'chars' ? (
            word.split('').map((ch, ci) => (
              <span key={ci} className={`split-char ${charClassName}`}>{ch}</span>
            ))
          ) : (
            <span className={`split-inner ${charClassName}`}>{word}</span>
          )}
        </span>
        {wi < words.length - 1 ? ' ' : null}
      </Fragment>
    ))
  )
}
