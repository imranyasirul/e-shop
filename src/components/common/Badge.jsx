export default function Badge({
  variant = 'primary',
  shape = 'pill',
  className = '',
  children,
}) {
  const variants = {
    primary: 'bg-primary text-white',
    soft: 'bg-primary-soft text-primary',
  }
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-[6px]'

  return (
    <span className={`inline-flex items-center justify-center ${shapeClass} ${variants[variant] ?? variants.primary} ${className}`}>
      {children}
    </span>
  )
}
