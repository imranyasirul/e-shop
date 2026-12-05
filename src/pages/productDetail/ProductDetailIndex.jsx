import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, RotateCcw, ShieldCheck, ShoppingCart, Truck } from 'lucide-react'
import BreadCrump from '../../components/common/BreadCrump.jsx'
import QuantityStepper from '../../components/common/QuantityStepper.jsx'
import ProductGallery from '../../components/pages/productDetail/ProductGallery.jsx'
import ProductInfo from '../../components/pages/productDetail/ProductInfo.jsx'
import ProductSpecsTabs from '../../components/pages/productDetail/ProductSpecsTabs.jsx'
import RelatedProducts from '../../components/pages/productDetail/RelatedProducts.jsx'
import { useShop } from '../../context/ShopContext.jsx'
import { flagshipProduct as fallbackProduct, specificationColumns } from '../../Data/ProductsData.js'

const relatedOrder = [24, 14, 30, 3, 31]

export default function ProductDetailIndex() {
  const { id } = useParams()
  return <ProductDetailContent key={id ?? 'fallback'} id={id}/>
}

function ProductDetailContent({ id }) {
  const navigate = useNavigate()
  const { products, addToCart } = useShop()
  const product = products.find((item) => String(item.id) === id) ?? fallbackProduct
  const productTitle = product.title ?? product.name
  const selectedProduct = { ...product, title: productTitle, name: productTitle }
  const [selectedVariant, setSelectedVariant] = useState('Space Gray')
  const [quantity, setQuantity] = useState(1)
  const [toastVisible, setToastVisible] = useState(false)

  const relatedProducts = products
    .filter((item) => relatedOrder.includes(item.id))
    .sort((first, second) => relatedOrder.indexOf(first.id) - relatedOrder.indexOf(second.id))
    .slice(0, 5)

  const addSelectedProduct = () => {
    const cartProduct = { ...selectedProduct, selectedVariant }
    for (let index = 0; index < quantity; index += 1) addToCart(cartProduct)
  }

  const addAndShowFeedback = () => {
    addSelectedProduct()
    setToastVisible(true)
    window.setTimeout(() => setToastVisible(false), 1800)
  }

  const buyNow = () => {
    addSelectedProduct()
    navigate('/checkout')
  }

  const description = product.description
    ?? `Enjoy reliable performance and thoughtful design with the ${productTitle}. Made for everyday use, this ${product.category.toLowerCase()} combines useful features with a comfortable, premium experience.`

  return (
    <main className="bg-white pt-12 pb-16">
      <BreadCrump items={[
        { label: 'Home', to: '/' },
        { label: 'Computers & Tablets', to: '/products' },
        { label: 'Laptop', to: '/products?category=Laptop' },
        { label: productTitle },
      ]}/>

      <section className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-8 px-4 min-[1300px]:flex-row min-[1300px]:gap-12">
        <ProductGallery product={product} productTitle={productTitle}/>
        <ProductInfo product={product} productTitle={productTitle} selectedVariant={selectedVariant} setSelectedVariant={setSelectedVariant}/>
      </section>

      <section className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-6 border-b border-line px-4 py-8 xl:flex-row xl:items-center">
        <div className="flex w-full flex-wrap items-center gap-6 xl:gap-10">
          <div className="flex items-center gap-3">
            <Truck size={30}  strokeWidth={1.5} className="text-dark"/>
            <div>
              <p className="font-body text-[13px] font-bold text-dark">Free Shipping</p>
              <p className="font-body text-[12px] text-muted">Worldwide available</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck size={30}  strokeWidth={1.5} className="text-dark"/>
            <div>
              <p className="font-body text-[13px] font-bold text-dark">100% Guaranteed</p>
              <p className="font-body text-[12px] text-muted">Receive product first</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw size={30}  strokeWidth={1.5} className="text-dark"/>
            <div>
              <p className="font-body text-[13px] font-bold text-dark">Return Available</p>
              <p className="font-body text-[12px] text-muted">See return policy</p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-4 xl:w-auto xl:gap-5">
          <QuantityStepper
            value={quantity}
            label="product"
            onChange={setQuantity}
            className="gap-6"
            decreaseClassName="h-10 w-10"
            increaseClassName="h-10 w-10 rounded-full bg-surface hover:bg-line hover:text-dark"
            valueClassName="w-6 bg-transparent text-center text-[22px]"
            iconSize={16}/>
          <button type="button" onClick={buyNow} className="cursor-pointer rounded-[8px] bg-primary px-10 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">Buy Now</button>
          <button type="button" onClick={addAndShowFeedback} aria-label="Add to cart" className="flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-[8px] border border-primary text-primary transition hover:bg-primary hover:text-white">
            <ShoppingCart size={20}/>
          </button>
        </div>
      </section>

      <ProductSpecsTabs product={product} specificationColumns={specificationColumns} description={description}/>
      <RelatedProducts products={relatedProducts}/>

      {toastVisible && (
        <div role="status" className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-[8px] bg-dark px-5 py-3 font-body text-[13px] font-semibold text-white shadow-lg">
          <Check size={16} className="text-success"/> Added!
        </div>
      )}
    </main>
  )
}
