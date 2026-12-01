import { useState } from 'react'
import { ChevronDown, Heart, Share2, ShoppingCart, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'

export default function NewProducts() {
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, wishlist, products } = useShop()
  const [category, setCategory] = useState('All Categories')
  const [open, setOpen] = useState(false)
  const [showMore, setShowMore] = useState(false)

  const initialProducts = [
    { ...products.find((item) => item.id === 11), title: 'Orange Watch 12 High Quality Health Sensor...' },
    { ...products.find((item) => item.id === 12), title: 'Ultra Tablet Qwerty HD 10765 Series Low Pri...' },
    { ...products.find((item) => item.id === 13), title: 'QuietComfort 45 Wireless Headphone ...' },
    { ...products.find((item) => item.id === 14), title: 'Surface Laptop 4 XPS 13 Plus 64GB i7 Touch ...' },
    { ...products.find((item) => item.id === 15), title: 'CamPro HERO10 Black Sleek Design 2023 4K ...' },
  ]
  const extraProducts = products.slice(15, 20).map((item) => ({ ...item, title: item.name }))
  let displayed = initialProducts
  if (category !== 'All Categories') displayed = [...initialProducts, ...extraProducts].filter((item) => item.category === category)
  if (showMore) displayed = [...initialProducts, ...extraProducts].filter((item) => category === 'All Categories' || item.category === category)

  const shareProduct = (id) => navigator.clipboard?.writeText(`${window.location.origin}/product/${id}`)

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-[1320px] px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-[28px] font-bold font-['Montserrat'] text-[#303030]">New Products</h2>
          <div className="relative flex items-center gap-3">
            <span className="text-[13px] text-[#6B7280] font-['Poppins',sans-serif]">Sort by</span>
            <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-[160px] items-center justify-between border-b border-[#E5E7EB] pb-1.5 text-[13px] font-semibold text-[#FF624C] font-['Poppins',sans-serif]">
              {category}<ChevronDown size={15} color="#303030" />
            </button>
            {open && (
              <div className="absolute right-0 top-[30px] z-30 w-[160px] rounded-[8px] border border-[#E5E7EB] bg-white py-1 shadow-lg">
                {['All Categories', 'Watch', 'Tablet', 'Audio', 'Laptop', 'Camera'].map((item) => (
                  <button key={item} type="button" onClick={() => { setCategory(item); setOpen(false) }} className="h-9 w-full px-3 text-left text-[13px] font-['Poppins',sans-serif] hover:bg-[#F3F4F6]">{item}</button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-stretch justify-between gap-5">
          {displayed.map((product, index) => {
            const active = index === 1 && category === 'All Categories' && !showMore
            return (
              <article key={product.id} className={`w-[235px] rounded-[12px] p-4 ${active ? 'border border-[#D1D5DB]' : 'border border-transparent hover:border-[#D1D5DB]'}`}>
                <div role="button" tabIndex={0} onClick={() => navigate(`/product/${product.id}`)} onKeyDown={(event) => event.key === 'Enter' && navigate(`/product/${product.id}`)} className={`relative mb-4 h-[200px] w-full cursor-pointer rounded-[8px] bg-[#D9D9D9] ${active ? 'flex items-end justify-center pb-4' : ''}`}>
                  {(index === 0 || (product.oldPrice && product.id === 14)) && (
                    <span className="absolute right-3 top-3 rounded-[4px] bg-[#FF624C] px-2.5 py-1 text-[11px] font-semibold text-white font-['Poppins',sans-serif]">{product.id === 11 ? '50%' : '20%'}</span>
                  )}
                  {active && (
                    <div className="flex items-center gap-2.5">
                      <button type="button" onClick={(event) => { event.stopPropagation(); addToCart(product) }} aria-label="Add to cart" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF624C] text-white"><ShoppingCart size={16} /></button>
                      <button type="button" onClick={(event) => { event.stopPropagation(); toggleWishlist(product.id) }} aria-label="Toggle wishlist" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF624C] bg-white text-[#FF624C]"><Heart size={16} fill={wishlist.includes(product.id) ? '#FF624C' : 'none'} /></button>
                      <button type="button" onClick={(event) => { event.stopPropagation(); shareProduct(product.id) }} aria-label="Share product" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF624C] bg-white text-[#FF624C]"><Share2 size={16} /></button>
                    </div>
                  )}
                </div>
                <p className="mb-1.5 text-[11px] uppercase tracking-[0.15em] text-[#6B7280] font-['Poppins',sans-serif]">{product.category.toUpperCase()}</p>
                <button type="button" onClick={() => navigate(`/product/${product.id}`)} className={`mb-2 text-left text-[14px] leading-[1.4] font-semibold font-['Poppins',sans-serif] ${active ? 'text-[#FF624C] underline' : 'text-[#303030]'}`}>{product.title}</button>
                <div className="mb-3 flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill="#FBBF24" color="#FBBF24" strokeWidth={1.5} />)}
                  <span className="ml-1 text-[12px] text-[#6B7280] font-['Poppins',sans-serif]">( {product.reviews} )</span>
                </div>
                <div className="flex items-center gap-2 font-['Poppins',sans-serif]">
                  <span className={`text-[18px] font-bold ${product.oldPrice ? 'text-[#FF624C]' : 'text-[#303030]'}`}>{product.price === 959.99 ? '$959.99' : product.price === 799 ? '$799.00' : product.price === 329.99 ? '$329.99' : product.price === 2399.99 ? '$2,399.99' : product.price === 1499.99 ? '$1,499.99' : `$${product.price.toFixed(2)}`}</span>
                  {product.oldPrice && <span className="text-[13px] text-[#9CA3AF] line-through">{product.oldPrice === 1919.99 ? '$1,919.99' : '$2,878.00'}</span>}
                </div>
              </article>
            )
          })}
        </div>

        {category === 'All Categories' && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setShowMore((value) => !value)} className="cursor-pointer rounded-[8px] border border-[#FF624C] px-9 py-3 text-[14px] font-semibold text-[#FF624C] transition hover:bg-[#FF624C] hover:text-white font-['Poppins',sans-serif]">
              {showMore ? 'Show Less' : 'Load More'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
