import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Share2, ShoppingCart, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'

function Rating({ reviews }) {
  return (
    <div className="mb-3 flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill="#FBBF24" color="#FBBF24" strokeWidth={1.5} />)}
      <span className="ml-1 text-[12px] text-[#6B7280]">({reviews})</span>
    </div>
  )
}

export default function FeaturedProducts() {
  const navigate = useNavigate()
  const { products, addToCart, wishlist, toggleWishlist, formatCurrency } = useShop()
  const [offset, setOffset] = useState(0)
  const [addedId, setAddedId] = useState(null)
  const visible = products.slice(offset, offset + 5)
  const slide = (direction) => setOffset((current) => (current + direction + products.length) % products.length)
  const handleAdd = (product) => {
    addToCart(product)
    setAddedId(product.id)
    window.setTimeout(() => setAddedId(null), 900)
  }

  return (
    <section className="bg-white py-12">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-[28px] font-bold text-[#303030] font-['Montserrat']">Featured Products</h2>
          <button type="button" onClick={() => navigate('/products')} className="flex items-center gap-2 text-[14px] font-semibold text-[#FF624C]">
            View All<ArrowRight size={16} color="#FF624C" strokeWidth={2} />
          </button>
        </div>
        <div className="relative flex items-center">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous products" className="absolute -left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-white">
            <ChevronLeft size={18} />
          </button>
          <div className="flex w-full items-stretch gap-5 overflow-hidden">
            {visible.map((product, index) => (
              <article key={product.id} className="w-[235px] rounded-[12px] border border-transparent p-4 transition hover:border-[#D1D5DB]">
                <button type="button" onClick={() => navigate(`/product/${product.id}`)} aria-label={`View ${product.name}`} className="relative mb-4 h-[200px] w-full overflow-hidden rounded-[8px] bg-[#F3F4F6]">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  {product.oldPrice && <span className="absolute right-3 top-3 rounded-[4px] bg-[#FF624C] px-2.5 py-1 text-[11px] font-semibold text-white">50%</span>}
                  {addedId === product.id && <span className="absolute bottom-3 left-3 rounded-[6px] bg-[#303030] px-3 py-1 text-[11px] font-bold text-white">Added!</span>}
                </button>
                <p className="mb-1.5 text-[11px] uppercase tracking-[0.15em] text-[#6B7280]">{product.category}</p>
                <button type="button" onClick={() => navigate(`/product/${product.id}`)} className={`mb-2 text-left text-[14px] leading-[1.4] font-semibold ${index === 0 ? 'text-[#FF624C] underline' : 'text-[#303030]'}`}>{product.name}</button>
                <Rating reviews={product.reviews} />
                <div className="flex h-[36px] items-end justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#FF624C]">{formatCurrency(product.price)}</span>
                    {product.oldPrice && <span className="text-[13px] text-[#9CA3AF] line-through">{formatCurrency(product.oldPrice)}</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => handleAdd(product)} aria-label={`Add ${product.name} to cart`} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF624C] text-white"><ShoppingCart size={14} /></button>
                    <button type="button" onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FF624C] bg-white" style={{ color: wishlist.includes(product.id) ? '#FF624C' : '#303030' }}>
                      <Heart size={14} fill={wishlist.includes(product.id) ? '#FF624C' : 'none'} />
                    </button>
                    <button type="button" onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/product/${product.id}`)} aria-label="Share product" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FF624C] bg-white text-[#FF624C]"><Share2 size={14} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <button type="button" onClick={() => slide(1)} aria-label="Next products" className="absolute -right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-white">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
