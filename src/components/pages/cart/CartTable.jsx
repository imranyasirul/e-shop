import { Share2, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../../../context/ShopContext.jsx'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import PriceTag from '../../common/PriceTag.jsx'
import QuantityStepper from '../../common/QuantityStepper.jsx'

export default function CartTable({ cart, updateQuantity, removeFromCart, onShare }) {
  const { currency } = useShop()

  return (
    <>
      <div className="grid h-[58px] w-full grid-cols-[540px_180px_190px_180px_1fr] items-center rounded-[10px] bg-surface px-8 font-body text-[12px] font-bold tracking-wider text-dark">
        <span>PRODUCT</span>
        <span>PRICE</span>
        <span>QTY</span>
        <span>TOTAL</span>
        <span/>
      </div>
      <div className="flex flex-col">
        {cart.map((item) => {
          const quantity = item.quantity ?? item.qty ?? 1
          const variantValue = item.variant ?? item.selectedVariant
          const title = item.title ?? item.name
          return (
            <article key={`${item.id}-${variantValue ?? ''}`} className="group grid w-full grid-cols-[540px_180px_190px_180px_1fr] items-center rounded-[16px] border border-transparent px-8 py-8 transition-all duration-200 hover:border-line-strong">
              <div className="flex items-center gap-7 pr-6">
                <PlaceholderBox className="h-[170px] w-[170px] shrink-0 rounded-[10px]"/>
                <div className="flex w-[330px] flex-col items-start">
                  <p className="mb-2 font-body text-[11px] uppercase tracking-[0.15em] text-muted">{item.category}</p>
                  <Link to={`/product/${item.id}`} className="mb-5 text-left font-body text-[15px] leading-[1.45] font-bold text-dark transition-colors group-hover:text-primary group-hover:underline">
                    {title}
                  </Link>
                  <p className="font-body text-[12px]">
                    <span className="font-bold text-dark">Variant: </span>
                    <span className="text-muted">{variantValue ?? 'Standard'}</span>
                  </p>
                </div>
              </div>
              <PriceTag amount={item.price} currency={currency} className="text-[15px] font-bold"/>
              <QuantityStepper
                value={quantity}
                label={title}
                onChange={(nextQuantity) => updateQuantity(item.id, nextQuantity, variantValue)}
                className="gap-4"
                controlClassName="h-7 w-7"
                valueClassName="h-9 w-9 text-[13px]"
                iconSize={14}
              />
              <PriceTag amount={item.price * quantity} currency={currency} className="text-[15px] font-bold"/>
              <div className="pointer-events-none flex flex-col items-end gap-3 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100">
                <button type="button" onClick={() => removeFromCart(item.id, variantValue)} aria-label={`Remove ${title} from cart`} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-primary text-white hover:bg-primary-hover">
                  <Trash2 size={18}/>
                </button>
                <button type="button" onClick={() => onShare(item)} aria-label={`Share ${title}`} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-primary bg-white text-primary hover:bg-primary hover:text-white">
                  <Share2 size={17}/>
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
