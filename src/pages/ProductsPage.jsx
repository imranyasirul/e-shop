import { useSearchParams, useNavigate } from 'react-router-dom'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export default function ProductsPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { products, addToCart, wishlist, toggleWishlist, searchQuery, formatCurrency } = useShop()
  const filter = params.get('filter')
  const category = params.get('category')
  const search = params.get('search') || searchQuery

  let filtered = products
  if (filter === 'bestseller') filtered = filtered.filter((item) => item.isBestSeller)
  if (filter === 'new') filtered = filtered.filter((item) => item.isNewArrival)
  if (filter === 'sale') filtered = filtered.filter((item) => item.isLimitedSale)
  if (category) filtered = filtered.filter((item) => item.category === category)
  if (search) filtered = filtered.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()))

  const setFilter = (value) => navigate(value ? `/products?filter=${value}` : '/products')

  return (
    <main className="bg-white py-12">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#FF624C]">Shop collection</p>
            <h1 className="text-[36px] font-bold text-[#303030] font-['Montserrat']">Products</h1>
          </div>
        </div>
        <div className="mb-8 flex gap-3">
          {[
            ['All Products', ''],
            ['Best Seller', 'bestseller'],
            ['New Arrival', 'new'],
            ['Limited Sale', 'sale'],
          ].map(([label, value]) => (
            <button key={label} type="button" onClick={() => setFilter(value)} className={`h-10 rounded-[8px] px-5 text-[13px] font-semibold ${filter === value || (!filter && !value) ? 'bg-[#FF624C] text-white' : 'border border-[#E5E7EB] bg-[#F3F4F6] text-[#303030]'}`}>{label}</button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-[12px] bg-[#F3F4F6] p-12 text-center text-[#6B7280]">No products match your selection.</div>
        ) : (
          <div className="flex flex-wrap gap-6">
            {filtered.map((product) => (
              <article key={product.id} className="w-[248px] rounded-[12px] border border-[#E5E7EB] p-4">
                <button type="button" onClick={() => navigate(`/product/${product.id}`)} className="mb-4 h-[220px] w-full overflow-hidden rounded-[8px] bg-[#F3F4F6]">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </button>
                <p className="mb-1 text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">{product.category}</p>
                <button type="button" onClick={() => navigate(`/product/${product.id}`)} className="mb-2 h-[40px] text-left text-[14px] font-semibold text-[#303030]">{product.name}</button>
                <div className="mb-3 flex items-center gap-1">{[0, 1, 2, 3, 4].map((star) => <Star key={star} size={12} fill="#FBBF24" color="#FBBF24" />)}<span className="text-[12px] text-[#6B7280]">({product.reviews})</span></div>
                <div className="flex items-center justify-between">
                  <span className="text-[17px] font-bold text-[#FF624C]">{formatCurrency(product.price)}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`} className="grid h-9 w-9 place-items-center rounded-full bg-[#FF624C] text-white"><ShoppingCart size={15} /></button>
                    <button type="button" onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist" className="grid h-9 w-9 place-items-center rounded-full border border-[#FF624C] bg-white" style={{ color: wishlist.includes(product.id) ? '#FF624C' : '#303030' }}><Heart size={15} fill={wishlist.includes(product.id) ? '#FF624C' : 'none'} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
