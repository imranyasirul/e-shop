export default function AccountOverviewCards({ onSelect }) {
  return (
    <div className="mb-12 flex flex-col items-stretch justify-between gap-6 min-[960px]:flex-row">
      <button type="button" onClick={() => onSelect('Orders')} className="w-full cursor-pointer rounded-[16px] border border-transparent bg-surface px-10 py-10 text-left transition hover:border-primary min-[960px]:w-[448px]">
        <span className="mb-3 block max-w-[160px] font-heading text-[26px] font-bold leading-[1.2] text-dark">Order Tracking</span>
        <span className="font-body text-[14px] text-muted">See your order history.</span>
      </button>
      <button type="button" onClick={() => onSelect('Address')} className="w-full cursor-pointer rounded-[16px] border border-transparent bg-surface px-10 py-10 text-left transition hover:border-primary min-[960px]:w-[448px]">
        <span className="mb-3 block max-w-[160px] font-heading text-[26px] font-bold leading-[1.2] text-dark">Billing Address</span>
        <span className="font-body text-[14px] text-muted">Set your billing address.</span>
      </button>
    </div>
  )
}
