import Badge from '../../common/Badge.jsx'

export default function CheckoutStepper({ activeStep, onStepChange }) {
  return (
    <div className="mb-14 flex flex-wrap items-center justify-center gap-4 sm:gap-12">
      {['Information', 'Shipping', 'Payment'].map((step, index) => {
        const stepNumber = index + 1
        const active = activeStep === stepNumber
        return (
          <button key={step} type="button" onClick={() => onStepChange(stepNumber)} aria-current={active ? 'step' : undefined} className={`flex cursor-pointer items-center gap-3 font-body text-[16px] font-bold transition-colors ${active ? 'text-dark' : 'text-subtle hover:text-dark'}`}>
            {stepNumber === 1 && <Badge shape="circle" variant={active ? 'primary' : 'soft'} className={`h-8 w-8 text-[11px] font-bold ${active ? '' : 'text-subtle'}`}>01</Badge>}
            <span className={`border-b-2 pb-2 ${active ? 'border-primary' : 'border-transparent'}`}>{step}</span>
          </button>
        )
      })}
    </div>
  )
}
