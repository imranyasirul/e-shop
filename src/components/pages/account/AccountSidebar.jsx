import { Home, LogOut, Package, ShoppingCart, UserCircle, Wallet } from 'lucide-react'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'

const accountMenu = [
  { label: 'Orders', icon: Package },
  { label: 'Wallet', icon: Wallet },
  { label: 'Cart', icon: ShoppingCart },
  { label: 'Address', icon: Home },
  { label: 'Account Details', icon: UserCircle },
  { label: 'Log Out', icon: LogOut },
]

export default function AccountSidebar({ profile, activeTab, onSelect }) {
  return (
    <aside aria-label="Account profile and navigation" className="flex w-full shrink-0 flex-col items-center rounded-[16px] border border-line p-8 min-[1320px]:w-[310px]">
      <PlaceholderBox className="mb-6 h-[165px] w-[165px] rounded-full"/>
      <p className="mb-1 text-center font-heading text-[18px] font-bold text-dark">{profile.firstName || 'Amelia Robert'}</p>
      <p className="mb-7 break-all text-center font-body text-[12px] text-subtle">{profile.email}</p>
      <div className="mb-6 h-px w-full bg-line"/>
      <nav aria-label="Account sections" className="flex w-full flex-col gap-5 font-body text-[14px] font-bold">
        {accountMenu.map(({ label, icon: Icon }) => {
          const active = activeTab === label
          return (
            <button key={label} type="button" onClick={() => onSelect(label)} aria-current={active ? 'page' : undefined} className={`flex w-full cursor-pointer items-center gap-3 text-left transition-colors ${active ? 'text-primary' : 'text-dark hover:text-primary'}`}>
              <Icon size={18} strokeWidth={1.8}/>
              <span>{label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
