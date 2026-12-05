import { Banknote, CreditCard, Truck, Wallet } from 'lucide-react'
import { formatPrice } from '../../../utils/formatters.js'

const countryOptions = ['Indonesia', 'United States', 'Bangladesh', 'United Kingdom']
const stateOptions = ['Kalimantan Timur', 'California', 'Dhaka', 'New York']
const cityOptions = ['Samarinda', 'Los Angeles', 'Uttara', 'Austin']

function BillingField({ id, label, required, error, children, className = '' }) {
  return (
    <label htmlFor={id} className={`flex flex-col gap-2 font-body text-[13px] font-semibold text-dark ${className}`}>
      <span>{label}{required && <span className="ml-1 text-primary">*</span>}</span>
      {children}
      {error && <span className="text-[11px] font-normal text-error-bright">{error}</span>}
    </label>
  )
}

function formControlClass(hasError = false) {
  return `input-field w-full bg-white font-normal focus:outline-none focus:border-primary ${hasError ? 'border-error-bright' : ''}`
}

function OptionCard({ selected, onChange, value, title, description, price, icon: Icon }) {
  return (
    <label className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] border bg-white p-5 transition-colors ${selected ? 'border-primary' : 'border-line-strong hover:border-subtle'}`}>
      <span className="flex min-w-0 items-center gap-4">
        <input type="radio" name={title} value={value} checked={selected} onChange={onChange} className="accent-primary"/>
        {Icon && <Icon size={22} className="text-dark"/>}
        <span className="flex flex-col gap-1">
          <span className="font-body text-[14px] font-semibold text-dark">{title}</span>
          <span className="font-body text-[12px] text-muted">{description}</span>
        </span>
      </span>
      {price !== '' && <span className="font-body text-[14px] font-bold text-dark">{formatPrice(price)}</span>}
    </label>
  )
}

export default function BillingForm({ activeStep, billing, errors, updateBilling, shippingMethod, setShippingMethod, paymentMethod, setPaymentMethod }) {
  return (
    <div className="w-full min-w-0 min-[1280px]:w-[740px]">
      {activeStep === 1 && (
        <section aria-labelledby="billing-title" className="transition-opacity duration-300">
          <h2 id="billing-title" className="mb-7 font-heading text-[24px] font-bold text-dark">Billing Details</h2>
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <BillingField id="firstName" label="First Name" required error={errors.firstName} className="w-full">
                <input id="firstName" type="text" autoComplete="given-name" required value={billing.firstName} onChange={(event) => updateBilling('firstName', event.target.value)} placeholder="Amelia Robert" className={formControlClass(Boolean(errors.firstName))} />
              </BillingField>
              <BillingField id="lastName" label="Last Name" required error={errors.lastName} className="w-full">
                <input id="lastName" type="text" autoComplete="family-name" required value={billing.lastName} onChange={(event) => updateBilling('lastName', event.target.value)} placeholder="Watson" className={formControlClass(Boolean(errors.lastName))} />
              </BillingField>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <BillingField id="phone" label="Phone Number" required error={errors.phone} className="w-full">
                <input id="phone" type="tel" autoComplete="tel" required value={billing.phone} onChange={(event) => updateBilling('phone', event.target.value)} placeholder="+123 456 7890" className={formControlClass(Boolean(errors.phone))} />
              </BillingField>
              <BillingField id="email" label="Email Address" required error={errors.email} className="w-full">
                <input id="email" type="email" autoComplete="email" required value={billing.email} onChange={(event) => updateBilling('email', event.target.value)} placeholder="amelia.watson@eshop.com" className={formControlClass(Boolean(errors.email))} />
              </BillingField>
            </div>
            <BillingField id="address" label="Address" required error={errors.address} className="w-full">
              <input id="address" type="text" autoComplete="street-address" required value={billing.address} onChange={(event) => updateBilling('address', event.target.value)} placeholder="Home Address, Auxiliary St. 12345, Anywhere State" className={formControlClass(Boolean(errors.address))} />
            </BillingField>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <BillingField id="country" label="Country" required error={errors.country} className="w-full">
                <select id="country" value={billing.country} onChange={(event) => updateBilling('country', event.target.value)} className={`${formControlClass(Boolean(errors.country))} text-muted`}>
                  {countryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </BillingField>
              <BillingField id="state" label="State" required error={errors.state} className="w-full">
                <select id="state" value={billing.state} onChange={(event) => updateBilling('state', event.target.value)} className={`${formControlClass(Boolean(errors.state))} text-muted`}>
                  {stateOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </BillingField>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <BillingField id="city" label="City" required error={errors.city} className="w-full">
                <select id="city" value={billing.city} onChange={(event) => updateBilling('city', event.target.value)} className={`${formControlClass(Boolean(errors.city))} text-muted`}>
                  {cityOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </BillingField>
              <BillingField id="zip" label="ZIP Code" className="w-full">
                <input id="zip" type="text" autoComplete="postal-code" value={billing.zip} onChange={(event) => updateBilling('zip', event.target.value)} placeholder="555555" className={formControlClass()} />
              </BillingField>
            </div>
            <BillingField id="notes" label="Order Notes" className="w-full">
              <textarea id="notes" value={billing.notes} onChange={(event) => updateBilling('notes', event.target.value)} placeholder="Enter your order notes ..." className="input-field h-[135px] w-full resize-none bg-white p-4 focus:border-primary focus:outline-none" />
            </BillingField>
          </div>
        </section>
      )}

      {activeStep === 2 && (
        <section aria-labelledby="shipping-title" className="transition-opacity duration-300">
          <h2 id="shipping-title" className="mb-7 font-heading text-[24px] font-bold text-dark">Shipping Method</h2>
          <div className="flex flex-col gap-4">
            <OptionCard selected={shippingMethod === 'Standard'} onChange={() => setShippingMethod('Standard')} value="Standard" title="Standard" description="Delivery in 5–7 business days" price={10} icon={Truck} />
            <OptionCard selected={shippingMethod === 'Express'} onChange={() => setShippingMethod('Express')} value="Express" title="Express" description="Delivery in 1–3 business days" price={25} icon={Truck} />
          </div>
        </section>
      )}

      {activeStep === 3 && (
        <section aria-labelledby="payment-title" className="transition-opacity duration-300">
          <h2 id="payment-title" className="mb-7 font-heading text-[24px] font-bold text-dark">Payment Method</h2>
          <div className="flex flex-col gap-4">
            {[
              { name: 'Credit Card', description: 'Pay securely with your credit or debit card', icon: CreditCard },
              { name: 'PayPal', description: 'Continue with your PayPal account', icon: Wallet },
              { name: 'Cash on Delivery', description: 'Pay when your order arrives', icon: Banknote },
            ].map(({ name, description, icon }) => (
              <OptionCard key={name} selected={paymentMethod === name} onChange={() => setPaymentMethod(name)} value={name} title={name} description={description} price="" icon={icon} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
