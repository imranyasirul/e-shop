import { Minus, Plus } from 'lucide-react'

export default function QuantityStepper({
  value,
  onChange,
  label = 'item',
  min = 1,
  className = '',
  controlClassName = '',
  decreaseClassName = '',
  increaseClassName = '',
  valueClassName = '',
  iconSize = 14,
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label={`Decrease ${label} quantity`}
        className={`flex cursor-pointer items-center justify-center text-dark hover:text-primary ${controlClassName} ${decreaseClassName}`}
      >
        <Minus size={iconSize}/>
      </button>
      <span className={`flex items-center justify-center rounded-full bg-surface font-body font-bold text-dark ${valueClassName}`}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={`Increase ${label} quantity`}
        className={`flex cursor-pointer items-center justify-center text-dark hover:text-primary ${controlClassName} ${increaseClassName}`}
      >
        <Plus size={iconSize}/>
      </button>
    </div>
  )
}
