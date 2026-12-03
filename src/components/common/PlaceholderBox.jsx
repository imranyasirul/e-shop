export default function PlaceholderBox({
  as: Element = 'div',
  className = '',
  ariaHidden = true,
  children,
  ...props
}) {
  return (
    <Element aria-hidden={ariaHidden} className={`media-placeholder ${className}`} {...props}>
      {children}
    </Element>
  )
}
