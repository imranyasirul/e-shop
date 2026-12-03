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
        <div className="relative flex items-center">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous products" className="absolute -left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-dark bg-white">
            <ChevronLeft size={18}/>
          </button>
          <div className="flex w-full items-stretch gap-5 overflow-hidden">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} className="w-[235px]" imageHeight="h-[200px]" added={addedId === product.id} onAddToCart={handleAdd}/>
            ))}
          </div>
          <button type="button" onClick={() => slide(1)} aria-label="Next products" className="absolute -right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-dark bg-white">
            <ChevronRight size={18}/>
          </button>
        </div>
    </SectionWrapper>
  )
}
