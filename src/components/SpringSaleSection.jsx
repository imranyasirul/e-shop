import { useEffect, useState } from 'react'
import { ChevronRight, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const firstDeal = {
  category: 'TELEVISION',
  title: 'LP78245 Smart TV OLED 43 Inch 4K HD Dynamic Color Enhancer USB Movie ...',
  price: '$4,599.00',
  oldPrice: '$5,058.00',
  discount: '10%',
  stockText: '50 AVAILABLE',
  stockWidth: '62%',
  stockBackground: 'bg-[#303030]',
  cardBackground: 'bg-white',
  titleColor: 'text-[#FF624C] underline',
  outlineStars: false,
}

const secondDeal = {
  category: 'CAMERA',
  title: 'VBI Mini 2 Fly More Combo Drone Sjrc F22S 4K Pro Ptz 5 Km Version Alpha ...',
  price: '$819.00',
  oldPrice: '$1,638.00',
  discount: '50%',
  stockText: 'LIMITED STOCK!',
  stockWidth: '94%',
  stockBackground: 'bg-[#FF624C]',
  cardBackground: 'bg-[#EAEAEA]',
  titleColor: 'text-[#303030]',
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
    <section className="w-full bg-[#F3F4F6] py-16">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-4">
        <div className="relative flex w-[390px] flex-col items-start">
          <h2 className="mb-6 text-[38px] font-bold text-[#303030] font-['Montserrat',sans-serif]">Spring Sale</h2>
          <div className="mb-9 flex items-start gap-4">
            {units.map(([label, value], index) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-[28px] font-bold text-[#FF624C] font-['Montserrat',sans-serif]">{String(value).padStart(2, '0')}</span>
                  <span className="mt-1 text-[12px] text-[#4B5563] font-['Poppins',sans-serif]">{label}</span>
                </div>
                {index < units.length - 1 && <span className="mt-0.5 text-[24px] font-bold text-[#FF624C] font-['Montserrat',sans-serif]">:</span>}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => navigate('/products?filter=sale')} className="rounded-[8px] bg-[#FF624C] px-8 py-3.5 text-[14px] font-semibold text-white hover:bg-[#e8533e] font-['Poppins',sans-serif]">Shop Now</button>
          <div className="mt-12 grid w-[72px] grid-cols-4 gap-3">
            {Array.from({ length: 16 }).map((_, index) => <span key={index} className="h-2 w-2 rounded-full bg-white" />)}
          </div>
        </div>

        <div className="relative flex w-[840px] items-center gap-6">
          {visibleDeals.map((deal, index) => (
            <article key={`${deal.category}-${index}`} className={`w-[405px] rounded-[16px] p-6 shadow-sm ${deal.cardBackground}`}>
              <div className="relative mb-5 h-[270px] w-full rounded-[12px] bg-[#D9D9D9]">
                <span className="absolute right-4 top-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF624C] text-[14px] font-bold text-white font-['Poppins',sans-serif]">{deal.discount}</span>
              </div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.15em] text-[#6B7280] font-['Poppins',sans-serif]">{deal.category}</p>
              <h3 className={`mb-2.5 text-[15px] leading-[1.45] font-semibold font-['Poppins',sans-serif] ${deal.titleColor}`}>{deal.title}</h3>
              <div className="mb-3 flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill={deal.outlineStars ? 'none' : '#FBBF24'} color={deal.outlineStars ? '#D1D5DB' : '#FBBF24'} strokeWidth={1.5} />)}
                <span className="ml-1 text-[12px] text-[#6B7280] font-['Poppins',sans-serif]">( 100 )</span>
              </div>
              <div className="flex items-center gap-2 font-['Poppins',sans-serif]">
                <span className="text-[20px] font-bold text-[#FF624C]">{deal.price}</span>
                <span className="text-[13px] text-[#9CA3AF] line-through">{deal.oldPrice}</span>
              </div>
              <div className="relative mt-5 flex h-[22px] w-full items-center overflow-hidden rounded-full bg-[#D1D5DB]">
                <div className={`h-full rounded-full ${deal.stockBackground}`} style={{ width: deal.stockWidth }} />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase tracking-wider text-white font-['Poppins',sans-serif]">{deal.stockText}</span>
              </div>
            </article>
          ))}
          <button type="button" onClick={cycleDeals} aria-label="Next spring sale deals" className="absolute -right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#303030] bg-white text-[#303030] transition hover:border-[#FF624C] hover:bg-[#FF624C] hover:text-white">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
