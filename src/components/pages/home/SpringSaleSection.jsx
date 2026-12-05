import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { calculateDiscountPercent } from '../../../utils/formatters.js'
import Badge from '../../common/Badge.jsx'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import PriceTag from '../../common/PriceTag.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'
import StarRating from '../../common/StarRating.jsx'

const firstDeal = {
  category: 'TELEVISION',
  title: 'LP78245 Smart TV OLED 43 Inch 4K HD Dynamic Color Enhancer USB Movie ...',
  price: 4599,
  oldPrice: 5058,
  stockText: '50 AVAILABLE',
  stockWidth: '62%',
  stockBackground: 'bg-dark',
  cardBackground: 'bg-white',
  outlineStars: false,
}

const secondDeal = {
  category: 'CAMERA',
  title: 'VBI Mini 2 Fly More Combo Drone Sjrc F22S 4K Pro Ptz 5 Km Version Alpha ...',
  price: 819,
  oldPrice: 1638,
  stockText: 'LIMITED STOCK!',
  stockWidth: '94%',
  stockBackground: 'bg-primary',
  cardBackground: 'bg-border-light',
  outlineStars: true,
}

export default function SpringSaleSection() {
  const navigate = useNavigate()
  const [remaining, setRemaining] = useState(3 * 3600 + 40 * 60 + 12)
  const [dealOffset, setDealOffset] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => setRemaining((value) => value > 0 ? value - 1 : 3 * 3600 + 40 * 60 + 12), 1000)
    return () => window.clearInterval(interval)
  }, [])

  const deals = [firstDeal, secondDeal]
  const cycleDeals = () => setDealOffset((value) => (value + 1) % deals.length)
  const visibleDeals = [deals[dealOffset], deals[(dealOffset + 1) % deals.length]]
  const days = Math.floor(remaining / 86400)
  const hours = Math.floor((remaining % 86400) / 3600)
  const minutes = Math.floor((remaining % 3600) / 60)
  const seconds = remaining % 60
  const units = [
    ['Days', days],
    ['Hours', hours],
    ['Minutes', minutes],
    ['Seconds', seconds],
  ]

  return (
    <SectionWrapper className="w-full bg-surface" padding="py-16" containerClassName="flex flex-col items-start justify-between gap-8 min-[1300px]:flex-row min-[1300px]:items-center">
        <div className="relative flex w-full flex-col items-start min-[1300px]:w-[390px]">
          <h2 className="mb-6 text-[32px] font-bold text-dark font-heading sm:text-[38px]">Spring Sale</h2>
          <div className="mb-9 flex flex-wrap items-start gap-3 sm:gap-4">
            {units.map(([label, value], index) => (
              <div key={label} className="flex items-start gap-3 sm:gap-4">
                <div className="flex flex-col items-center">
                  <span className="w-16 text-center text-[24px] font-bold text-primary font-heading sm:w-20 sm:text-[28px]">{String(value).padStart(2, '0')}</span>
                  <span className="mt-1 text-[12px] text-body-muted font-body">{label}</span>
                </div>
                {index < units.length - 1 && <span className="mt-0.5 text-[24px] font-bold text-primary font-heading">:</span>}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => navigate('/products?filter=sale')} className="rounded-[8px] bg-primary px-8 py-3.5 text-[14px] font-semibold text-white hover:bg-primary-hover font-body">Shop Now</button>
          <div className="mt-12 grid w-[72px] grid-cols-4 gap-3">
            {Array.from({ length: 16 }).map((_, index) => <span key={index} className="h-2 w-2 rounded-full bg-white"/>)}
          </div>
        </div>

        <div className="relative grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 min-[1300px]:w-[840px]">
          {visibleDeals.map((deal, index) => (
            <article key={`${deal.category}-${index}`} className={`card-hover-frame group w-full rounded-[16px] p-6 shadow-sm ${deal.cardBackground} min-[1300px]:w-[405px]`}>
              <PlaceholderBox ariaHidden={false} className="relative mb-5 h-[270px] w-full rounded-[12px]">
                <Badge shape="circle" className="absolute right-4 top-4 h-14 w-14 font-body text-[14px] font-bold">{calculateDiscountPercent(deal.price, deal.oldPrice)}%</Badge>
              </PlaceholderBox>
              <p className="mb-2 text-[11px] uppercase tracking-[0.15em] text-muted font-body">{deal.category}</p>
              <h3 className="mb-2.5 text-[15px] leading-[1.45] font-semibold font-body text-dark transition-colors group-hover:text-primary group-hover:underline">{deal.title}</h3>
              <StarRating rating={deal.outlineStars ? 0 : 5} reviews={100} size={13} className="mb-3 text-[12px] text-muted" reviewClassName="ml-1"/>
              <PriceTag amount={deal.price} oldPrice={deal.oldPrice} variant="discount" className="text-[20px] font-bold" oldPriceClassName="text-[13px] font-normal"/>
              <div className="relative mt-5 flex h-[22px] w-full items-center overflow-hidden rounded-full bg-line-strong">
                <div className={`h-full rounded-full ${deal.stockBackground}`} style={{ width: deal.stockWidth }}/>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase tracking-wider text-white font-body">{deal.stockText}</span>
              </div>
            </article>
          ))}
          <button type="button" onClick={cycleDeals} aria-label="Next spring sale deals" className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-dark bg-white text-dark transition hover:border-primary hover:bg-primary hover:text-white min-[1340px]:-right-5">
            <ChevronRight size={20}/>
          </button>
        </div>
    </SectionWrapper>
  )
}
