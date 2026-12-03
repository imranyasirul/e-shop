import Container from './Container.jsx'

export default function SectionWrapper({
  as: Element = 'section',
  padding = 'py-16',
  className = '',
  containerClassName = '',
  children,
  ...props
}) {
  return (
    <Element className={`${padding} ${className}`} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </Element>
  )
}
