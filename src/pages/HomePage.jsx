import HeroSection from '../components/HeroSection.jsx'
import ValuesSection from '../components/ValuesSection.jsx'
import FeaturedProducts from '../components/FeaturedProducts.jsx'
import PromoBanners from '../components/PromoBanners.jsx'
import NewProducts from '../components/NewProducts.jsx'
import SpringSaleSection from '../components/SpringSaleSection.jsx'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <FeaturedProducts />
      <PromoBanners />
      <NewProducts />
      <SpringSaleSection />
    </>
  )
}
