import { useShop } from '../../../context/ShopContext.jsx'
import { Link } from 'react-router-dom'
import ProductCard from '../../common/ProductCard.jsx'
import SectionHeading from '../../common/SectionHeading.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function BestSellerSection() {
  const { products } = useShop()
  const bestSellers = products.filter((product) => product.isBestSeller)
  const remainingProducts = products.filter((product) => !product.isBestSeller)
  const displayedProducts = [...bestSellers, ...remainingProducts].slice(0, 6)

  return (
    <SectionWrapper className="bg-white" padding="py-16" containerClassName="flex flex-col items-stretch justify-between gap-7 min-[1310px]:flex-row">
        <div className="w-full min-[1310px]:w-[860px]">
          <SectionHeading title="Best Seller" to="/products?filter=bestseller" className="mb-8"/>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} className="w-full" imageHeight="h-[200px]"/>
            ))}
          </div>
        </div>
        <aside className="flex w-full flex-col items-center surface-card px-7 py-10 text-center sm:px-10 sm:py-14 min-[1310px]:w-[390px]">
          <h2 className="max-w-[240px] font-heading text-[32px] leading-[1.25] font-bold text-dark">Buy One, Get One Free!</h2>
          <p className="mt-3 mb-7 font-body text-[13px] text-muted">50% off promo for all headphones &amp; earphones.</p>
          <Link to="/products?category=Audio" className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 font-body text-[14px] font-semibold text-white hover:bg-primary-hover">
            Shop Now
          </Link>
        </aside>
    </SectionWrapper>
  )
}
