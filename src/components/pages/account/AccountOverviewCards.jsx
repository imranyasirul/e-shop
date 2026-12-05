export default function AccountOverviewCards({ onSelect }) {
  return (
    <div className="mb-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2">
      <button type="button" onClick={() => onSelect('Orders')} className="w-full cursor-pointer rounded-[16px] border border-transparent bg-surface px-6 py-8 text-left transition hover:border-primary sm:px-8 sm:py-10 min-[960px]:w-[448px]">
        <span className="mb-3 block max-w-[160px] font-heading text-[26px] font-bold leading-[1.2] text-dark">Order Tracking</span>
        <span className="font-body text-[14px] text-muted">See your order history.</span>
      </button>
      <button type="button" onClick={() => onSelect('Address')} className="w-full cursor-pointer rounded-[16px] border border-transparent bg-surface px-6 py-8 text-left transition hover:border-primary sm:px-8 sm:py-10 min-[960px]:w-[448px]">
        <span className="mb-3 block max-w-[160px] font-heading text-[26px] font-bold leading-[1.2] text-dark">Billing Address</span>
        <span className="font-body text-[14px] text-muted">Set your billing address.</span>
      </button>
    </div>
  )
}
