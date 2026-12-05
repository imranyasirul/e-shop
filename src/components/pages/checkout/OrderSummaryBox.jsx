import { formatPrice } from '../../../utils/formatters.js'

export default function OrderSummaryBox({ cart, cartTotal, shippingFee, onPlaceOrder }) {
  return (
    <aside className="w-[460px] shrink-0 surface-card p-8">
      <h2 className="mb-6 font-heading text-[18px] font-bold text-dark">Order Summary</h2>
      <div className="flex flex-col divide-y divide-line">
        {cart.map((item) => {
          const quantity = item.qty ?? item.quantity ?? 1
          const title = item.title ?? item.name
          return (
            <div key={`${item.id}-${item.variant ?? item.selectedVariant ?? ''}`} className="flex items-start justify-between py-5 font-body text-[13px]">
              <span className="w-[225px] leading-[1.5] text-body-muted">{title}</span>
              <span className="w-[45px] text-center font-bold text-dark">{quantity}</span>
              <span className="w-[110px] text-right font-bold text-dark">{formatPrice(item.price * quantity)}</span>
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
