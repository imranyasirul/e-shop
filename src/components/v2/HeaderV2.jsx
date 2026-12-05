import { useState } from 'react'
import { ChevronDown, MapPin, Menu, Phone, Search, ShoppingCart, Tag, User } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CONTACT_INFO } from '../../Data/ThemeConfig.js'
import { useShop } from '../../context/ShopContext.jsx'
import SocialLinks from '../common/SocialLinks.jsx'

const searchCategories = ['All Category', 'Tablet', 'Laptop', 'Audio', 'Home', 'Camera']

export default function HeaderV2() {
  const navigate = useNavigate()
  const {
    cartCount,
    cartTotal,
    currency,
    formatCurrency,
    language,
    products,
    searchQuery,
    setCurrency,
    setLanguage,
    setSearchQuery,
  } = useShop()
  const [category, setCategory] = useState(searchCategories[0])
  const [openSelector, setOpenSelector] = useState('')
  const [categoriesOpen, setCategoriesOpen] = useState(false)

  const categories = [...new Set(products.map((product) => product.category))]
  const submitSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery.trim()) params.set('search', searchQuery.trim())
    if (category !== 'All Category') params.set('category', category === 'Home' ? 'Television' : category)
    navigate(`/products${params.size ? `?${params.toString()}` : ''}`)
  }
  const toggleSelector = (name) => setOpenSelector((current) => current === name ? '' : name)

  return (
    <header className="w-full bg-primary text-white">
      <div className="h-[42px] border-b border-white/20 text-[12px]">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-4">
          <div className="flex items-center">
            <span className="flex items-center gap-1.5"><MapPin size={14}/>{CONTACT_INFO.address}</span>
            <span className="mx-4 h-3.5 w-[1px] bg-white/30"/>
            <a href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-1.5"><Phone size={14}/>{CONTACT_INFO.phone}</a>
          </div>
          <div className="flex h-full items-center gap-3">
            <div className="relative">
              <button type="button" onClick={() => toggleSelector('currency')} className="flex items-center gap-1.5">
                {currency}<ChevronDown size={12}/>
              </button>
              {openSelector === 'currency' && (
                <div className="absolute right-0 top-6 z-50 w-24 rounded-[6px] bg-white py-1 text-dark shadow-lg">
                  {['USD', 'EUR', 'BDT'].map((option) => (
                    <button key={option} type="button" onClick={() => { setCurrency(option); setOpenSelector('') }} className="w-full px-3 py-1.5 text-left hover:bg-surface">{option}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="h-3.5 w-[1px] bg-white/30"/>
            <div className="relative">
              <button type="button" onClick={() => toggleSelector('language')} className="flex items-center gap-1.5">
                <span aria-label="United Kingdom flag">🇬🇧</span>{language}<ChevronDown size={12}/>
              </button>
              {openSelector === 'language' && (
                <div className="absolute right-0 top-6 z-50 w-28 rounded-[6px] bg-white py-1 text-dark shadow-lg">
                  {['English', 'French', 'Bangla'].map((option) => (
                    <button key={option} type="button" onClick={() => { setLanguage(option); setOpenSelector('') }} className="w-full px-3 py-1.5 text-left hover:bg-surface">{option}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="h-3.5 w-[1px] bg-white/30"/>
            <SocialLinks size={14} color="white" className="flex items-center gap-3.5"/>
          </div>
        </div>
      </div>

      <div className="h-[86px] border-b border-white/20">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-4">
          <Link to="/" className="w-[170px] font-heading text-[28px] leading-none font-extrabold tracking-tight text-white">
            e-shop<span className="text-white">.</span>
          </Link>
          <form onSubmit={submitSearch} className="flex h-[46px] w-[540px] overflow-hidden rounded-[8px] bg-white">
            <div className="relative h-full w-[155px] shrink-0 border-r border-line">
              <button type="button" onClick={() => toggleSelector('searchCategory')} className="flex h-full w-full items-center justify-between px-4 font-body text-[13px] font-semibold text-dark">
                <span className="truncate">{category}</span><ChevronDown size={14}/>
              </button>
              {openSelector === 'searchCategory' && (
                <div className="absolute left-0 top-[46px] z-50 w-full rounded-b-[8px] bg-white py-1 text-dark shadow-lg">
                  {searchCategories.map((option) => (
                    <button key={option} type="button" onClick={() => { setCategory(option); setOpenSelector('') }} className="w-full px-4 py-2 text-left font-body text-[12px] hover:bg-surface">{option}</button>
                  ))}
                </div>
              )}
            </div>
            <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} type="search" placeholder="Search Products ..." className="h-full w-[335px] px-4 font-body text-[13px] text-dark outline-none placeholder:text-subtle" />
            <button type="submit" aria-label="Search products" className="flex h-full w-[50px] shrink-0 items-center justify-center bg-dark text-white hover:bg-dark">
              <Search size={17}/>
            </button>
          </form>
          <div className="flex items-center gap-6 text-white">
            <Link to="/cart" className="flex items-center gap-3">
              <span className="relative">
                <ShoppingCart size={22}/>
                <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-white"/>
                <span className="sr-only">{cartCount} items in cart</span>
              </span>
              <span className="flex flex-col">
                <span className="text-[11px] text-white/80">Cart</span>
                <span className="font-body text-[13px] font-bold">{formatCurrency(cartTotal)}</span>
              </span>
            </Link>
            <span className="h-7 w-[1px] bg-white/30"/>
            <Link to="/account" className="flex items-center gap-3">
              <User size={22}/>
              <span className="flex flex-col">
                <span className="text-[11px] text-white/80">User</span>
                <span className="font-body text-[13px] font-bold">Account</span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      <nav className="h-[50px]" aria-label="Home v2 navigation">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-4 font-body text-[13px] font-semibold">
          <div className="flex h-full items-center gap-10">
            <div className="relative h-full">
              <button type="button" onClick={() => setCategoriesOpen((current) => !current)} className="flex h-full items-center gap-2">
                <Menu size={17}/>All Categories
              </button>
              {categoriesOpen && (
                <div className="absolute left-0 top-[50px] z-50 w-[190px] rounded-b-[8px] bg-white py-2 text-dark shadow-lg">
                  {categories.map((item) => (
                    <button key={item} type="button" onClick={() => { navigate(`/products?category=${encodeURIComponent(item)}`); setCategoriesOpen(false) }} className="w-full px-4 py-2 text-left hover:bg-surface">{item}</button>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/products" className="flex items-center gap-1">Products<ChevronDown size={14}/></NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <div className="flex items-center gap-10">
            <NavLink to="/products?filter=sale" className="flex items-center gap-2">LIMITED SALE<Tag size={14} fill="currentColor" className="text-white"/></NavLink>
            <NavLink to="/products?filter=bestseller">Best Seller</NavLink>
            <NavLink to="/products?filter=new">New Arrival</NavLink>
          </div>
        </div>
      </nav>
    </header>
  )
}
