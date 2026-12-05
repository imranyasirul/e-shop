import { useState } from 'react'
import { ChevronDown, MapPin, Phone } from 'lucide-react'
import { CONTACT_INFO } from '../../Data/ThemeConfig.js'
import { currencyOptions, languageOptions } from '../../Data/NavData.js'
import { useShop } from '../../context/ShopContext.jsx'
import SocialLinks from '../common/SocialLinks.jsx'

export default function Topbar() {
  const { currency, setCurrency, language, setLanguage } = useShop()
  const [open, setOpen] = useState(null)
  return (
    <header className="min-h-[44px] border-b border-line bg-white py-1 text-dark md:h-[44px] md:py-0">
      <div className="mx-auto flex min-h-full w-full max-w-[1320px] flex-wrap items-center justify-between gap-2 px-4 text-[11px] sm:text-[12px]">
        <div className="flex items-center gap-2 sm:gap-0">
          <div className="hidden items-center gap-2 text-xs md:flex">
            <MapPin size={14}  strokeWidth={1.8} className="text-dark"/>
            <span>{CONTACT_INFO.address}</span>
          </div>
          <div className="mx-2 hidden h-4 w-[1px] bg-line md:block sm:mx-5"/>
          <div className="flex items-center gap-2 text-[11px] sm:text-xs">
            <Phone size={14}  strokeWidth={1.8} className="text-dark"/>
            <span>{CONTACT_INFO.phone}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-1 text-[11px] sm:text-xs">
          <div className="relative">
            <button type="button" onClick={() => setOpen(open === 'currency' ? null : 'currency')} className="flex h-[44px] w-[54px] items-center justify-between">
              {currency}<ChevronDown size={13} strokeWidth={1.8}/>
            </button>
            {open === 'currency' && (
              <div className="absolute right-0 top-[44px] z-50 w-[84px] rounded-[8px] border border-line bg-white py-1 shadow-lg">
                {currencyOptions.map((item) => (
                  <button key={item} type="button" onClick={() => { setCurrency(item); setOpen(null) }} className="h-9 w-full px-3 text-left hover:bg-surface">{item}</button>
                ))}
              </div>
            )}
          </div>
          <div className="mx-2 h-4 w-[1px] bg-line sm:mx-4"/>
          <div className="relative">
          <button type="button" onClick={() => setOpen(open === 'language' ? null : 'language')} className="flex h-[44px] w-[106px] items-center justify-between">
            <svg viewBox="0 0 60 30" className="h-[12px] w-[18px] border border-neutral-border" role="img" aria-label="United Kingdom flag">
              <rect width="60" height="30" className="fill-brand-navy"/>
              <path d="M0 0 60 30M60 0 0 30" stroke="currentColor" strokeWidth="8" className="text-white"/>
              <path d="M0 0 60 30M60 0 0 30" stroke="currentColor" strokeWidth="4" className="text-brand-red"/>
              <path d="M30 0v30M0 15h60" stroke="currentColor" strokeWidth="12" className="text-white"/>
              <path d="M30 0v30M0 15h60" stroke="currentColor" strokeWidth="6" className="text-brand-red"/>
            </svg>
            {language}
            <ChevronDown size={13} strokeWidth={1.8}/>
          </button>
            {open === 'language' && (
              <div className="absolute right-0 top-[44px] z-50 w-[106px] rounded-[8px] border border-line bg-white py-1 shadow-lg">
                {languageOptions.map((item) => (
                  <button key={item} type="button" onClick={() => { setLanguage(item); setOpen(null) }} className="h-9 w-full px-3 text-left hover:bg-surface">{item}</button>
                ))}
              </div>
            )}
          </div>
          <div className="mx-2 hidden h-4 w-[1px] bg-line sm:block sm:mx-4"/>
          <SocialLinks
            size={14}
            color="dark"
            className="hidden w-[94px] items-center justify-between sm:flex"
            itemClassName="h-[44px] w-[24px]"/>
        </div>
      </div>
    </header>
  )
}
