import { useState } from 'react'
import { Check } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useShop } from '../../context/ShopContext.jsx'
import BreadCrump from '../../components/common/BreadCrump.jsx'
import Container from '../../components/common/Container.jsx'
import ValuesSection from '../../components/pages/home/ValuesSection.jsx'
import CartSummary from '../../components/pages/cart/CartSummary.jsx'
import CartTable from '../../components/pages/cart/CartTable.jsx'

export default function CartIndex() {
  const navigate = useNavigate()
  const { cart, updateQuantity, removeFromCart, cartTotal } = useShop()
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [cartUpdated, setCartUpdated] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const discount = appliedCoupon ? cartTotal * 0.2 : 0

  const applyCoupon = (event) => {
    event.preventDefault()
    const code = couponInput.trim()
    if (!code) {
      setCouponMessage('Enter a coupon code to apply your discount.')
      setAppliedCoupon('')
      return
    }
    setAppliedCoupon(code.toUpperCase())
    setCouponMessage('')
  }

  const handleCheckout = () => {
    setCartUpdated(true)
    window.setTimeout(() => navigate('/checkout'), 700)
  }

  const shareProduct = async (item) => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText(`${window.location.origin}/product/${item.id}`)
      setShareMessage('Product link copied.')
    } catch (error) {
      console.error('Unable to copy product link', error)
      setShareMessage('Unable to copy product link.')
    }
  }

  return (
    <main className="bg-white pt-12 pb-16">
      <BreadCrump items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} className="mb-7"/>
      <Container>
        <h1 className="mb-9 font-heading text-[36px] font-bold text-dark">Your Cart</h1>
        {cart.length === 0 ? (
          <div className="rounded-[16px] border border-line bg-surface-alt px-8 py-16 text-center">
            <p className="mb-6 font-body text-[15px] text-muted">Your cart is empty.</p>
            <Link to="/products" className="inline-flex rounded-[8px] bg-primary px-8 py-3.5 font-body text-[14px] font-semibold text-white transition hover:bg-primary-hover">
              Return to Shop
            </Link>
          </div>
        ) : (
          <>
            <CartTable cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} onShare={shareProduct}/>
            <CartSummary
              couponInput={couponInput}
              appliedCoupon={appliedCoupon}
              couponMessage={couponMessage}
              discount={discount}
              cartTotal={cartTotal}
              cartUpdated={cartUpdated}
              onCouponInputChange={(value) => {
                setCouponInput(value)
                setAppliedCoupon('')
                setCouponMessage('')
              }}
              onApplyCoupon={applyCoupon}
              onCheckout={handleCheckout}
            />
          </>
        )}
      </Container>

      {shareMessage && <p role="status" className="sr-only">{shareMessage}</p>}
      {cartUpdated && (
        <div role="status" className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-[8px] bg-dark px-5 py-3 font-body text-[13px] font-semibold text-white shadow-lg">
          <Check size={16} className="text-success"/> Cart Updated!
        </div>
      )}

      <div className="mt-16 border-t border-line">
        <ValuesSection/>
      </div>
    </main>
  )
}
