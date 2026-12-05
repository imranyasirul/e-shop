import { formatPrice } from '../../../utils/formatters.js'

export default function OrderSummaryBox({ cart, cartTotal, shippingFee, onPlaceOrder }) {
  return (
    <aside className="w-full shrink-0 surface-card p-6 sm:p-8 min-[1280px]:w-[460px]">
      <h2 className="mb-6 font-heading text-[18px] font-bold text-dark">Order Summary</h2>
      <div className="flex flex-col divide-y divide-line">
        {cart.map((item) => {
          const quantity = item.qty ?? item.quantity ?? 1
          const title = item.title ?? item.name
          return (
            <div key={`${item.id}-${item.variant ?? item.selectedVariant ?? ''}`} className="flex items-start justify-between py-5 font-body text-[13px]">
              <span className="min-w-0 w-[calc(100%-122px)] leading-[1.5] text-body-muted min-[1280px]:w-[225px]">{title}</span>
              <span className="w-8 shrink-0 text-center font-bold text-dark min-[1280px]:w-[45px]">{quantity}</span>
              <span className="w-[90px] shrink-0 text-right font-bold text-dark min-[1280px]:w-[110px]">{formatPrice(item.price * quantity)}</span>
            </div>
          )
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line py-5 font-body text-[13px]">
        <span className="flex items-center gap-1.5 text-body-muted">
          Shipping Fee
          <span title="Shipping fee depends on the selected method" className="flex h-4 w-4 items-center justify-center rounded-full border border-primary text-[10px] text-primary">?</span>
        </span>
        <span className="font-bold text-dark">{formatPrice(shippingFee)}</span>
      </div>
      <div className="mt-2 rounded-[12px] bg-white p-6">
        <div className="mb-6 flex items-center justify-between font-body text-[13px]">
          <span className="font-bold text-dark">Total</span>
          <strong className="text-[17px] font-bold text-dark">{formatPrice(cartTotal + shippingFee)}</strong>
        </div>
        <button type="button" onClick={onPlaceOrder} className="h-[50px] w-full cursor-pointer rounded-[8px] bg-primary font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">Order Now</button>
      </div>
    </aside>
  )
}
