import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SectionHeading({ title, to, linkLabel = 'View All', className = '' }) {
  return (
    <div className={`flex flex-col justify-between gap-3 sm:flex-row sm:items-center ${className}`}>
      <h2 className="font-heading text-[28px] font-bold text-dark">{title}</h2>
      {to && (
        <Link to={to} className="flex items-center gap-2 font-body text-[14px] font-semibold text-primary">
          {linkLabel}<ArrowRight size={16}  className="text-primary"/>
        </Link>
      )}
    </div>
  )
}
