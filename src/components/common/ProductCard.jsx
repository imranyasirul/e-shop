import { useState } from 'react'
import { Heart, Share2, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { calculateDiscountPercent, truncateText } from '../../utils/formatters.js'
import { useShop } from '../../context/ShopContext.jsx'
import Badge from './Badge.jsx'
import PlaceholderBox from './PlaceholderBox.jsx'
import PriceTag from './PriceTag.jsx'
import StarRating from './StarRating.jsx'

export default function ProductCard({
  product,
  className = '',
  imageHeight = 'h-[200px]',
  showCategory = true,
  showRating = true,
  horizontal = false,
  added = false,
  onAddToCart,
}) {
  const { addToCart, currency, toggleWishlist, wishlist } = useShop()
  const [shareMessage, setShareMessage] = useState('')
  const title = product.title ?? product.name
  const displayTitle = truncateText(title, 72)
  const isWishlisted = wishlist.includes(product.id)
  const discount = product.oldPrice
    ? `${calculateDiscountPercent(product.price, product.oldPrice)}%`
    : product.discount

  const shareProduct = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText(`${window.location.origin}/product/${product.id}`)
      setShareMessage('Product link copied.')
    } catch (error) {
      console.error('Unable to copy product link', error)
      setShareMessage('Unable to copy product link.')
    }
  }

  const addProductToCart = () => {
    addToCart(product)
    onAddToCart?.(product)
  }

  return (
    <article className={`card-hover-frame group relative w-full min-w-0 p-4 ${horizontal ? 'flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6' : ''} ${className}`}>
      <PlaceholderBox ariaHidden={false} className={`relative ${horizontal ? 'w-full sm:w-[230px] sm:shrink-0' : 'mb-4 w-full'} overflow-hidden rounded-[8px] ${imageHeight}`}>
        <Link to={`/product/${product.id}`} aria-label={`View ${title}`} className="absolute inset-0 z-0">
          {product.image && <img src={product.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"/>}
        </Link>
        {discount && <Badge className="absolute top-3 right-3 z-10 px-2.5 py-1 font-body text-[11px] font-semibold">{discount}</Badge>}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex translate-y-2 items-center justify-center gap-2.5 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button type="button" onClick={addProductToCart} aria-label={`Add ${title} to cart`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary text-white">
            <ShoppingCart size={15} fill="currentColor"/>
          </button>
          <button type="button" onClick={() => toggleWishlist(product.id)} aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${title} ${isWishlisted ? 'from' : 'to'} wishlist`} aria-pressed={isWishlisted} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary bg-white text-primary">
            <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'}/>
          </button>
          <button type="button" onClick={shareProduct} aria-label={`Share ${title}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary bg-white text-primary">
            <Share2 size={15}/>
          </button>
        </div>
        {added && <span role="status" className="absolute bottom-3 left-3 z-10 rounded-[6px] bg-dark px-3 py-1 font-body text-[11px] font-bold text-white">Added!</span>}
      </PlaceholderBox>

      <div className={horizontal ? 'flex w-full min-w-0 flex-col items-start sm:w-[min(660px,calc(100%-254px))]' : ''}>
        {showCategory && <p className="mb-1.5 font-body text-[11px] uppercase tracking-[0.15em] text-muted">{product.category}</p>}
        <Link to={`/product/${product.id}`} title={title} className="mb-2 line-clamp-2 block min-h-[38px] text-left font-body text-[13px] leading-[1.4] font-semibold text-dark transition-colors group-hover:text-primary group-hover:underline">
          {displayTitle}
        </Link>
        {showRating && (
          <StarRating rating={product.rating ?? 5} reviews={product.reviews ?? 0} className="mb-2.5 font-body text-[12px] text-muted" reviewClassName="ml-1"/>
        )}
        <PriceTag amount={product.price} oldPrice={product.oldPrice} currency={currency} variant={discount ? 'discount' : 'standard'} className="text-[17px] font-bold" oldPriceClassName="text-[12px] font-normal"/>
      </div>
      <span aria-live="polite" className="sr-only">{shareMessage}</span>
    </article>
  )
}
