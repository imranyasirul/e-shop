import { Link } from 'react-router-dom'
import { formatPrice } from '../../../utils/formatters.js'

export default function CartSummary({
  couponInput,
  appliedCoupon,
  couponMessage,
  discount,
  cartTotal,
  cartUpdated,
  onCouponInputChange,
  onApplyCoupon,
  onCheckout,
}) {
  return (
    <div className="mt-8 flex flex-col items-stretch justify-between gap-6 lg:flex-row lg:items-start">
      <div className="w-full lg:w-[430px]">
        <form onSubmit={onApplyCoupon} className="flex h-[58px] items-center justify-between rounded-[10px] border border-line-strong px-5">
          <input type="text" value={couponInput} onChange={(event) => onCouponInputChange(event.target.value)} placeholder="Enter coupon code (ex: FIRSTPAY)" aria-label="Coupon code" className="min-w-0 w-full lg:w-[260px] font-body text-[13px] text-dark placeholder:text-subtle focus:outline-none" />
          <button type="submit" className="cursor-pointer font-body text-[13px] font-bold text-dark underline hover:text-primary">Apply Code</button>
        </form>
        {couponMessage && <p role="alert" className="mt-2 font-body text-[12px] text-error-dark">{couponMessage}</p>}
        {appliedCoupon && <p role="status" className="mt-2 font-body text-[12px] text-success-dark">{appliedCoupon} applied: save {formatPrice(discount)}. Discounted subtotal: {formatPrice(cartTotal - discount)}.</p>}
      </div>

      <div className="flex w-full flex-col items-stretch lg:w-[430px] lg:items-end">
        <div className="mb-6 flex h-auto w-full flex-col items-start justify-between gap-2 rounded-[10px] bg-surface px-6 py-3 lg:h-[58px] lg:flex-row lg:items-center lg:py-0">
          <span className="font-body text-[12px] font-bold text-dark">SUB TOTAL</span>
          <div className="flex flex-wrap items-baseline justify-end gap-2">
            {appliedCoupon && <span className="font-body text-[12px] text-subtle line-through">{formatPrice(cartTotal)}</span>}
            <span className="font-heading text-[20px] font-bold text-primary">{formatPrice(cartTotal - discount)}</span>
            <span className="font-body text-[11px] text-muted">( excl. shipping fee )</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:gap-8">
          <Link to="/products" className="cursor-pointer font-body text-[14px] font-bold text-dark hover:text-primary">Continue Shopping</Link>
          <button type="button" onClick={onCheckout} disabled={cartUpdated} className="cursor-pointer rounded-[8px] bg-primary px-9 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover disabled:cursor-wait">Update Cart</button>
        </div>
      </div>
    </div>
  )
}
