import { Link } from 'react-router-dom'
import Container from './Container.jsx'

export default function BreadCrump({ items = [], className = '' }) {
  return (
    <Container className={`mb-9 flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-[13px] text-muted ${className}`}>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-4">
          {index > 0 && <span aria-hidden="true" className="text-subtle">|</span>}
          {item.to ? (
            <Link to={item.to} className="hover:text-primary">{item.label}</Link>
          ) : (
            <span aria-current="page" className="font-bold text-dark">{item.label}</span>
          )}
        </span>
      ))}
    </Container>
  )
}
