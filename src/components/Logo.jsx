export default function Logo({ className = 'w-10 h-10', alt = 'Devin Gundaniya logo' }) {
  return (
    <img
      src="/logo-96.webp"
      alt={alt}
      width={40}
      height={40}
      className={`${className} rounded-2xl object-cover`}
      decoding="async"
    />
  )
}
