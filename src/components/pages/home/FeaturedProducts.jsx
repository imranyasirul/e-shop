import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useShop } from '../../../context/ShopContext.jsx'
import ProductCard from '../../common/ProductCard.jsx'
import SectionHeading from '../../common/SectionHeading.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function FeaturedProducts() {
  const { products } = useShop()
  const [offset, setOffset] = useState(0)
  const [addedId, setAddedId] = useState(null)
  const visible = products.slice(offset, offset + 5)
  const slide = (direction) => setOffset((current) => (current + direction + products.length) % products.length)
  const handleAdd = (product) => {
    setAddedId(product.id)
    window.setTimeout(() => setAddedId(null), 900)
  }

  return (
    <SectionWrapper className="bg-white" padding="py-12" containerClassName="w-full">
        <SectionHeading title="Featured Products" to="/products" className="mb-8"/>
        <div className="relative">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous products" className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-dark bg-white md:flex min-[1340px]:-left-5">
            <ChevronLeft size={18}/>
          </button>
          <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} className="w-full" imageHeight="h-[200px]" added={addedId === product.id} onAddToCart={handleAdd}/>
            ))}
          </div>
          <button type="button" onClick={() => slide(1)} aria-label="Next products" className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-dark bg-white md:flex min-[1340px]:-right-5">
            <ChevronRight size={18}/>
          </button>
        </div>
    </SectionWrapper>
  )
}
