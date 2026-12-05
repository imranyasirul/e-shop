import { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useShop } from '../../context/ShopContext.jsx'
import ProductCard from '../common/ProductCard.jsx'

const pages = [1, 2, 3, '…', 10]
const preferredCategories = ['Tablet', 'Laptop', 'Audio', 'Watch', 'Camera']

export default function NewProductsV2() {
  const { products } = useShop()
  const [category, setCategory] = useState('All Categories')
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [page, setPage] = useState(3)

  const categories = [...new Set(products.map((product) => product.category))]
  const preferredProducts = preferredCategories
    .map((preferred) => products.find((product) => product.category === preferred))
    .filter(Boolean)
  const orderedProducts = [
    ...preferredProducts,
    ...products.filter((product) => !preferredProducts.some((preferred) => preferred.id === product.id)),
  ]
  const filteredProducts = (category === 'All Categories' ? orderedProducts : orderedProducts.filter((product) => product.category === category))
  const rotation = filteredProducts.length ? (((page - 3) * 5) % filteredProducts.length + filteredProducts.length) % filteredProducts.length : 0
  const rotatedProducts = [...filteredProducts.slice(rotation), ...filteredProducts.slice(0, rotation)]
  const displayedProducts = rotatedProducts.slice(0, 5)
  const selectPage = (nextPage) => setPage(Math.min(10, Math.max(1, nextPage)))
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-[1320px] px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-[28px] font-bold text-dark">New Products</h2>
          <div className="flex items-center gap-3">
            <span className="font-body text-[13px] text-muted">Sort by</span>
            <div className="relative">
              <button type="button" onClick={() => setCategoryOpen((current) => !current)} className="flex w-[160px] items-center justify-between border-b border-line pb-1.5 font-body text-[13px] font-semibold text-primary">
                {category}<ChevronDown size={15}  className="text-dark"/>
              </button>
              {categoryOpen && (
                <div className="absolute right-0 top-[30px] z-30 w-[160px] rounded-[8px] border border-line bg-white py-1 shadow-lg">
                  {['All Categories', ...categories].map((item) => (
                    <button key={item} type="button" onClick={() => { setCategory(item); setCategoryOpen(false); setPage(3) }} className="w-full px-3 py-2 text-left font-body text-[12px] hover:bg-surface">{item}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-stretch justify-between gap-5">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} className="w-[235px]" imageHeight="h-[200px]"/>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 font-body text-[13px] font-semibold">
          <button type="button" onClick={() => selectPage(page - 1)} aria-label="Previous product page" className="flex h-9 w-9 items-center justify-center text-dark hover:text-primary">
            <ChevronLeft size={18}/>
          </button>
          {pages.map((item) => item === '…' ? (
            <span key="ellipsis" className="flex h-9 w-9 items-center justify-center text-dark">…</span>
          ) : (
            <button key={item} type="button" onClick={() => selectPage(item)} aria-current={page === item ? 'page' : undefined} className={`flex h-9 w-9 items-center justify-center rounded-[6px] ${page === item ? 'bg-primary text-white' : 'text-dark hover:text-primary'}`}>
              {item}
            </button>
          ))}
          <button type="button" onClick={() => selectPage(page + 1)} aria-label="Next product page" className="flex h-9 w-9 items-center justify-center text-dark hover:text-primary">
            <ChevronRight size={18}/>
          </button>
        </div>
      </div>
    </section>
  )
}
