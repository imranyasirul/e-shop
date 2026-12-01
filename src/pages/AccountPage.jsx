import { useState } from 'react'
import { useShop } from '../context/ShopContext.jsx'

export default function AccountPage() {
  const [tab, setTab] = useState('Profile Details')
  const [authMode, setAuthMode] = useState('Login')
  const { wishlist, products } = useShop()
  const tabs = ['Profile Details', 'My Orders', 'Wishlist', 'Login / Register']

  return (
    <main className="bg-white py-12"><div className="mx-auto w-full max-w-[1320px] px-4">
      <h1 className="mb-8 text-[36px] font-bold font-['Montserrat']">User Account</h1>
      <div className="flex gap-8">
        <aside className="w-[260px] rounded-[12px] bg-[#F3F4F6] p-3">
          {tabs.map((item) => <button key={item} type="button" onClick={() => setTab(item)} className={`mb-1 h-12 w-full rounded-[8px] px-4 text-left text-[13px] font-semibold ${tab === item ? 'bg-[#FF624C] text-white' : 'text-[#303030]'}`}>{item}</button>)}
        </aside>
        <section className="w-[880px] rounded-[12px] border border-[#E5E7EB] p-8">
          {tab === 'Profile Details' && <><h2 className="mb-6 text-[22px] font-bold">Profile Details</h2><div className="flex flex-wrap gap-4">{['Full Name', 'Email Address', 'Phone Number', 'Address'].map((label, index) => <label key={label} className={index > 1 ? 'w-full' : 'w-[390px] text-[13px] font-semibold'}>{label}<input defaultValue={index === 0 ? 'Alex Johnson' : index === 1 ? 'alex@example.com' : ''} className="mt-2 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4 font-normal" /></label>)}</div><button type="button" className="mt-6 h-11 w-[160px] rounded-[8px] bg-[#FF624C] font-semibold text-white">Save Changes</button></>}
          {tab === 'My Orders' && <><h2 className="mb-6 text-[22px] font-bold">My Orders</h2><div className="rounded-[8px] bg-[#F3F4F6] p-5"><div className="flex justify-between text-[13px]"><span>Order #ESH-1048</span><span className="font-semibold text-[#FF624C]">Processing</span></div></div></>}
          {tab === 'Wishlist' && <><h2 className="mb-6 text-[22px] font-bold">Wishlist</h2>{wishlist.length ? <div className="flex flex-wrap gap-4">{products.filter((item) => wishlist.includes(item.id)).map((item) => <div key={item.id} className="w-[190px] rounded-[8px] border border-[#E5E7EB] p-3"><img src={item.image} alt={item.name} className="mb-3 h-32 w-full rounded-[6px] object-cover" /><span className="text-[13px] font-semibold">{item.name}</span></div>)}</div> : <p className="text-[#6B7280]">Your wishlist is empty.</p>}</>}
          {tab === 'Login / Register' && <><div className="mb-6 flex gap-3">{['Login', 'Register'].map((mode) => <button key={mode} type="button" onClick={() => setAuthMode(mode)} className={`h-10 w-[100px] rounded-[8px] font-semibold ${authMode === mode ? 'bg-[#FF624C] text-white' : 'bg-[#F3F4F6]'}`}>{mode}</button>)}</div><div className="w-[420px]"><label className="text-[13px] font-semibold">Email<input type="email" className="mt-2 mb-4 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4" /></label><label className="text-[13px] font-semibold">Password<input type="password" className="mt-2 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4" /></label><button type="button" className="mt-6 h-12 w-full rounded-[8px] bg-[#FF624C] font-semibold text-white">{authMode}</button></div></>}
        </section>
      </div>
    </div></main>
  )
}
