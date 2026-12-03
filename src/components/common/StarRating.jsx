import { Star } from 'lucide-react'

export default function StarRating({
  rating = 5,
  reviews,
  size = 12,
  className = '',
  reviewClassName = '',
  interactive = false,
  onRatingChange,
}) {
  const normalizedRating = Math.max(0, Math.min(5, Number(rating) || 0))

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <span className="inline-flex items-center gap-0.5" aria-label={`${normalizedRating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => {
          const filled = index < normalizedRating
          const star = <Star size={size} fill={filled ? 'currentColor' : 'none'} className={filled ? 'text-rating' : 'text-line-strong'} strokeWidth={1.5}/>
          return interactive ? (
            <button key={index} type="button" onClick={() => onRatingChange?.(index + 1)} aria-label={`Rate ${index + 1} stars`} className="cursor-pointer text-rating">
              {star}
            </button>
          ) : <span key={index} aria-hidden="true">{star}</span>
        })}
      </span>
      {reviews !== undefined && <span className={reviewClassName}>( {reviews} )</span>}
    </span>
  )
}
