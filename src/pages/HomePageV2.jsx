import AsymmetricPromoBanners from '../components/v2/AsymmetricPromoBanners.jsx'
import HeaderV2 from '../components/v2/HeaderV2.jsx'
import HeroSliderV2 from '../components/v2/HeroSliderV2.jsx'
import NewProductsV2 from '../components/v2/NewProductsV2.jsx'

export default function HomePageV2() {
  return (
    <>
      <HeaderV2/>
      <main>
        <HeroSliderV2/>
        <AsymmetricPromoBanners/>
        <NewProductsV2/>
      </main>
    </>
  )
}
