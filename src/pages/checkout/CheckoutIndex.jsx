import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BreadCrump from '../../components/common/BreadCrump.jsx'
import Container from '../../components/common/Container.jsx'
import BillingForm from '../../components/pages/checkout/BillingForm.jsx'
import CheckoutStepper from '../../components/pages/checkout/CheckoutStepper.jsx'
import OrderSummaryBox from '../../components/pages/checkout/OrderSummaryBox.jsx'
import { useShop } from '../../context/ShopContext.jsx'

const initialBillingDetails = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  address: '',
  country: 'Indonesia',
  state: 'Kalimantan Timur',
  city: 'Samarinda',
  zip: '',
  notes: '',
}

const billingFields = [
  ['firstName', 'First Name'],
  ['lastName', 'Last Name'],
  ['phone', 'Phone Number'],
  ['email', 'Email Address'],
  ['address', 'Address'],
  ['country', 'Country'],
  ['state', 'State'],
  ['city', 'City'],
]

export default function CheckoutIndex() {
  const navigate = useNavigate()
  const { cart, cartTotal, addOrder, clearCart } = useShop()
  const [activeStep, setActiveStep] = useState(1)
  const [billing, setBilling] = useState(initialBillingDetails)
  const [errors, setErrors] = useState({})
  const [shippingMethod, setShippingMethod] = useState('Standard')
  const [paymentMethod, setPaymentMethod] = useState('Credit Card')
  const [orderId, setOrderId] = useState('')
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const shippingFee = shippingMethod === 'Express' ? 25 : 10

  const updateBilling = (field, value) => {
    setBilling((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validateBilling = () => {
    const nextErrors = {}
    billingFields.forEach(([field, label]) => {
      if (!String(billing[field]).trim()) nextErrors[field] = `${label} is required.`
    })
    if (billing.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billing.email)) nextErrors.email = 'Enter a valid email address.'
    if (billing.phone && billing.phone.replace(/\D/g, '').length < 7) nextErrors.phone = 'Enter a valid phone number.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setActiveStep(1)
      return false
    }
    return true
  }

  const placeOrder = () => {
    if (!validateBilling()) return
    const newOrderId = `ESH-${Date.now().toString(36).toUpperCase()}`
    addOrder({
      id: newOrderId,
      items: cart.map((item) => ({ ...item })),
      subtotal: cartTotal,
      shippingFee,
      total: cartTotal + shippingFee,
      paymentMethod,
      status: 'Processing',
      placedAt: new Date().toISOString(),
      billing: { ...billing },
    })
    setOrderId(newOrderId)
    clearCart()
    setOrderConfirmed(true)
  }

  return (
    <main className="bg-white pt-12 pb-16">
      <BreadCrump items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} className="mb-8"/>
      <h1 className="mb-8 text-center font-heading text-[38px] font-bold text-dark">Checkout</h1>
      <CheckoutStepper activeStep={activeStep} onStepChange={setActiveStep}/>

      <Container className="flex flex-col items-start justify-between gap-8 min-[1280px]:flex-row min-[1280px]:gap-12">
        <BillingForm
          activeStep={activeStep}
          billing={billing}
          errors={errors}
          updateBilling={updateBilling}
          shippingMethod={shippingMethod}
          setShippingMethod={setShippingMethod}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}/>
        <OrderSummaryBox cart={cart} cartTotal={cartTotal} shippingFee={shippingFee} onPlaceOrder={placeOrder}/>
      </Container>

      {orderConfirmed && (
        <div role="presentation" className="fixed inset-0 z-50 flex items-center justify-center bg-dark/50 p-4">
          <section role="dialog" aria-modal="true" aria-labelledby="order-confirmed-title" className="w-full max-w-[520px] rounded-[16px] bg-white p-6 text-center shadow-xl sm:p-10">
            <CheckCircle2 size={54} className="mx-auto mb-5 text-primary"/>
            <h2 id="order-confirmed-title" className="mb-3 font-heading text-[28px] font-bold text-dark">Order Confirmed</h2>
            <p className="mb-2 font-body text-[14px] text-muted">Thanks for your purchase. Your order is confirmed.</p>
            <p className="mb-7 font-body text-[13px] text-dark">Order ID: <span className="font-bold">{orderId}</span></p>
            <button type="button" onClick={() => navigate('/')} className="rounded-[8px] bg-primary px-8 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">Continue Shopping</button>
          </section>
        </div>
      )}
    </main>
  )
}
