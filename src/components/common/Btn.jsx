import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-primary hover:bg-primary-hover text-white',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
  ghost: 'text-dark hover:text-primary',
}

export default function Btn({
  as: Component = 'button',
  to,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-[8px] px-6 py-3 font-body text-[14px] font-semibold transition-colors ${variants[variant] ?? variants.primary} ${className}`

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  return <Component className={classes} {...props}>{children}</Component>
}
