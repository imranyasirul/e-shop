import { formatPrice } from '../../utils/formatters.js'

export default function PriceTag({
  amount,
  oldPrice,
  currency = 'USD',
  variant = 'standard',
  className = '',
  priceClassName = '',
  oldPriceClassName = '',
}) {
  const priceColor = variant === 'discount' ? 'text-primary' : 'text-dark'

  return (
    <span className={`inline-flex items-baseline gap-2 font-body ${className}`}>
      <span className={`${priceColor} ${priceClassName}`}>{formatPrice(amount, currency)}</span>
      {oldPrice !== undefined && oldPrice !== null && (
        <span className={`text-subtle line-through ${oldPriceClassName}`}>{formatPrice(oldPrice, currency)}</span>
      )}
    </span>
  )
}
