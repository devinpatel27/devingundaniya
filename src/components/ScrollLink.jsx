import { scrollToId } from '../lib/smoothScroll'

export default function ScrollLink({ to, offset = -80, className = '', children, onClick, as: Tag = 'button', ...rest }) {
  const handleClick = (e) => {
    e.preventDefault()
    scrollToId(to, offset)
    onClick?.(e)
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
