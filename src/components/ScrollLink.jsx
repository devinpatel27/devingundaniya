import { scrollToId } from '../lib/smoothScroll'

/**
 * In-page link. Renders a real <a href="#id"> by default (crawlable, works without JS,
 * "open in new tab" friendly) and smooth-scrolls on a normal click.
 */
export default function ScrollLink({ to, offset = -72, className = '', children, onClick, as: Tag = 'a', ...rest }) {
  const handleClick = (e) => {
    // Let modified clicks (new tab / window) behave natively
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    onClick?.(e)
    scrollToId(to, offset)
    if (Tag === 'a') window.history.replaceState(null, '', to === 'hero' ? window.location.pathname : `#${to}`)
  }

  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      href={Tag === 'a' ? `#${to}` : undefined}
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}
