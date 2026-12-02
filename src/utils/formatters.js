const currencyRates = {
  USD: 1,
  EUR: 0.92,
  BDT: 110,
}

export function formatPrice(amount, currency = 'USD') {
  const numericAmount = Number(amount)
  const rate = currencyRates[currency]
  if (!Number.isFinite(numericAmount)) throw new TypeError('Price must be a finite number')
  if (!rate) throw new RangeError(`Unsupported currency: ${currency}`)

  const convertedAmount = numericAmount * rate
  const maximumFractionDigits = currency === 'BDT' ? 0 : 2
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits,
    minimumFractionDigits: maximumFractionDigits,
  }).format(convertedAmount).replace(/\u00a0/g, ' ')
}

export function calculateDiscountPercent(price, oldPrice) {
  const currentPrice = Number(price)
  const originalPrice = Number(oldPrice)
  if (!Number.isFinite(currentPrice) || !Number.isFinite(originalPrice) || originalPrice <= 0 || currentPrice >= originalPrice) return 0
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function truncateText(text, maxLength) {
  const value = String(text ?? '')
  if (!Number.isInteger(maxLength) || maxLength < 1) return ''
  if (value.length <= maxLength) return value
  return `${value.slice(0, maxLength - 1).trimEnd()}…`
}
