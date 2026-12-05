import { useShop } from '../../../context/ShopContext.jsx'
import PriceTag from '../../common/PriceTag.jsx'
import StarRating from '../../common/StarRating.jsx'

const variants = ['Off White', 'Space Gray', 'Jet Black', 'Cinnamon Red']

function SpecificationRow({ label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-[140px] shrink-0 font-semibold text-dark">{label}</span>
      <span className="text-muted">{value}</span>
    </div>
  )
}

export default function ProductInfo({ product, productTitle, selectedVariant, setSelectedVariant }) {
  const { currency } = useShop()

  return (
    <div className="w-full min-w-0 min-[1300px]:w-[560px]">
      <StarRating rating={product.rating ?? 5} reviews={product.reviews ?? 142} size={15} className="mb-3 font-body text-[13px] text-muted" reviewClassName="ml-1"/>
      <h1 className="border-b border-line pb-6 font-heading text-[28px] leading-[1.3] font-bold text-dark">{productTitle}</h1>
      <div className="mb-7 flex items-baseline gap-4 pt-6">
        <PriceTag amount={product.price} oldPrice={product.oldPrice} currency={currency} variant="discount" className="font-heading text-[38px] font-bold" oldPriceClassName="font-body text-[16px] font-normal"/>
      </div>

      <div className="mb-6 flex flex-col gap-3.5 font-body text-[14px]">
        <SpecificationRow label="Brand" value={product.brand && product.brand !== 'Other' ? product.brand : 'NexSUS Tech Company'}/>
        <SpecificationRow label="Size" value="15.7 x 11.1 x 1.0 inches (W x D x H)"/>
        <SpecificationRow label="Weight" value="6.28 pounds"/>
        <SpecificationRow label="Delivery" value="Worldwide"/>
      </div>

      <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:gap-0">
        <span className="w-full pt-2.5 font-body text-[14px] font-bold text-dark sm:w-[140px] sm:shrink-0">Variant</span>
        <div className="flex w-full flex-wrap gap-2.5 sm:w-[380px]">
          {variants.map((variant) => {
            const disabled = variant === 'Cinnamon Red'
            const selected = variant === selectedVariant
            return (
              <button key={variant} type="button" disabled={disabled} onClick={() => setSelectedVariant(variant)} aria-pressed={selected} className={`rounded-[6px] border px-5 py-2.5 font-body text-[12px] font-semibold ${disabled ? 'cursor-not-allowed border-line text-subtle' : selected ? 'cursor-pointer border-primary text-primary' : 'cursor-pointer border-line-strong text-dark hover:border-dark'}`}>
                {variant}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
