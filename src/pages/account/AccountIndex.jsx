import { useState } from 'react'
import { Check } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CONTACT_INFO } from '../../Data/ThemeConfig.js'
import { defaultUserProfile, sampleOrderHistory } from '../../Data/UserInfo.js'
import { useShop } from '../../context/ShopContext.jsx'
import { formatPrice } from '../../utils/formatters.js'
import AccountDetailsForm from '../../components/pages/account/AccountDetailsForm.jsx'
import AccountOverviewCards from '../../components/pages/account/AccountOverviewCards.jsx'
import AccountSidebar from '../../components/pages/account/AccountSidebar.jsx'

const defaultProfile = {
  ...defaultUserProfile,
  billingAddress: CONTACT_INFO.fullAddress,
  shippingAddress: CONTACT_INFO.fullAddress,
}

const paymentMethods = ['Credit Card', 'PayPal', 'Cash on Delivery']

function readAccountProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem('eshop_account_profile') || 'null')
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return defaultProfile
    return {
      ...defaultProfile,
      ...saved,
      firstName: saved.firstName ?? saved.username ?? defaultProfile.firstName,
    }
  } catch (error) {
    console.error('Unable to load account profile', error)
    return defaultProfile
  }
}

function SectionHeading({ children }) {
  return (
    <h2 className="mb-8 inline-block border-b-2 border-primary pb-2.5 font-heading text-[22px] font-bold text-dark">
      {children}
    </h2>
  )
}

function OrderHistory({ orders }) {
  return (
    <section aria-labelledby="orders-heading" className="font-body">
      <SectionHeading><span id="orders-heading">Orders</span></SectionHeading>
      {orders.length > 0 ? (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <details key={order.id} className="group rounded-[12px] border border-line bg-white">
              <summary className="flex cursor-pointer list-none flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <span className="flex flex-col gap-1">
                  <span className="text-[14px] font-bold text-dark">Order {order.id}</span>
                  <span className="text-[12px] text-muted">{new Date(order.placedAt).toLocaleDateString()}</span>
                </span>
                <span className="flex flex-wrap items-center gap-3 sm:gap-6">
                  <span className="text-[12px] font-semibold text-primary">{order.status || 'Processing'}</span>
                  <span className="text-[14px] font-bold text-dark">{formatPrice(order.total)}</span>
                  <span aria-hidden="true" className="text-muted group-open:rotate-180">⌄</span>
                </span>
              </summary>
              <div className="flex flex-col divide-y divide-line border-t border-line px-5">
                {(order.items || []).map((item, index) => {
                  const quantity = item.qty ?? item.quantity ?? 1
                  return (
                    <div key={`${item.id ?? item.title}-${index}`} className="flex flex-col gap-2 py-4 text-[12px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                      <span className="min-w-0 w-full text-body-muted sm:w-[500px]">{item.title ?? item.name}</span>
                      <span className="w-full text-muted sm:w-[70px] sm:text-center">Qty {quantity}</span>
                      <span className="w-full text-left font-semibold text-dark sm:w-[100px] sm:text-right">{formatPrice(item.price * quantity)}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between py-4 text-[12px] text-muted">
                  <span>{order.paymentMethod || 'Payment method not saved'}</span>
                  <span>Shipping {formatPrice(order.shippingFee)}</span>
                </div>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="rounded-[12px] bg-surface px-6 py-8">
          <p className="mb-4 text-[14px] text-muted">Your order history will appear here after your first purchase.</p>
          <Link to="/products" className="text-[13px] font-bold text-primary hover:underline">Browse products</Link>
        </div>
      )}
    </section>
  )
}

export default function AccountPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { cart, cartTotal, orders, registerAccount } = useShop()
  const accountOrders = orders.length > 0 ? orders : sampleOrderHistory
  const [activeTab, setActiveTab] = useState('Account Details')
  const [profile, setProfile] = useState(readAccountProfile)
  const [showPassword, setShowPassword] = useState(false)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [isEditingAddress, setIsEditingAddress] = useState(false)
  const [billingAddress, setBillingAddress] = useState(profile.billingAddress || '')
  const [shippingAddress, setShippingAddress] = useState(profile.shippingAddress || '')
  const [paymentMethod, setPaymentMethod] = useState(profile.preferredPaymentMethod || 'Credit Card')
  const [feedback, setFeedback] = useState('')
  const [feedbackError, setFeedbackError] = useState(false)

  const showFeedback = (message, isError = false) => {
    setFeedback(message)
    setFeedbackError(isError)
  }

  const saveAccountProfile = (nextProfile, successMessage) => {
    const safeProfile = { ...nextProfile }
    delete safeProfile.password
    try {
      registerAccount(safeProfile)
      setProfile(safeProfile)
      showFeedback(successMessage)
      return true
    } catch (error) {
      console.error('Unable to save account changes', error)
      showFeedback('We could not save your changes. Please check your browser storage and try again.', true)
      return false
    }
  }

  const handleProfileSave = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      showFeedback('Enter a valid email address before saving.', true)
      return
    }
    if (saveAccountProfile({ ...profile, email: profile.email.trim() }, 'Profile updated successfully!')) {
      setIsEditingProfile(false)
    }
  }

  const handleProfileSubmit = (event) => {
    event.preventDefault()
    handleProfileSave()
  }

  const handleAddressSave = () => {
    if (saveAccountProfile({ ...profile, billingAddress, shippingAddress }, 'Addresses saved successfully!')) {
      setIsEditingAddress(false)
    }
  }

  const handlePaymentSave = () => {
    saveAccountProfile({ ...profile, preferredPaymentMethod: paymentMethod }, 'Payment preference saved successfully!')
  }

  const handleMenuClick = (label) => {
    setFeedback('')
    if (label === 'Cart') {
      navigate('/cart')
      return
    }
    if (label === 'Log Out') {
      navigate('/register')
      return
    }
    setActiveTab(label)
  }

  const updateProfile = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }))
    setFeedback('')
  }

  return (
    <main className="bg-white pt-16 pb-20">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-10 px-4 min-[1320px]:flex-row">
        <AccountSidebar profile={profile} activeTab={activeTab} onSelect={handleMenuClick}/>

        <section className="w-full min-[1320px]:w-[920px]">
          <AccountOverviewCards onSelect={(tab) => { setActiveTab(tab); setFeedback('') }} />

          {state?.welcomeMessage && (
            <p role="status" className="mb-6 rounded-[8px] bg-success-soft px-5 py-4 font-body text-[13px] text-success-deep">
              {state.welcomeMessage}
            </p>
          )}

          {activeTab === 'Account Details' && (
            <AccountDetailsForm
              profile={profile}
              feedback={feedback}
              feedbackError={feedbackError}
              isEditingProfile={isEditingProfile}
              showPassword={showPassword}
              onSubmit={handleProfileSubmit}
              onProfileChange={updateProfile}
              onSave={handleProfileSave}
              onEdit={() => { setIsEditingProfile(true); setFeedback('') }}
              onCancel={() => { setProfile(readAccountProfile()); setIsEditingProfile(false); setFeedback('') }}
              onTogglePassword={() => setShowPassword((value) => !value)}
            />
          )}

          {activeTab === 'Orders' && <OrderHistory orders={accountOrders}/>}

          {activeTab === 'Wallet' && (
            <section aria-labelledby="wallet-heading" className="font-body">
              <SectionHeading><span id="wallet-heading">Wallet</span></SectionHeading>
              <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="w-full rounded-[12px] bg-surface p-6 min-[960px]:w-[448px]">
                  <p className="mb-2 text-[12px] text-muted">Wallet balance</p>
                  <p className="font-heading text-[24px] font-bold text-dark">{formatPrice(profile.walletBalance)}</p>
                </div>
                <div className="w-full rounded-[12px] bg-surface p-6 min-[960px]:w-[448px]">
                  <p className="mb-2 text-[12px] text-muted">Current cart total</p>
                  <p className="font-heading text-[24px] font-bold text-primary">{formatPrice(cartTotal)}</p>
                  <Link to="/cart" className="mt-2 inline-block text-[12px] font-semibold text-dark hover:text-primary">View cart ({cart.length} items)</Link>
                </div>
              </div>
              <h3 className="mb-4 text-[15px] font-bold text-dark">Preferred payment method</h3>
              <div className="mb-5 flex flex-col gap-3">
                {paymentMethods.map((method) => (
                  <label key={method} className={`flex cursor-pointer items-center gap-3 rounded-[10px] border bg-white px-5 py-4 text-[13px] ${paymentMethod === method ? 'border-primary' : 'border-line-strong'}`}>
                    <input type="radio" name="preferred-payment" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="accent-primary" />
                    <span className="font-semibold text-dark">{method}</span>
                    {paymentMethod === method && <Check size={17} className="ml-auto text-primary"/>}
                  </label>
                ))}
              </div>
              {feedback && <p role={feedbackError ? 'alert' : 'status'} className={`mb-4 text-[12px] ${feedbackError ? 'text-error-bright' : 'text-success-dark'}`}>{feedback}</p>}
              <button type="button" onClick={handlePaymentSave} className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-primary-hover">Save Payment Preference</button>
            </section>
          )}

          {activeTab === 'Address' && (
            <section aria-labelledby="address-heading" className="font-body">
              <SectionHeading><span id="address-heading">Billing &amp; Shipping Address</span></SectionHeading>
              <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label htmlFor="billing-address" className="w-full min-[960px]:w-[448px]">
                  <span className="mb-2.5 block text-[14px] font-bold text-dark">Billing Address</span>
                  <textarea id="billing-address" value={billingAddress} onChange={(event) => setBillingAddress(event.target.value)} readOnly={!isEditingAddress} placeholder="Add your billing address" className="h-[150px] w-full resize-none rounded-[8px] border border-line-strong p-4 text-[13px] text-dark placeholder:text-subtle focus:outline-none focus:border-primary" />
                </label>
                <label htmlFor="shipping-address" className="w-full min-[960px]:w-[448px]">
                  <span className="mb-2.5 block text-[14px] font-bold text-dark">Shipping Address</span>
                  <textarea id="shipping-address" value={shippingAddress} onChange={(event) => setShippingAddress(event.target.value)} readOnly={!isEditingAddress} placeholder="Add your shipping address" className="h-[150px] w-full resize-none rounded-[8px] border border-line-strong p-4 text-[13px] text-dark placeholder:text-subtle focus:outline-none focus:border-primary" />
                </label>
              </div>
              {feedback && <p role={feedbackError ? 'alert' : 'status'} className="mb-4 text-[12px]">{feedback}</p>}
              <div className="flex items-center gap-4">
                {isEditingAddress ? (
                  <>
                    <button type="button" onClick={handleAddressSave} className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-primary-hover">Save Addresses</button>
                    <button type="button" onClick={() => { setBillingAddress(profile.billingAddress || ''); setShippingAddress(profile.shippingAddress || ''); setIsEditingAddress(false); setFeedback('') }} className="cursor-pointer text-[13px] font-semibold text-muted hover:text-dark">Cancel</button>
                  </>
                ) : (
                  <button type="button" onClick={() => { setIsEditingAddress(true); setFeedback('') }} className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-primary-hover">Edit Address</button>
                )}
              </div>
            </section>
          )}
        </section>
      </div>
    </main>
  )
}
