import { ChevronDown, Menu, Search, ShoppingCart, Tag, User, X } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { categoryDropdownItems, mainNavigationLinks, promoNavigationLinks } from '../../Data/NavData.js'
import { useShop } from '../../context/ShopContext.jsx'

export default function Navbar() {
  const navigate = useNavigate()
  const { cartCount, cartTotal, searchQuery, setSearchQuery, formatCurrency } = useShop()
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
  }
  const navClass = ({ isActive }) => `flex h-[54px] items-center ${isActive ? 'underline decoration-2 underline-offset-8' : ''}`
  return (
    <div className="w-full">
      <header className="h-auto bg-white min-[1025px]:h-[88px]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-4 md:gap-8 min-[1025px]:h-full min-[1025px]:flex-nowrap min-[1025px]:py-0">
          <Link to="/" className="order-1 text-[28px] leading-none font-extrabold tracking-tight text-dark" aria-label="e-shop home">
            e-shop<span className="text-primary">.</span>
          </Link>
          <div className="order-2 contents md:flex md:flex-wrap md:items-center md:gap-8 min-[1025px]:flex-nowrap">
            <form onSubmit={submitSearch} className="order-3 flex h-[44px] w-full items-center rounded-[8px] border border-line-strong px-4 md:order-1 md:w-[380px] lg:w-[460px] xl:w-[340px]">
              <span className="sr-only">Search products</span>
              <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} type="search" placeholder="Search Products ..." className="h-full min-w-0 w-[calc(100%-18px)] border-0 bg-transparent text-[13px] text-dark outline-none placeholder:text-muted xl:w-[290px]" />
              <button type="submit" aria-label="Submit search"><Search size={18}  strokeWidth={1.8} className="text-dark"/></button>
            </form>
            <div className="order-2 flex items-center gap-2 sm:gap-4 md:gap-8">
              <button type="button" onClick={() => navigate('/cart')} className="flex w-auto items-center gap-2 md:w-[112px] md:gap-3">
                <span className="relative">
                  <ShoppingCart size={22} strokeWidth={1.8} className="text-dark"/>
                  <span className="absolute -right-2 -top-2 grid h-[16px] w-[16px] place-items-center rounded-full bg-primary text-[9px] text-white">{cartCount}</span>
                </span>
                <span className="hidden flex-col items-start sm:flex">
                  <span className="text-[12px] leading-[16px] text-muted">Cart</span>
                  <span className="text-[13px] leading-[17px] font-bold text-dark">{formatCurrency(cartTotal)}</span>
                </span>
              </button>
              <div className="hidden h-7 w-[1px] bg-line sm:block"/>
              <button type="button" onClick={() => navigate('/account')} className="flex w-auto items-center gap-2 md:w-[108px] md:gap-3">
                <User size={22} strokeWidth={1.8} className="text-dark"/>
                <span className="hidden flex-col items-start sm:flex">
                  <span className="text-[12px] leading-[16px] text-muted">User</span>
                  <span className="text-[13px] leading-[17px] font-bold text-dark">Account</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <nav className="min-h-[54px] bg-primary text-white" aria-label="Main navigation">
        <div className="mx-auto hidden h-[54px] w-full max-w-[1320px] items-center justify-between px-4 text-sm font-medium min-[1025px]:flex">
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
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1025px]:hidden">
          <div className="flex h-[54px] items-center justify-end">
            <button type="button" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => !open)} className="flex h-11 items-center gap-2 font-semibold">
              {mobileOpen ? 'Close menu' : 'Menu'}
              {mobileOpen ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
          {mobileOpen && (
            <div id="mobile-navigation" className="flex flex-col gap-3 py-4">
              <button type="button" aria-expanded={categoryOpen} onClick={() => setCategoryOpen((open) => !open)} className="flex items-center justify-between py-1 text-left font-semibold">
                All Categories<ChevronDown size={16}/>
              </button>
              {categoryOpen && (
                <div className="flex flex-col gap-2 border-l border-white/30 pl-4">
                  {categoryDropdownItems.map((category) => (
                    <Link key={category.label} to={category.to} onClick={() => setMobileOpen(false)} className="py-1">{category.label}</Link>
                  ))}
                </div>
              )}
              {mainNavigationLinks.map((item) => (
                <NavLink key={item.label} to={item.to} onClick={() => setMobileOpen(false)} className="py-1 font-semibold">{item.label}</NavLink>
              ))}
              {promoNavigationLinks.map((item) => (
                <NavLink key={item.label} to={item.to} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1 font-semibold">
                  {item.label}{item.tag && <Tag size={14} fill="currentColor"/>}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  )
}
