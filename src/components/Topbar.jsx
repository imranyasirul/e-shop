import { useState } from 'react'
import { ChevronDown, MapPin, Phone } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export default function Topbar() {
  const { currency, setCurrency, language, setLanguage } = useShop()
  const [open, setOpen] = useState(null)
  return (
    <header className="h-[44px] border-b border-[#E5E7EB] bg-[#FFFFFF] text-[#303030]">
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-4">
        <div className="flex items-center">
          <div className="flex items-center gap-2 text-xs">
            <MapPin size={14} color="#303030" strokeWidth={1.8} />
            <span>123 Main Street, Anytown USA</span>
          </div>
          <div className="mx-5 h-4 w-[1px] bg-[#E5E7EB]" />
          <div className="flex items-center gap-2 text-xs">
            <Phone size={14} color="#303030" strokeWidth={1.8} />
            <span>+1 (555) 123-4567</span>
          </div>
        </div>

        <div className="flex items-center text-xs">
          <div className="relative">
            <button type="button" onClick={() => setOpen(open === 'currency' ? null : 'currency')} className="flex h-[44px] w-[54px] items-center justify-between">
              {currency}<ChevronDown size={13} strokeWidth={1.8} />
            </button>
            {open === 'currency' && (
              <div className="absolute right-0 top-[44px] z-50 w-[84px] rounded-[8px] border border-[#E5E7EB] bg-white py-1 shadow-lg">
                {['USD', 'EUR', 'BDT'].map((item) => (
                  <button key={item} type="button" onClick={() => { setCurrency(item); setOpen(null) }} className="h-9 w-full px-3 text-left hover:bg-[#F3F4F6]">{item}</button>
                ))}
              </div>
            )}
          </div>
          <div className="mx-4 h-4 w-[1px] bg-[#E5E7EB]" />
          <div className="relative">
          <button type="button" onClick={() => setOpen(open === 'language' ? null : 'language')} className="flex h-[44px] w-[106px] items-center justify-between">
            <span className="grid h-[12px] w-[18px] overflow-hidden border border-[#d4d4d4]" aria-label="United Kingdom flag">
              <span className="h-full w-full bg-[linear-gradient(90deg,transparent_40%,#fff_40%,#fff_60%,transparent_60%),linear-gradient(0deg,transparent_33%,#fff_33%,#fff_66%,transparent_66%),linear-gradient(90deg,transparent_44%,#c8102e_44%,#c8102e_56%,transparent_56%),linear-gradient(0deg,transparent_38%,#c8102e_38%,#c8102e_62%,transparent_62%),#012169]" />
            </span>
            {language}
            <ChevronDown size={13} strokeWidth={1.8} />
          </button>
            {open === 'language' && (
              <div className="absolute right-0 top-[44px] z-50 w-[106px] rounded-[8px] border border-[#E5E7EB] bg-white py-1 shadow-lg">
                {['English', 'Bangla'].map((item) => (
                  <button key={item} type="button" onClick={() => { setLanguage(item); setOpen(null) }} className="h-9 w-full px-3 text-left hover:bg-[#F3F4F6]">{item}</button>
                ))}
              </div>
            )}
          </div>
          <div className="mx-4 h-4 w-[1px] bg-[#E5E7EB]" />
          <div className="flex w-[94px] items-center justify-between">
            <a href="#" aria-label="Facebook" className="grid h-[44px] w-[24px] place-items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M14 8h3V4.5A12 12 0 0 0 13.5 4C10.7 4 9 5.7 9 8.5V11H6v4h3v5h4v-5h3l.5-4H13V9c0-.7.3-1 1-1Z" fill="#303030" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="grid h-[44px] w-[24px] place-items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#303030" aria-hidden="true">
                <path d="M21 6.1c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.5.9A4 4 0 0 0 11.2 8c0 .3 0 .6.1.9A11.3 11.3 0 0 1 3 5.1a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5 0 2 1.4 3.6 3.3 4-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8 8 0 0 1 2 18.6a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6 11.3-11.3v-.5c.8-.6 1.2-1.2 1.6-1.9Z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="grid h-[44px] w-[24px] place-items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="#303030" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="#303030" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="#303030" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
