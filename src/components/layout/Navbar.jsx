import { ChevronDown, Menu, Search, ShoppingCart, Tag, User } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { categoryDropdownItems, mainNavigationLinks, promoNavigationLinks } from '../../Data/NavData.js'
import { useShop } from '../../context/ShopContext.jsx'

export default function Navbar() {
  const navigate = useNavigate()
  const { cartCount, cartTotal, searchQuery, setSearchQuery, formatCurrency } = useShop()
  const [categoryOpen, setCategoryOpen] = useState(false)
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
  }
  const navClass = ({ isActive }) => `flex h-[54px] items-center ${isActive ? 'underline decoration-2 underline-offset-8' : ''}`
  return (
    <div className="w-full">
      <header className="h-[88px] bg-white">
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-4">
          <Link to="/" className="text-[28px] leading-none font-extrabold tracking-tight text-dark" aria-label="e-shop home">
            e-shop<span className="text-primary">.</span>
          </Link>
          <div className="flex items-center gap-8">
            <form onSubmit={submitSearch} className="flex h-[44px] w-[340px] items-center rounded-[8px] border border-line-strong px-4">
              <span className="sr-only">Search products</span>
              <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} type="search" placeholder="Search Products ..." className="h-full w-[290px] border-0 bg-transparent text-[13px] text-dark outline-none placeholder:text-muted" />
              <button type="submit" aria-label="Submit search"><Search size={18}  strokeWidth={1.8} className="text-dark"/></button>
            </form>
            <button type="button" onClick={() => navigate('/cart')} className="flex w-[112px] items-center gap-3">
              <span className="relative">
                <ShoppingCart size={22}  strokeWidth={1.8} className="text-dark"/>
                <span className="absolute -right-2 -top-2 grid h-[16px] w-[16px] place-items-center rounded-full bg-primary text-[9px] text-white">{cartCount}</span>
              </span>
              <span className="flex flex-col items-start">
                <span className="text-[12px] leading-[16px] text-muted">Cart</span>
                <span className="text-[13px] leading-[17px] font-bold text-dark">{formatCurrency(cartTotal)}</span>
              </span>
            </button>
            <div className="h-7 w-[1px] bg-line"/>
            <button type="button" onClick={() => navigate('/account')} className="flex w-[108px] items-center gap-3">
              <User size={22}  strokeWidth={1.8} className="text-dark"/>
              <span className="flex flex-col items-start">
                <span className="text-[12px] leading-[16px] text-muted">User</span>
                <span className="text-[13px] leading-[17px] font-bold text-dark">Account</span>
              </span>
            </button>
          </div>
        </div>
      </header>
      <nav className="h-[54px] bg-primary text-white" aria-label="Main navigation">
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-4 text-sm font-medium">
          <div className="flex items-center gap-10">
            <div className="relative">
              <button type="button" onClick={() => setCategoryOpen((value) => !value)} className="flex h-[54px] w-[150px] items-center gap-3 font-semibold">
                <Menu size={18} strokeWidth={2}/>All Categories
              </button>
              {categoryOpen && (
                <div className="absolute left-0 top-[54px] z-50 w-[170px] rounded-b-[8px] border border-line bg-white py-2 text-dark shadow-lg">
                  {categoryDropdownItems.map((category) => (
                    <button key={category.label} type="button" onClick={() => { navigate(category.to); setCategoryOpen(false) }} className="h-10 w-full px-4 text-left hover:bg-surface">{category.label}</button>
                  ))}
                </div>
              )}
            </div>
            {mainNavigationLinks.map((item) => (
              <NavLink key={item.label} to={item.to} className={navClass}>{item.label}{item.dropdown && <ChevronDown size={14} strokeWidth={2}/>}</NavLink>
            ))}
          </div>
          <div className="flex items-center gap-10 font-semibold">
            {promoNavigationLinks.map((item) => (
              <NavLink key={item.label} to={item.to} className={navClass}>{item.label}{item.tag && <Tag size={14} fill="currentColor"  strokeWidth={1.8} className="text-white"/>}</NavLink>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}
