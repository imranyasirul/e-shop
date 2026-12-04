import HeroSection from '../../components/pages/home/HeroSection.jsx'
import ValuesSection from '../../components/pages/home/ValuesSection.jsx'
import FeaturedProducts from '../../components/pages/home/FeaturedProducts.jsx'
import PromoBanners from '../../components/pages/home/PromoBanners.jsx'
import NewProducts from '../../components/pages/home/NewProducts.jsx'
import SpringSaleSection from '../../components/pages/home/SpringSaleSection.jsx'
import BestSellerSection from '../../components/pages/home/BestSellerSection.jsx'
import FaqSection from '../../components/pages/home/FaqSection.jsx'
import TechTalkSection from '../../components/pages/home/TechTalkSection.jsx'
import BrandsSection from '../../components/pages/home/BrandsSection.jsx'
import NewsletterSection from '../../components/pages/home/NewsletterSection.jsx'

export default function HomePage() {
  return (
    <>
      <HeroSection/>
      <ValuesSection/>
      <FeaturedProducts/>
      <PromoBanners/>
      <NewProducts/>
      <SpringSaleSection/>
      <BestSellerSection/>
      <FaqSection/>
      <TechTalkSection/>
      <BrandsSection/>
      <NewsletterSection/>
    </>
  )
}
