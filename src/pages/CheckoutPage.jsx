import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export default function CheckoutPage() {
  const { cart, cartTotal, formatCurrency } = useShop()
  const [placed, setPlaced] = useState(false)
  const submit = (event) => { event.preventDefault(); setPlaced(true) }

  if (placed) return (
    <main className="bg-white py-16"><div className="mx-auto w-full max-w-[1320px] px-4"><div className="mx-auto w-[620px] rounded-[16px] bg-[#F3F4F6] p-12 text-center"><CheckCircle className="mx-auto mb-5 text-[#FF624C]" size={52} /><h1 className="mb-3 text-[32px] font-bold">Order Confirmed</h1><p className="text-[#6B7280]">Thank you. Your demo order has been placed successfully.</p></div></div></main>
  )

  return (
    <main className="bg-white py-12"><div className="mx-auto w-full max-w-[1320px] px-4">
      <h1 className="mb-8 text-[36px] font-bold font-['Montserrat']">Checkout</h1>
      <form onSubmit={submit} className="flex items-start gap-8">
        <section className="w-[760px] rounded-[12px] border border-[#E5E7EB] p-6">
          <h2 className="mb-6 text-[20px] font-bold">Billing Details</h2>
          <div className="flex flex-wrap gap-4">
            {['First Name', 'Last Name', 'Email Address', 'Phone Number', 'Street Address', 'City'].map((label, index) => (
              <label key={label} className={index === 4 ? 'w-full' : 'w-[350px] text-[13px] font-semibold'}>{label}<input required className="mt-2 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4 font-normal outline-none" /></label>
            ))}
          </div>
        </section>
        <aside className="w-[400px] rounded-[12px] bg-[#F3F4F6] p-6">
          <h2 className="mb-5 text-[20px] font-bold">Order Summary</h2>
          {cart.map((item) => <div key={item.id} className="mb-3 flex justify-between gap-4 text-[13px]"><span>{item.name} x {item.quantity}</span><strong>{formatCurrency(item.price * item.quantity)}</strong></div>)}
          <div className="mt-5 flex justify-between border-t border-[#D1D5DB] pt-4"><span className="font-semibold">Total</span><strong className="text-[20px] text-[#FF624C]">{formatCurrency(cartTotal)}</strong></div>
          <button type="submit" className="mt-6 h-[50px] w-full rounded-[8px] bg-[#FF624C] font-semibold text-white">Place Order</button>
        </aside>
      </form>
    </div></main>
  )
}
