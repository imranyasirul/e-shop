import { Minus, Plus, Trash2 } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'

export default function CartPage() {
  const navigate = useNavigate()
  const { cart, updateQuantity, removeFromCart, cartTotal, formatCurrency } = useShop()
  return (
    <main className="bg-white py-12">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <h1 className="mb-8 text-[36px] font-bold text-[#303030] font-['Montserrat']">Shopping Cart</h1>
        {cart.length === 0 ? (
          <div className="rounded-[12px] bg-[#F3F4F6] p-12 text-center"><p className="mb-5 text-[#6B7280]">Your cart is empty.</p><Link to="/products" className="font-semibold text-[#FF624C]">Continue Shopping</Link></div>
        ) : (
          <div className="flex items-start gap-8">
            <div className="w-[840px] overflow-hidden rounded-[12px] border border-[#E5E7EB]">
              <div className="flex h-12 items-center bg-[#F3F4F6] px-5 text-[12px] font-semibold uppercase text-[#6B7280]">
                <span className="w-[390px]">Product</span><span className="w-[180px]">Price</span><span className="w-[150px]">Quantity</span><span className="w-[80px]">Subtotal</span>
              </div>
              {cart.map((item) => (
                <div key={item.id} className="flex h-[120px] items-center border-t border-[#E5E7EB] px-5">
                  <div className="flex w-[390px] items-center gap-4">
                    {item.image ? <img src={item.image} alt={item.name} className="h-20 w-20 rounded-[8px] object-cover" /> : <div className="h-20 w-20 rounded-[8px] bg-[#F3F4F6]" />}
                    <span className="w-[260px] text-[14px] font-semibold">{item.name}</span>
                  </div>
                  <span className="w-[180px] font-semibold">{formatCurrency(item.price)}</span>
                  <div className="flex h-10 w-[150px] items-center">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="grid h-10 w-10 place-items-center border border-[#D1D5DB]"><Minus size={14} /></button>
                    <span className="grid h-10 w-50 place-items-center border-y border-[#D1D5DB] text-center text-[13px]" style={{ width: '50px' }}>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="grid h-10 w-10 place-items-center border border-[#D1D5DB]"><Plus size={14} /></button>
                  </div>
                  <span className="w-[80px] font-bold text-[#FF624C]">{formatCurrency(item.price * item.quantity)}</span>
                  <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`} className="grid h-9 w-9 place-items-center text-[#6B7280]"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
            <aside className="w-[360px] rounded-[12px] bg-[#F3F4F6] p-6">
              <h2 className="mb-6 text-[20px] font-bold">Order Summary</h2>
              <div className="mb-4 flex justify-between"><span className="text-[#6B7280]">Subtotal</span><strong>{formatCurrency(cartTotal)}</strong></div>
              <div className="mb-6 flex justify-between border-t border-[#D1D5DB] pt-4"><span className="font-semibold">Total</span><strong className="text-[20px] text-[#FF624C]">{formatCurrency(cartTotal)}</strong></div>
              <button type="button" onClick={() => navigate('/checkout')} className="h-[50px] w-full rounded-[8px] bg-[#FF624C] font-semibold text-white">Proceed to Checkout</button>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}
