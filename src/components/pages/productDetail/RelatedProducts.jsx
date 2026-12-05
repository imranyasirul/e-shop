import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../../common/ProductCard.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function RelatedProducts({ products }) {
  return (
    <SectionWrapper padding="py-14">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="font-heading text-[26px] font-bold text-dark">Related Products</h2>
        <Link to="/products" className="flex items-center gap-2 font-body text-[13px] font-semibold text-primary">
          View All<ArrowRight size={15}  className="text-primary"/>
        </Link>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {products.map((product) => <ProductCard key={product.id} product={product} className="w-full" imageHeight="h-[150px]"/>)}
      </div>
    </SectionWrapper>
  )
}
