import { ChevronDown, Menu, Search, ShoppingCart, Tag, User } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useShop } from '../context/ShopContext.jsx'

export default function Navbar() {
  const navigate = useNavigate()
  const { cartCount, cartTotal, searchQuery, setSearchQuery, formatCurrency } = useShop()
  const [categoryOpen, setCategoryOpen] = useState(false)
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
  }
  const navClass = ({ isActive }) => `flex h-[54px] items-center ${isActive ? 'underline decoration-2 underline-offset-8' : ''}`
  const categories = ['Phone', 'Audio', 'Laptop', 'Camera', 'Television']

  return (
    <div className="w-full">
      <header className="h-[88px] bg-white">
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-4">
          <Link to="/" className="text-[28px] leading-none font-extrabold tracking-tight text-[#303030]" aria-label="e-shop home">
            e-shop<span className="text-[#FF624C]">.</span>
          </Link>
          <div className="flex items-center gap-8">
            <form onSubmit={submitSearch} className="flex h-[44px] w-[340px] items-center rounded-[8px] border border-[#D1D5DB] px-4">
              <span className="sr-only">Search products</span>
              <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} type="search" placeholder="Search Products ..." className="h-full w-[290px] border-0 bg-transparent text-[13px] text-[#303030] outline-none placeholder:text-[#6B7280]" />
              <button type="submit" aria-label="Submit search"><Search size={18} color="#303030" strokeWidth={1.8} /></button>
            </form>
            <button type="button" onClick={() => navigate('/cart')} className="flex w-[112px] items-center gap-3">
              <span className="relative">
                <ShoppingCart size={22} color="#303030" strokeWidth={1.8} />
                <span className="absolute -right-2 -top-2 grid h-[16px] w-[16px] place-items-center rounded-full bg-[#FF624C] text-[9px] text-white">{cartCount}</span>
              </span>
              <span className="flex flex-col items-start">
                <span className="text-[12px] leading-[16px] text-[#6B7280]">Cart</span>
                <span className="text-[13px] leading-[17px] font-bold text-[#303030]">{formatCurrency(cartTotal)}</span>
              </span>
            </button>
            <div className="h-7 w-[1px] bg-[#E5E7EB]" />
            <button type="button" onClick={() => navigate('/account')} className="flex w-[108px] items-center gap-3">
              <User size={22} color="#303030" strokeWidth={1.8} />
              <span className="flex flex-col items-start">
                <span className="text-[12px] leading-[16px] text-[#6B7280]">User</span>
                <span className="text-[13px] leading-[17px] font-bold text-[#303030]">Account</span>
              </span>
            </button>
          </div>
        </div>
      </header>
      <nav className="h-[54px] bg-[#FF624C] text-white" aria-label="Main navigation">
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-4 text-sm font-medium">
          <div className="flex items-center gap-10">
            <div className="relative">
              <button type="button" onClick={() => setCategoryOpen((value) => !value)} className="flex h-[54px] w-[150px] items-center gap-3 font-semibold">
                <Menu size={18} strokeWidth={2} />All Categories
              </button>
              {categoryOpen && (
                <div className="absolute left-0 top-[54px] z-50 w-[170px] rounded-b-[8px] border border-[#E5E7EB] bg-white py-2 text-[#303030] shadow-lg">
                  {categories.map((category) => (
                    <button key={category} type="button" onClick={() => { navigate(`/products?category=${category}`); setCategoryOpen(false) }} className="h-10 w-full px-4 text-left hover:bg-[#F3F4F6]">{category}</button>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/products" className={navClass}>Products <ChevronDown size={14} strokeWidth={2} /></NavLink>
            <NavLink to="/blog" className={navClass}>Blog</NavLink>
            <NavLink to="/contact" className={navClass}>Contact</NavLink>
          </div>
          <div className="flex items-center gap-10 font-semibold">
            <NavLink to="/products?filter=sale" className={navClass}>LIMITED SALE<Tag size={14} fill="#FFFFFF" color="#FFFFFF" strokeWidth={1.8} /></NavLink>
            <NavLink to="/products?filter=bestseller" className={navClass}>Best Seller</NavLink>
            <NavLink to="/products?filter=new" className={navClass}>New Arrival</NavLink>
          </div>
        </div>
      </nav>
    </div>
  )
}
