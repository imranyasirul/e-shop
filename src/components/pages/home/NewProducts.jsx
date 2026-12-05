import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useShop } from '../../../context/ShopContext.jsx'
import ProductCard from '../../common/ProductCard.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function NewProducts() {
  const { products } = useShop()
  const [category, setCategory] = useState('All Categories')
  const [open, setOpen] = useState(false)
  const [showMore, setShowMore] = useState(false)

  const initialProducts = [
    { ...products.find((item) => item.id === 11), title: 'Orange Watch 12 High Quality Health Sensor...' },
    { ...products.find((item) => item.id === 12), title: 'Ultra Tablet Qwerty HD 10765 Series Low Pri...' },
    { ...products.find((item) => item.id === 13), title: 'QuietComfort 45 Wireless Headphone ...' },
    { ...products.find((item) => item.id === 14), title: 'Surface Laptop 4 XPS 13 Plus 64GB i7 Touch ...' },
    { ...products.find((item) => item.id === 15), title: 'CamPro HERO10 Black Sleek Design 2023 4K ...' },
  ]
  const extraProducts = products.slice(15, 20).map((item) => ({ ...item, title: item.name }))
  let displayed = initialProducts
  if (category !== 'All Categories') displayed = [...initialProducts, ...extraProducts].filter((item) => item.category === category)
  if (showMore) displayed = [...initialProducts, ...extraProducts].filter((item) => category === 'All Categories' || item.category === category)

  return (
    <SectionWrapper className="bg-white" padding="py-14">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-[28px] font-bold font-heading text-dark">New Products</h2>
          <div className="relative flex items-center gap-3">
            <span className="text-[13px] text-muted font-body">Sort by</span>
            <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-[160px] items-center justify-between border-b border-line pb-1.5 text-[13px] font-semibold text-primary font-body">
              {category}<ChevronDown size={15}  className="text-dark"/>
            </button>
            {open && (
              <div className="absolute right-0 top-[30px] z-30 w-[160px] rounded-[8px] border border-line bg-white py-1 shadow-lg">
                {['All Categories', 'Watch', 'Tablet', 'Audio', 'Laptop', 'Camera'].map((item) => (
                  <button key={item} type="button" onClick={() => { setCategory(item); setOpen(false) }} className="h-9 w-full px-3 text-left text-[13px] font-body hover:bg-surface">{item}</button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {displayed.map((product) => {
            return (
              <ProductCard key={product.id} product={product} className="w-full" imageHeight="h-[200px]"/>
            )
          })}
        </div>

        {category === 'All Categories' && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setShowMore((value) => !value)} className="cursor-pointer rounded-[8px] border border-primary px-9 py-3 text-[14px] font-semibold text-primary transition hover:bg-primary hover:text-white font-body">
              {showMore ? 'Show Less' : 'Load More'}
            </button>
          </div>
        )}
    </SectionWrapper>
  )
}
